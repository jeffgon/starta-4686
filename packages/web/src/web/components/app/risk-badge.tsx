const CONFIG: Record<string, { dot: string; text: string; label: string }> = {
  low: { dot: "bg-[#22c55e]", text: "text-[#22c55e]", label: "Low Risk" },
  medium: { dot: "bg-[#f59e0b]", text: "text-[#f59e0b]", label: "Medium Risk" },
  high: { dot: "bg-[#ef4444]", text: "text-[#ef4444]", label: "High Risk" },
};

export function RiskBadge({ level }: { level: string }) {
  const c = CONFIG[level] ?? CONFIG.medium;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a2128] px-2.5 py-1 text-xs ${c.text}`}>
      <span className={`size-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}
