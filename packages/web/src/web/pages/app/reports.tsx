import { FileBarChart } from "lucide-react";
import { AppShell } from "../../components/app/sidebar";

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10">
        <h1 className="font-display text-3xl text-white">Reports</h1>
        <p className="mt-1 text-sm text-[#6c6d80]">White-label, portfolio-wide owner reports.</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#232b32] bg-[#12181d] px-6 py-20 text-center">
          <FileBarChart className="size-8 text-[#6c6d80]" />
          <p className="text-sm text-[#cecfd0]">White-label reporting is coming soon.</p>
          <p className="max-w-sm text-xs text-[#6c6d80]">
            Generate branded PDF reports from your structured lease data — ready for owners and investors.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
