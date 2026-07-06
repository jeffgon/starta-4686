import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Building2, TrendingUp, AlertTriangle, CalendarClock, Upload, ArrowRight } from "lucide-react";
import { AppShell } from "../../components/app/sidebar";
import { RiskBadge } from "../../components/app/risk-badge";
import { api } from "../../lib/api";

export default function Dashboard() {
  const summary = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: async () => (await api.dashboard.summary.$get()).json(),
  });

  const leases = useQuery({
    queryKey: ["leases"],
    queryFn: async () => (await api.leases.$get()).json(),
  });

  const dates = useQuery({
    queryKey: ["critical-dates"],
    queryFn: async () => (await api["critical-dates"].$get()).json(),
  });

  const upcoming = (dates.data?.dates ?? [])
    .filter((d) => d.status !== "done")
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl text-white">Portfolio Dashboard</h1>
            <p className="mt-1 text-sm text-[#6c6d80]">Everything Strata knows about your leases, at a glance.</p>
          </div>
          <Link to="/app/leases">
            <span className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.02]">
              <Upload className="size-4" /> Upload Lease
            </span>
          </Link>
        </div>

        {/* Summary cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Building2}
            label="Active Leases"
            value={summary.isLoading ? "—" : String(summary.data?.total ?? 0)}
          />
          <StatCard
            icon={AlertTriangle}
            label="High Risk Leases"
            value={summary.isLoading ? "—" : String(summary.data?.highRisk ?? 0)}
            accent="text-[#ef4444]"
          />
          <StatCard
            icon={CalendarClock}
            label="Upcoming Critical Dates"
            value={summary.isLoading ? "—" : String(summary.data?.upcomingCount ?? 0)}
          />
          <StatCard
            icon={TrendingUp}
            label="Total Base Rent / mo"
            value={summary.isLoading ? "—" : `$${Math.round(summary.data?.totalRent ?? 0).toLocaleString()}`}
          />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Lease table */}
          <div className="lg:col-span-2 rounded-2xl border border-[#232b32] bg-[#12181d]">
            <div className="flex items-center justify-between border-b border-[#232b32] px-6 py-4">
              <h2 className="text-sm font-medium text-white">Recent Leases</h2>
              <Link to="/app/leases">
                <span className="cursor-pointer text-xs text-[#6c6d80] hover:text-white">View all</span>
              </Link>
            </div>
            {leases.isLoading ? (
              <div className="p-6 text-sm text-[#6c6d80]">Loading leases…</div>
            ) : (leases.data?.leases ?? []).length === 0 ? (
              <EmptyLeases />
            ) : (
              <div className="divide-y divide-[#232b32]">
                {(leases.data?.leases ?? []).slice(0, 6).map((lease) => (
                  <Link key={lease.id} to={`/app/leases/${lease.id}`}>
                    <div className="flex cursor-pointer items-center justify-between px-6 py-4 hover:bg-[#1a2128]">
                      <div>
                        <p className="text-sm font-medium text-white">{lease.propertyName}</p>
                        <p className="text-xs text-[#6c6d80]">{lease.tenantName}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        {lease.status === "processing" ? (
                          <span className="text-xs text-[#f59e0b]">Processing…</span>
                        ) : (
                          <RiskBadge level={lease.riskScore} />
                        )}
                        <ArrowRight className="size-4 text-[#6c6d80]" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Critical dates */}
          <div className="rounded-2xl border border-[#232b32] bg-[#12181d]">
            <div className="flex items-center justify-between border-b border-[#232b32] px-6 py-4">
              <h2 className="text-sm font-medium text-white">Upcoming Dates</h2>
              <Link to="/app/critical-dates">
                <span className="cursor-pointer text-xs text-[#6c6d80] hover:text-white">View all</span>
              </Link>
            </div>
            {dates.isLoading ? (
              <div className="p-6 text-sm text-[#6c6d80]">Loading…</div>
            ) : upcoming.length === 0 ? (
              <div className="p-6 text-sm text-[#6c6d80]">No critical dates yet. Upload a lease to get started.</div>
            ) : (
              <div className="divide-y divide-[#232b32]">
                {upcoming.map((d) => (
                  <div key={d.id} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-white">{d.label}</p>
                      {d.status === "overdue" && (
                        <span className="rounded-full bg-[#ef4444]/10 px-2 py-0.5 text-[10px] text-[#ef4444]">Due Soon</span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#6c6d80]">
                      {d.propertyName} · {new Date(d.date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: any;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#232b32] bg-[#12181d] p-5">
      <Icon className={`size-5 ${accent ?? "text-[#3b6cf6]"}`} />
      <p className={`font-display mt-4 text-3xl ${accent ?? "text-white"}`}>{value}</p>
      <p className="mt-1 text-xs text-[#6c6d80]">{label}</p>
    </div>
  );
}

function EmptyLeases() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <Upload className="size-8 text-[#6c6d80]" />
      <p className="text-sm text-[#cecfd0]">No leases uploaded yet.</p>
      <Link to="/app/leases">
        <span className="cursor-pointer text-sm text-[#3b6cf6] hover:underline">Upload your first lease</span>
      </Link>
    </div>
  );
}
