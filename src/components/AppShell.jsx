import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Search,
  Database,
  Bot,
  Bell,
  HelpCircle,
  ChevronDown,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Overview", icon: LayoutDashboard, badge: null, group: "Workspace" },
  { to: "/lead-search", label: "Lead Search", icon: Search, badge: "47", group: "Workspace" },
  { to: "/aisdr", label: "Enrichment Lab", icon: Database, badge: null, group: "Workspace" },
  { to: "/enrichment", label: "AISDR Pipeline", icon: Bot, badge: "live", group: "Intelligence" },
  // { to: "/settings", label: "Settings", icon: Settings, badge: null, group: "Account" },
];

function Logo() {
  return (
    <div className="flex items-center gap-3 px-5 pt-7 pb-8">
      <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-[image:var(--gradient-warm)] text-white shadow-[0_8px_24px_-8px_oklch(0.65_0.18_35_/_0.6)]">
        <span className="font-display text-xl font-bold leading-none">L</span>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[color:var(--success)] ring-2 ring-[color:var(--surface-sidebar)]" />
      </div>
      <div className="leading-tight">
        <div className="font-display text-[17px] font-bold tracking-tight text-white">LeadLens</div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
          Clinical Enrichment
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const grouped = NAV.reduce((acc, n) => {
    acc[n.group] = acc[n.group] || [];
    acc[n.group].push(n);
    return acc;
  }, {});
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[256px] flex-col bg-surface-sidebar text-white/80 lg:flex">
      <Logo />

      {/* <div className="px-3 pb-4">
         <button className="group flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-white/60 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white">
           <Search className="h-3.5 w-3.5" />
           <span className="flex-1">Quick search…</span>
           <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white/70">⌘K</kbd>
         </button>
        </div> */}

      <nav className="flex-1 space-y-5 overflow-y-auto px-3">
        {Object.entries(grouped).map(([group, items]) => (
          <div key={group}>
            <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
              {group}
            </div>
            <div className="space-y-0.5">
              {items.map((item) => {
                const active = path === item.to;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                      active
                        ? "bg-white/10 text-white shadow-[var(--shadow-soft)]"
                        : "text-white/60 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {active && (
                      <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[color:var(--accent-amber)]" />
                    )}
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] transition-colors",
                        active ? "text-[color:var(--accent-amber)]" : "",
                      )}
                      strokeWidth={2}
                    />
                    <span className="flex-1">{item.label}</span>
                    {item.badge === "live" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--success)]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[color:var(--success)]">
                        <span className="h-1 w-1 animate-pulse rounded-full bg-[color:var(--success)]" />
                        Live
                      </span>
                    ) : item.badge ? (
                      <span className="tabular rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/70 group-hover:bg-white/15">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Engine status */}
      {/* <div className="mx-3 mb-3 mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-4">
         <div className="flex items-center justify-between">
           <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Enrichment Engine</div>
           <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--success)]">
             <span className="relative flex h-1.5 w-1.5">
               <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--success)] opacity-60" />
               <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--success)]" />
             </span>
             Online
           </span>
         </div>
         <div className="mt-3 flex items-baseline gap-2">
           <Zap className="h-3.5 w-3.5 text-[color:var(--accent-amber)]" />
           <div className="text-xs text-white/80">
             <span className="tabular font-bold">24 ms</span>{" "}
             <span className="text-white/50">p50 latency</span>
           </div>
         </div>
         <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
           <div className="h-full w-[88%] rounded-full bg-[image:var(--gradient-warm)]" />
         </div>
         <div className="mt-2 flex justify-between text-[10px] tabular text-white/40">
           <span>Throughput</span>
           <span className="text-white/70">2,140 / hr</span>
         </div>
        </div> */}

      {/* User card */}
      <div className="m-3 mt-0 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:bg-white/[0.08]">
        <div className="relative">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[image:var(--gradient-warm)] text-xs font-bold text-white">
            AC
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[color:var(--success)] ring-2 ring-[color:var(--surface-sidebar)]" />
        </div>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-sm font-semibold text-white">Alex Chen</div>
          <div className="truncate text-[11px] text-white/50">Senior Pipeline Analyst</div>
        </div>
        <ChevronDown className="h-4 w-4 text-white/40" />
      </div>
    </aside>
  );
}

function Topbar({ children }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-white/10 bg-[oklch(0.22_0.12_285_/_0.55)] px-6 backdrop-blur-2xl">
      <div className="flex flex-1 items-center gap-3 text-sm">{children}</div>
      <nav className="hidden items-center gap-1 rounded-full border bg-card p-1 text-sm shadow-[var(--shadow-soft)] md:flex">
        <a
          className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background"
          href="#"
        >
          Workspaces
        </a>
        <a
          className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          href="#"
        >
          Logs
        </a>
        <a
          className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          href="#"
        >
          API
        </a>
      </nav>
      <div className="flex items-center gap-1.5">
        <button className="hidden h-9 items-center gap-1.5 rounded-lg border bg-card px-2.5 text-xs font-medium text-muted-foreground shadow-[var(--shadow-soft)] transition-colors hover:text-foreground md:inline-flex">
          <BookOpen className="h-3.5 w-3.5" /> Docs
        </button>
        <button className="relative grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[color:var(--danger)] ring-2 ring-background" />
        </button>
        <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <HelpCircle className="h-[18px] w-[18px]" />
        </button>
        <span className="ml-1 hidden items-center gap-1 rounded-full border border-[color:var(--accent-amber)]/30 bg-[color:var(--accent-amber-soft)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--warning-foreground)] md:inline-flex">
          <Sparkles className="h-3 w-3" /> Pro
        </span>
      </div>
    </header>
  );
}

export function AppShell({ topbar, children }) {
  return (
    <div className="min-h-screen w-full text-foreground">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-col lg:pl-[256px]">
        <Topbar>{topbar}</Topbar>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
