import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

/**
 * You can write your custom database schema here.
 * Use this file for also re-exporting any generated schema for drizzle to generate proper migrations.
 */

export const leases = sqliteTable("leases", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fileName: text("file_name").notNull(),
  fileKey: text("file_key").notNull(),
  fileUrl: text("file_url").notNull(),
  propertyName: text("property_name").notNull(),
  tenantName: text("tenant_name").notNull(),
  status: text("status").notNull().default("processing"), // processing | ready
  riskScore: text("risk_score").notNull().default("medium"), // low | medium | high
  leaseStart: text("lease_start"),
  leaseEnd: text("lease_end"),
  baseRent: real("base_rent"),
  squareFeet: integer("square_feet"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const clauses = sqliteTable("clauses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  leaseId: integer("lease_id").notNull(),
  label: text("label").notNull(), // e.g. Co-tenancy, Termination Rights, Permitted Use, TI Allowance
  summary: text("summary").notNull(),
  riskLevel: text("risk_level").notNull().default("medium"), // low | medium | high
  sourceText: text("source_text").notNull(),
  pageNumber: integer("page_number").notNull().default(1),
});

export const criticalDates = sqliteTable("critical_dates", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  leaseId: integer("lease_id").notNull(),
  label: text("label").notNull(), // e.g. Renewal Option Deadline, Rent Escalation, Lease Expiration
  date: text("date").notNull(),
  status: text("status").notNull().default("upcoming"), // upcoming | overdue | done
});

export const chatMessages = sqliteTable("chat_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  leaseId: integer("lease_id").notNull(),
  role: text("role").notNull(), // user | assistant
  content: text("content").notNull(),
  citations: text("citations"), // JSON stringified array of { label, page, sourceText }
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
