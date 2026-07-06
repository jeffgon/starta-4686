import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { CalendarClock } from "lucide-react";
import { AppShell } from "../../components/app/sidebar";
import { api } from "../../lib/api";

export default function CriticalDatesPage() {
  const dates = useQuery({
    queryKey: ["critical-dates"],
    queryFn: async () => (await api["critical-dates"].$get()).json(),
  });

  const sorted = [...(dates.data?.dates ?? [])].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10">
        <h1 className="font-display text-3xl text-white">Critical Dates</h1>
        <p className="mt-1 text-sm text-[#6c6d80]">Every deadline across your portfolio, tracked automatically.</p>

        <div className="mt-8 rounded-2xl border border-[#232b32] bg-[#12181d]">
          {dates.isLoading ? (
            <div className="p-6 text-sm text-[#6c6d80]">Loading…</div>
          ) : sorted.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
              <CalendarClock className="size-8 text-[#6c6d80]" />
              <p className="text-sm text-[#cecfd0]">No critical dates yet.</p>
              <Link to="/app/leases">
                <span className="cursor-pointer text-sm text-[#3b6cf6] hover:underline">Upload a lease to get started</span>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#232b32]">
              {sorted.map((d) => (
                <Link key={d.id} to={`/app/leases/${d.leaseId}`}>
                  <div className="flex cursor-pointer items-center justify-between px-6 py-4 hover:bg-[#1a2128]">
                    <div>
                      <p className="text-sm font-medium text-white">{d.label}</p>
                      <p className="text-xs text-[#6c6d80]">{d.propertyName} · {d.tenantName}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {d.status === "overdue" && (
                        <span className="rounded-full bg-[#ef4444]/10 px-2.5 py-1 text-[10px] text-[#ef4444]">Due Soon</span>
                      )}
                      <span className="text-sm text-[#cecfd0]">{new Date(d.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
