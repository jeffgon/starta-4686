// Mock lease analysis engine. Generates plausible clause extractions, risk
// scoring, and critical dates for a newly uploaded lease. Replace with a real
// LLM pipeline later — the shape of the output is what the UI depends on.

export type RiskLevel = "low" | "medium" | "high";

const CLAUSE_LIBRARY: Array<{
  label: string;
  summaries: string[];
  sourceTexts: string[];
  riskWeights: RiskLevel[];
}> = [
  {
    label: "Co-Tenancy",
    summaries: [
      "Tenant may pay reduced rent (50% of minimum rent) if occupancy in the shopping center falls below 70% for more than 90 consecutive days.",
      "No co-tenancy protection found — tenant has no remedy if anchor tenants vacate.",
    ],
    sourceTexts: [
      "\"In the event Occupancy Level falls below seventy percent (70%) of the Gross Leasable Area of the Shopping Center for a period in excess of ninety (90) consecutive days, Tenant's Minimum Rent shall abate to fifty percent (50%)...\"",
      "\"Landlord makes no representation regarding continued occupancy of other tenants in the Shopping Center, and Tenant shall have no right to rent abatement, offset, or termination as a result of vacancies.\"",
    ],
    riskWeights: ["medium", "high"],
  },
  {
    label: "Termination Rights",
    summaries: [
      "Tenant may terminate with 180 days' written notice if gross sales fail to reach $1.2M in any lease year, subject to a termination fee equal to 6 months' rent.",
      "Landlord holds a unilateral early termination right upon 12 months' notice for redevelopment, with no tenant compensation beyond unamortized TI.",
    ],
    sourceTexts: [
      "\"Tenant shall have the one-time right to terminate this Lease upon one hundred eighty (180) days prior written notice if Gross Sales for any full Lease Year are less than One Million Two Hundred Thousand Dollars ($1,200,000)...\"",
      "\"Landlord reserves the right to terminate this Lease upon twelve (12) months' prior written notice in connection with a redevelopment, demolition, or substantial renovation of the Building.\"",
    ],
    riskWeights: ["low", "high"],
  },
  {
    label: "Permitted Use",
    summaries: [
      "Use is restricted to 'general office and administrative purposes only' — any change of use requires Landlord's prior written consent, not to be unreasonably withheld.",
      "Broad permitted use clause covering 'any lawful retail purpose' with an exclusive-use carve-out for competing food tenants within 500 feet.",
    ],
    sourceTexts: [
      "\"Tenant shall use the Premises solely for general office and administrative purposes and for no other purpose without the prior written consent of Landlord, which consent shall not be unreasonably withheld, conditioned, or delayed.\"",
      "\"Tenant may use the Premises for any lawful retail purpose; provided, however, Landlord shall not lease space within five hundred (500) feet of the Premises to any tenant whose primary business is the sale of prepared food.\"",
    ],
    riskWeights: ["low", "medium"],
  },
  {
    label: "TI Allowance",
    summaries: [
      "Landlord to provide a Tenant Improvement Allowance of $45/RSF, disbursed in three draws tied to construction milestones; unused portion forfeited.",
      "TI Allowance of $20/RSF must be requested within 90 days of Commencement Date or it is permanently waived.",
    ],
    sourceTexts: [
      "\"Landlord shall provide Tenant an improvement allowance of Forty-Five Dollars ($45.00) per rentable square foot, disbursed in three (3) installments upon Tenant's completion of specified construction milestones. Any unused portion of the Allowance shall be retained by Landlord.\"",
      "\"Tenant must submit its request for disbursement of the Improvement Allowance of Twenty Dollars ($20.00) per RSF within ninety (90) days following the Commencement Date, after which Tenant's right to the Allowance shall be forever waived.\"",
    ],
    riskWeights: ["medium", "high"],
  },
  {
    label: "Assignment & Subletting",
    summaries: [
      "Assignment permitted to an affiliate without Landlord consent; all other assignments require consent, not unreasonably withheld, plus a 50% profit-share on sublease rent above base rent.",
    ],
    sourceTexts: [
      "\"Tenant may assign this Lease to an Affiliate without Landlord's consent. Any other assignment or subletting shall require Landlord's prior written consent, and Landlord shall be entitled to fifty percent (50%) of any rent or other consideration in excess of the Rent payable hereunder.\"",
    ],
    riskWeights: ["low"],
  },
  {
    label: "Rent Escalation",
    summaries: [
      "Base rent escalates 3% annually on the anniversary of the Commencement Date, compounding.",
    ],
    sourceTexts: [
      "\"Commencing on the first anniversary of the Commencement Date, and on each anniversary thereafter, Minimum Rent shall increase by three percent (3%) over the Minimum Rent payable during the immediately preceding Lease Year.\"",
    ],
    riskWeights: ["low"],
  },
  {
    label: "CAM Reconciliation",
    summaries: [
      "CAM charges capped at 5% annual increase for controllable expenses; Tenant retains audit right within 60 days of reconciliation statement.",
      "No cap on CAM increases found — Tenant bears full pass-through of operating expense growth with no audit right specified.",
    ],
    sourceTexts: [
      "\"Increases in Controllable Operating Expenses in any calendar year shall not exceed five percent (5%) over the prior calendar year. Tenant shall have the right to audit Landlord's books within sixty (60) days of receipt of the annual reconciliation statement.\"",
      "\"Tenant shall pay its Proportionate Share of all Operating Expenses without limitation or cap.\"",
    ],
    riskWeights: ["low", "high"],
  },
];

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

export function generateMockClauses(leaseId: number, seed: number) {
  return CLAUSE_LIBRARY.map((entry, idx) => {
    const variantIdx = (seed + idx) % entry.summaries.length;
    return {
      leaseId,
      label: entry.label,
      summary: entry.summaries[variantIdx],
      riskLevel: entry.riskWeights[variantIdx],
      sourceText: entry.sourceTexts[variantIdx],
      pageNumber: ((seed + idx) % 12) + 1,
    };
  });
}

export function computeOverallRisk(clauses: { riskLevel: RiskLevel }[]): RiskLevel {
  const highCount = clauses.filter((c) => c.riskLevel === "high").length;
  const medCount = clauses.filter((c) => c.riskLevel === "medium").length;
  if (highCount >= 2) return "high";
  if (highCount >= 1 || medCount >= 3) return "medium";
  return "low";
}

export function generateMockCriticalDates(leaseId: number, seed: number) {
  const now = new Date();
  const addDays = (d: number) => {
    const date = new Date(now);
    date.setDate(date.getDate() + d);
    return date.toISOString().slice(0, 10);
  };

  const templates = [
    { label: "Renewal Option Notice Deadline", offset: 45 + (seed % 30) },
    { label: "Rent Escalation Effective Date", offset: 120 + (seed % 60) },
    { label: "CAM Reconciliation Due", offset: 20 + (seed % 15) },
    { label: "Lease Expiration", offset: 700 + (seed % 200) },
    { label: "TI Allowance Draw Deadline", offset: 10 + (seed % 20) },
  ];

  return templates.map((t) => ({
    leaseId,
    label: t.label,
    date: addDays(t.offset),
    status: t.offset < 30 ? "overdue" : "upcoming",
  }));
}

export function mockChatAnswer(question: string, clauses: Array<{ label: string; summary: string; sourceText: string; pageNumber: number }>) {
  const q = question.toLowerCase();
  const matches = clauses.filter((c) => q.includes(c.label.toLowerCase().split(/[\s&]+/)[0]));
  const relevant = matches.length > 0 ? matches : [pick(clauses, question.length)];

  const lead = relevant.length === 1
    ? `Based on the ${relevant[0].label} clause: ${relevant[0].summary}`
    : `I found ${relevant.length} relevant clauses. ${relevant.map((r) => `${r.label}: ${r.summary}`).join(" ")}`;

  return {
    content: lead,
    citations: relevant.map((r) => ({ label: r.label, page: r.pageNumber, sourceText: r.sourceText })),
  };
}
