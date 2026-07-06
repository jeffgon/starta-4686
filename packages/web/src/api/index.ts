import { Hono } from "hono";
import { cors } from "hono/cors";
import { PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { eq } from "drizzle-orm";
import { db } from "./database";
import * as schema from "./database/schema";
import { s3 } from "./lib/s3";
import {
  generateMockClauses,
  generateMockCriticalDates,
  computeOverallRisk,
  mockChatAnswer,
} from "./lib/mock-analysis";

const PROPERTY_NAMES = [
  "Riverpoint Commons",
  "Cedar Grove Plaza",
  "Harborview Center",
  "Meridian Business Park",
  "Sable Oaks Retail",
  "Northgate Industrial",
];
const TENANT_NAMES = [
  "Bluepeak Logistics LLC",
  "Fenwick & Cole Partners",
  "Halo Fitness Studios",
  "Ironwood Dental Group",
  "Marsh Creative Agency",
  "Vesper Coffee Co.",
];

function seededPick(arr: string[], seed: number) {
  return arr[seed % arr.length];
}

const app = new Hono()
  .basePath("api")
  .use(cors({ origin: "*" }))
  .get("/health", (c) => c.json({ status: "ok" }, 200))

  // --- Upload presign ---
  .post("/upload/presign", async (c) => {
    const { filename, contentType } = await c.req.json();
    const key = `uploads/${Date.now()}-${filename}`;

    const url = await getSignedUrl(
      s3,
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET,
        Key: key,
        ContentType: contentType,
      }),
      { expiresIn: 600 }
    );

    return c.json({ url, key }, 200);
  })

  // --- Leases ---
  .get("/leases", async (c) => {
    const rows = await db.select().from(schema.leases).orderBy(schema.leases.createdAt);
    return c.json({ leases: rows.reverse() }, 200);
  })

  .post("/leases", async (c) => {
    const body = await c.req.json<{ fileName: string; fileKey: string }>();

    const fileUrl = await getSignedUrl(
      s3,
      new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: body.fileKey }),
      { expiresIn: 60 * 60 * 24 * 7 }
    );

    const seed = Math.floor(Math.random() * 10000);
    const propertyName = seededPick(PROPERTY_NAMES, seed);
    const tenantName = seededPick(TENANT_NAMES, seed + 1);

    const [lease] = await db
      .insert(schema.leases)
      .values({
        fileName: body.fileName,
        fileKey: body.fileKey,
        fileUrl,
        propertyName,
        tenantName,
        status: "processing",
        riskScore: "medium",
        baseRent: 8000 + (seed % 12) * 500,
        squareFeet: 1500 + (seed % 20) * 250,
        leaseStart: "2023-01-01",
        leaseEnd: "2028-12-31",
      })
      .returning();

    // Simulate async AI processing: generate clauses + critical dates, mark ready.
    const clauses = generateMockClauses(lease.id, seed);
    await db.insert(schema.clauses).values(clauses);
    const overallRisk = computeOverallRisk(clauses as any);

    const dates = generateMockCriticalDates(lease.id, seed);
    await db.insert(schema.criticalDates).values(dates);

    await db
      .update(schema.leases)
      .set({ status: "ready", riskScore: overallRisk })
      .where(eq(schema.leases.id, lease.id));

    const [updated] = await db.select().from(schema.leases).where(eq(schema.leases.id, lease.id));
    return c.json({ lease: updated }, 201);
  })

  .get("/leases/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const [lease] = await db.select().from(schema.leases).where(eq(schema.leases.id, id));
    if (!lease) return c.json({ error: "Not found" }, 404);
    return c.json({ lease }, 200);
  })

  .get("/leases/:id/clauses", async (c) => {
    const id = Number(c.req.param("id"));
    const rows = await db.select().from(schema.clauses).where(eq(schema.clauses.leaseId, id));
    return c.json({ clauses: rows }, 200);
  })

  .get("/leases/:id/critical-dates", async (c) => {
    const id = Number(c.req.param("id"));
    const rows = await db.select().from(schema.criticalDates).where(eq(schema.criticalDates.leaseId, id));
    return c.json({ dates: rows }, 200);
  })

  .get("/critical-dates", async (c) => {
    const rows = await db
      .select({
        id: schema.criticalDates.id,
        leaseId: schema.criticalDates.leaseId,
        label: schema.criticalDates.label,
        date: schema.criticalDates.date,
        status: schema.criticalDates.status,
        propertyName: schema.leases.propertyName,
        tenantName: schema.leases.tenantName,
      })
      .from(schema.criticalDates)
      .leftJoin(schema.leases, eq(schema.criticalDates.leaseId, schema.leases.id));
    return c.json({ dates: rows }, 200);
  })

  // --- Chat ---
  .get("/leases/:id/chat", async (c) => {
    const id = Number(c.req.param("id"));
    const rows = await db.select().from(schema.chatMessages).where(eq(schema.chatMessages.leaseId, id));
    return c.json({
      messages: rows.map((m) => ({ ...m, citations: m.citations ? JSON.parse(m.citations) : [] })),
    }, 200);
  })

  .post("/leases/:id/chat", async (c) => {
    const id = Number(c.req.param("id"));
    const { message } = await c.req.json<{ message: string }>();

    await db.insert(schema.chatMessages).values({ leaseId: id, role: "user", content: message });

    const clauseRows = await db.select().from(schema.clauses).where(eq(schema.clauses.leaseId, id));
    const answer = mockChatAnswer(message, clauseRows as any);

    const [assistantMsg] = await db
      .insert(schema.chatMessages)
      .values({
        leaseId: id,
        role: "assistant",
        content: answer.content,
        citations: JSON.stringify(answer.citations),
      })
      .returning();

    return c.json({ message: { ...assistantMsg, citations: answer.citations } }, 201);
  })

  // --- Dashboard summary ---
  .get("/dashboard/summary", async (c) => {
    const allLeases = await db.select().from(schema.leases);
    const total = allLeases.length;
    const highRisk = allLeases.filter((l) => l.riskScore === "high").length;
    const mediumRisk = allLeases.filter((l) => l.riskScore === "medium").length;
    const lowRisk = allLeases.filter((l) => l.riskScore === "low").length;
    const totalSqft = allLeases.reduce((sum, l) => sum + (l.squareFeet ?? 0), 0);
    const totalRent = allLeases.reduce((sum, l) => sum + (l.baseRent ?? 0), 0);

    const upcomingDates = await db
      .select()
      .from(schema.criticalDates)
      .where(eq(schema.criticalDates.status, "upcoming"));

    return c.json({
      total,
      highRisk,
      mediumRisk,
      lowRisk,
      totalSqft,
      totalRent,
      upcomingCount: upcomingDates.length,
    }, 200);
  });

export type AppType = typeof app;
export default app;
