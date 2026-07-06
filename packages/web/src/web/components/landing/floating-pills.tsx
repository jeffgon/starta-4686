const PILLS = [
  { label: "Co-Tenancy", top: "8%", left: "6%", delay: "0s" },
  { label: "Termination Rights", top: "18%", left: "72%", delay: "1.2s" },
  { label: "Permitted Use", top: "62%", left: "4%", delay: "2.1s" },
  { label: "TI Allowance", top: "70%", left: "80%", delay: "0.6s" },
  { label: "Rent Escalation", top: "40%", left: "88%", delay: "1.8s" },
  { label: "CAM Reconciliation", top: "85%", left: "40%", delay: "0.9s" },
];

export function FloatingPills() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {PILLS.map((p) => (
        <span
          key={p.label}
          className="animate-drift absolute rounded-full border border-white/10 bg-[#1a2128]/80 px-4 py-1.5 text-xs text-[#cecfd0] whitespace-nowrap"
          style={{ top: p.top, left: p.left, animationDelay: p.delay }}
        >
          {p.label}
        </span>
      ))}
    </div>
  );
}
