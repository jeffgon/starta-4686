import { useEffect, useRef, useState } from "react";
import { useParams } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Send, FileText, Loader2, Sparkles, ExternalLink } from "lucide-react";
import { AppShell } from "../../components/app/sidebar";
import { RiskBadge } from "../../components/app/risk-badge";
import { api } from "../../lib/api";

type Citation = { label: string; page: number; sourceText: string };

export default function LeaseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const leaseId = Number(id);
  const queryClient = useQueryClient();
  const [question, setQuestion] = useState("");
  const [activeClauseLabel, setActiveClauseLabel] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const clauseRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const lease = useQuery({
    queryKey: ["lease", leaseId],
    queryFn: async () => (await api.leases[":id"].$get({ param: { id: String(leaseId) } })).json(),
    refetchInterval: (q) => (q.state.data?.lease?.status === "processing" ? 1500 : false),
  });

  const clauses = useQuery({
    queryKey: ["lease-clauses", leaseId],
    queryFn: async () => (await api.leases[":id"].clauses.$get({ param: { id: String(leaseId) } })).json(),
    enabled: lease.data?.lease?.status === "ready",
  });

  const criticalDates = useQuery({
    queryKey: ["lease-dates", leaseId],
    queryFn: async () => (await api.leases[":id"]["critical-dates"].$get({ param: { id: String(leaseId) } })).json(),
    enabled: lease.data?.lease?.status === "ready",
  });

  const chat = useQuery({
    queryKey: ["lease-chat", leaseId],
    queryFn: async () => (await api.leases[":id"].chat.$get({ param: { id: String(leaseId) } })).json(),
  });

  const sendMessage = useMutation({
    mutationFn: async (message: string) => {
      const res = await api.leases[":id"].chat.$post({ param: { id: String(leaseId) }, json: { message } });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lease-chat", leaseId] });
    },
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chat.data]);

  const handleSend = () => {
    const q = question.trim();
    if (!q || sendMessage.isPending) return;
    setQuestion("");
    sendMessage.mutate(q);
  };

  const jumpToClause = (label: string) => {
    setActiveClauseLabel(label);
    clauseRefs.current[label]?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setActiveClauseLabel(null), 2200);
  };

  if (lease.isLoading) {
    return (
      <AppShell>
        <div className="flex h-screen items-center justify-center text-sm text-[#6c6d80]">Loading lease…</div>
      </AppShell>
    );
  }

  const leaseData = lease.data?.lease;
  if (!leaseData) {
    return (
      <AppShell>
        <div className="flex h-screen items-center justify-center text-sm text-[#6c6d80]">Lease not found.</div>
      </AppShell>
    );
  }

  if (leaseData.status === "processing") {
    return (
      <AppShell>
        <div className="flex h-[calc(100vh-2rem)] flex-col items-center justify-center gap-4 text-center">
          <Loader2 className="size-8 animate-spin text-[#3b6cf6]" />
          <p className="text-white">Strata is reading {leaseData.fileName}…</p>
          <p className="text-sm text-[#6c6d80]">Extracting clauses, scoring risk, and mapping critical dates.</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex h-screen flex-col md:h-screen">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#232b32] px-6 py-4">
          <div>
            <h1 className="text-lg font-medium text-white">{leaseData.propertyName}</h1>
            <p className="text-xs text-[#6c6d80]">{leaseData.tenantName} · {leaseData.fileName}</p>
          </div>
          <RiskBadge level={leaseData.riskScore} />
        </div>

        <div className="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-2">
          {/* Document / clause panel */}
          <div className="strata-scrollbar overflow-y-auto border-r border-[#232b32] px-6 py-6">
            <div className="mb-4 flex items-center gap-2 text-sm text-[#6c6d80]">
              <FileText className="size-4" /> Extracted Clauses & Highlights
            </div>

            {clauses.isLoading ? (
              <p className="text-sm text-[#6c6d80]">Loading clauses…</p>
            ) : (
              <div className="space-y-4">
                {(clauses.data?.clauses ?? []).map((c) => (
                  <div
                    key={c.id}
                    ref={(el) => { clauseRefs.current[c.label] = el; }}
                    className={`rounded-xl border p-5 transition-all ${
                      activeClauseLabel === c.label
                        ? "border-[#3b6cf6] bg-[#3b6cf6]/10"
                        : "border-[#232b32] bg-[#12181d]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-white">{c.label}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-[#6c6d80]">Page {c.pageNumber}</span>
                        <RiskBadge level={c.riskLevel} />
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-[#cecfd0]">{c.summary}</p>
                    <div className="mt-3 rounded-lg bg-[#f59e0b]/10 border-l-2 border-[#f59e0b] px-3 py-2">
                      <p className="text-xs italic leading-relaxed text-[#e8c47a]">{c.sourceText}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {criticalDates.data && (criticalDates.data.dates ?? []).length > 0 && (
              <div className="mt-8">
                <p className="mb-3 text-sm text-[#6c6d80]">Critical Dates</p>
                <div className="space-y-2">
                  {criticalDates.data.dates.map((d) => (
                    <div key={d.id} className="flex items-center justify-between rounded-lg border border-[#232b32] bg-[#12181d] px-4 py-2.5">
                      <span className="text-sm text-white">{d.label}</span>
                      <span className="text-xs text-[#6c6d80]">{new Date(d.date).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chat panel */}
          <div className="flex flex-col overflow-hidden">
            <div ref={scrollRef} className="strata-scrollbar flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {(chat.data?.messages ?? []).length === 0 && (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <Sparkles className="size-8 text-[#3b6cf6]" />
                  <p className="text-white">Ask Strata anything about this lease</p>
                  <p className="max-w-xs text-sm text-[#6c6d80]">
                    "What are the termination rights?" or "Is there a co-tenancy clause?"
                  </p>
                </div>
              )}

              {(chat.data?.messages ?? []).map((m) => (
                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      m.role === "user"
                        ? "bg-[#3b6cf6] text-white"
                        : "border border-[#232b32] bg-[#12181d] text-[#cecfd0]"
                    }`}
                  >
                    <p>{m.content}</p>
                    {m.role === "assistant" && (m.citations as Citation[])?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {(m.citations as Citation[]).map((c, i) => (
                          <button
                            key={i}
                            onClick={() => jumpToClause(c.label)}
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#1a2128] px-2.5 py-1 text-xs text-[#3b6cf6] hover:bg-[#232b32]"
                          >
                            <ExternalLink className="size-3" /> {c.label} · p.{c.page}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {sendMessage.isPending && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-[#232b32] bg-[#12181d] px-4 py-3 text-sm text-[#6c6d80]">
                    <Loader2 className="size-3.5 animate-spin" /> Strata is thinking…
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#232b32] p-4">
              <div className="flex items-center gap-2 rounded-full border border-[#232b32] bg-[#12181d] px-2 py-2">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask a question about this lease…"
                  className="flex-1 bg-transparent px-3 text-sm text-white placeholder:text-[#6c6d80] outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={sendMessage.isPending || !question.trim()}
                  className="flex size-9 items-center justify-center rounded-full bg-[#3b6cf6] text-white transition-opacity disabled:opacity-40"
                >
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
