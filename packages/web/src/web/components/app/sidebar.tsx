import { Link, useLocation } from "wouter";
import { LayoutDashboard, FileStack, MessageSquareText, CalendarClock, FileBarChart, Settings } from "lucide-react";

const NAV = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/leases", label: "Leases", icon: FileStack },
  { href: "/app/critical-dates", label: "Critical Dates", icon: CalendarClock },
  { href: "/app/reports", label: "Reports", icon: FileBarChart },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-60 flex-col border-r border-[#232b32] bg-[#0a1015] px-4 py-6 md:flex">
      <Link to="/">
        <span className="font-display px-2 text-xl text-white cursor-pointer">Strata</span>
      </Link>

      <nav className="mt-10 flex flex-1 flex-col gap-1">
        {NAV.map((item) => {
          const active = item.href === "/app" ? location === "/app" : location.startsWith(item.href);
          return (
            <Link key={item.href} to={item.href}>
              <span
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1a2128] text-white"
                    : "text-[#6c6d80] hover:bg-[#12181d] hover:text-[#cecfd0]"
                }`}
              >
                <item.icon className="size-4" />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="rounded-lg border border-[#232b32] bg-[#12181d] p-4">
        <p className="text-xs text-[#6c6d80]">Signed in as</p>
        <p className="mt-1 text-sm text-white">demo@strata.com</p>
      </div>
    </aside>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a1015] font-body text-white">
      <AppSidebar />
      <main className="md:pl-60">{children}</main>
    </div>
  );
}
