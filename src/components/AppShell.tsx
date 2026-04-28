import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Search,
  Database,
  Bot,
  Settings,
  Bell,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Command,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, badge: null },
  { to: "/lead-search", label: "Lead Search", icon: Search, badge: "47" },
  { to: "/enrichment", label: "Enrichment", icon: Database, badge: null },
  { to: "/aisdr", label: "AISDR Pipeline", icon: Bot, badge: "live" },
  { to: "/settings", label: "Settings", icon: Settings, badge: null },
] as const;

function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-5 pt-6 pb-7">
      <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-white shadow-[0_8px_20px_-6px_oklch(0.62_0.13_200_/_0.5)]">
        <Sparkles className="h-5 w-5" strokeWidth={2.5} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[color:var(--success)] ring-2 ring-[color:var(--surface-sidebar)]" />
      </div>
      <div className="leading-tight">
        <div className="text-[15px] font-bold tracking-tight">LeadLens</div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Clinical Enrichment
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] flex-col border-r bg-surface-sidebar lg:flex">
      <Logo />

      <div className="px-3 pb-3">
        <button className="group flex w-full items-center gap-2 rounded-lg border bg-card px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1">Quick search…</span>
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold">⌘K</kbd>
        </button>
      </div>

      <div className="px-5 pb-2">
        <div className="label-caps">Workspace</div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3">
        {NAV.map((item) => {
          const active = path === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-accent text-accent-foreground shadow-[var(--shadow-soft)]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {active && (
                <span className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
              )}
              <Icon className={cn("h-[18px] w-[18px] transition-colors", active ? "text-primary" : "group-hover:text-foreground")} strokeWidth={2} />
              <span className="flex-1">{item.label}</span>
              {item.badge === "live" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[color:var(--success)]">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-[color:var(--success)]" />
                  Live
                </span>
              ) : item.badge ? (
                <span className="tabular rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground group-hover:bg-card">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Engine status */}
      <div className="mx-3 mb-3 mt-4 rounded-xl border bg-gradient-to-br from-info-soft to-transparent p-3">
        <div className="flex items-center justify-between">
          <div className="label-caps">Engine</div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--success)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--success)] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--success)]" />
            </span>
            Online
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Zap className="h-3.5 w-3.5 text-primary" />
          <div className="text-xs">
            <span className="tabular font-bold">24 ms</span>{" "}
            <span className="text-muted-foreground">latency</span>
          </div>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-card">
          <div className="h-full w-[88%] rounded-full bg-[image:var(--gradient-primary)]" />
        </div>
      </div>

      {/* User card */}
      <div className="m-3 mt-0 flex items-center gap-3 rounded-xl border bg-card p-3 transition-colors hover:bg-surface-raised">
        <div className="relative">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-xs font-bold text-white">
            AC
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[color:var(--success)] ring-2 ring-card" />
        </div>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-sm font-semibold">Alex Chen</div>
          <div className="truncate text-[11px] text-muted-foreground">Pro Analyst</div>
        </div>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </div>
    </aside>
  );
}

function Topbar({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-3 text-sm">{children}</div>
      <nav className="hidden items-center gap-1 rounded-full border bg-card p-1 text-sm md:flex">
        <a className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground" href="#">
          Workspaces
        </a>
        <a className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground" href="#">Logs</a>
        <a className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground" href="#">API Docs</a>
      </nav>
      <div className="flex items-center gap-1.5">
        <button className="relative grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[color:var(--danger)] ring-2 ring-background" />
        </button>
        <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <HelpCircle className="h-[18px] w-[18px]" />
        </button>
        <span className="ml-1 hidden rounded-full border border-success/30 bg-success-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--success)] md:inline-block">
          Pro Plan
        </span>
      </div>
    </header>
  );
}

export function AppShell({
  topbar,
  children,
}: {
  topbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-col lg:pl-[240px]">
        <Topbar>{topbar}</Topbar>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
