import { AppShell } from "../../components/app/sidebar";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-6 py-10 md:px-10">
        <h1 className="font-display text-3xl text-white">Settings</h1>
        <p className="mt-1 text-sm text-[#6c6d80]">Manage your team, billing, and security preferences.</p>

        <div className="mt-8 space-y-4">
          {["Team & Seats", "Billing & Plan", "Security & Compliance", "Notifications"].map((s) => (
            <div key={s} className="flex items-center justify-between rounded-2xl border border-[#232b32] bg-[#12181d] px-6 py-5">
              <span className="text-sm text-white">{s}</span>
              <span className="text-xs text-[#6c6d80]">Coming soon</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
