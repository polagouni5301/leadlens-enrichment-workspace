import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, PageHeader, SectionHeader, StatusPill } from "@/components/ui-bits";
import {
  Key,
  Users,
  ShieldCheck,
  Webhook,
  Bell,
  Plus,
  Copy,
  Trash2,
  ChevronRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

const SECTIONS = [
  { id: "general", label: "General", icon: ShieldCheck },
  { id: "api", label: "API & Keys", icon: Key, active: true },
  { id: "validation", label: "Validation Rules", icon: CheckCircle2 },
  { id: "team", label: "Team Members", icon: Users },
  { id: "webhooks", label: "Webhooks", icon: Webhook },
  { id: "notifications", label: "Notifications", icon: Bell },
];

const KEYS = [
  {
    name: "Production · Vercel deploys",
    key: "ll_live_8821•••••4f2a",
    created: "Mar 14, 2026",
    lastUsed: "12 min ago",
    env: "LIVE",
  },
  {
    name: "Staging · CI pipeline",
    key: "ll_test_aa19•••••be7c",
    created: "Feb 02, 2026",
    lastUsed: "3 hr ago",
    env: "TEST",
  },
  {
    name: "Local · Alex Chen",
    key: "ll_dev_4d2b•••••91ee",
    created: "Jan 28, 2026",
    lastUsed: "Yesterday",
    env: "DEV",
  },
];

const TEAM = [
  { name: "Alex Chen", email: "alex@leadlens.io", role: "Owner", initial: "AC" },
  { name: "Priya Raman", email: "priya@leadlens.io", role: "Admin", initial: "PR" },
  { name: "Marco Silva", email: "marco@leadlens.io", role: "Analyst", initial: "MS" },
  { name: "Jordan Wells", email: "jordan@leadlens.io", role: "Viewer", initial: "JW" },
];

const RULES = [
  { label: "Reject role-based emails", desc: "info@, sales@, contact@…", on: true },
  { label: "Disqualify free-mail domains", desc: "gmail.com, outlook.com, yahoo.com", on: true },
  {
    label: "Require LinkedIn verification",
    desc: "Profile URL must resolve via Sales Nav",
    on: true,
  },
  {
    label: "Min. headcount > 25",
    desc: "Filter SMB & solopreneurs from enterprise lists",
    on: false,
  },
  {
    label: "Geo-fence to NA / EMEA",
    desc: "Drop APAC contacts unless explicitly tagged",
    on: false,
  },
];

function envTone(e) {
  return e === "LIVE" ? "success" : e === "TEST" ? "warning" : "info";
}

function SettingsPage() {
  return (
    <AppShell topbar={<div className="text-sm font-semibold">Settings</div>}>
      <div className="mx-auto max-w-[1400px] space-y-8 p-6 lg:p-8">
        <PageHeader
          eyebrow="Workspace · main"
          title="Settings & configuration"
          description="Govern access, calibrate validation thresholds and wire LeadLens into the rest of your stack."
          meta={
            <>
              <span>4 members</span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span>3 active API keys</span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span>
                Plan <span className="font-semibold text-foreground">Pro</span>
              </span>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
          {/* Side nav */}
          <nav className="space-y-1">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  className={
                    s.active
                      ? "flex w-full items-center gap-3 rounded-xl border bg-card px-3 py-2.5 text-left text-sm font-semibold shadow-[var(--shadow-soft)]"
                      : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  }
                >
                  <Icon
                    className={`h-4 w-4 ${s.active ? "text-[color:var(--accent-amber)]" : ""}`}
                  />
                  <span className="flex-1">{s.label}</span>
                  {s.active && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
                </button>
              );
            })}
          </nav>

          {/* Content */}
          <div className="space-y-6 min-w-0">
            <Card>
              <SectionHeader
                eyebrow="Access"
                title="API keys"
                subtitle="Each key is scoped to an environment. Rotate quarterly."
                action={
                  <button className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-foreground px-3 text-xs font-semibold text-background shadow-[var(--shadow-soft)] hover:opacity-90">
                    <Plus className="h-3.5 w-3.5" /> Create key
                  </button>
                }
              />

              <div className="divide-y">
                {KEYS.map((k) => (
                  <div
                    key={k.key}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="font-semibold">{k.name}</div>
                        <StatusPill tone={envTone(k.env)}>{k.env}</StatusPill>
                      </div>
                      <div className="mt-1 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        <span>{k.key}</span>
                        <button className="rounded p-1 hover:bg-muted hover:text-foreground">
                          <Copy className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-muted-foreground">
                      <div>
                        <div className="label-caps">Created</div>
                        <div className="mt-0.5 tabular text-foreground">{k.created}</div>
                      </div>
                      <div>
                        <div className="label-caps">Last used</div>
                        <div className="mt-0.5 tabular text-foreground">{k.lastUsed}</div>
                      </div>
                      <button className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-danger-soft hover:text-[color:var(--danger)]">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <Card>
                <SectionHeader
                  eyebrow="Pipeline"
                  title="Validation rules"
                  subtitle="Toggle the clinical filters applied to every batch."
                />
                <div className="divide-y">
                  {RULES.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold">{r.label}</div>
                        <div className="text-xs text-muted-foreground">{r.desc}</div>
                      </div>
                      <button
                        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${r.on ? "bg-[color:var(--success)]" : "bg-muted"}`}
                        aria-pressed={r.on}
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-[var(--shadow-soft)] transition-transform ${r.on ? "translate-x-[22px]" : "translate-x-0.5"}`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <SectionHeader
                  eyebrow="Members"
                  title="Team"
                  subtitle="Invite analysts, ops and revenue partners."
                  action={
                    <button className="inline-flex h-9 items-center gap-1.5 rounded-xl border bg-card px-3 text-xs font-semibold shadow-[var(--shadow-soft)] hover:bg-muted">
                      <Plus className="h-3.5 w-3.5" /> Invite
                    </button>
                  }
                />

                <div className="divide-y">
                  {TEAM.map((m) => (
                    <div
                      key={m.email}
                      className="flex items-center justify-between gap-3 px-5 py-3.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-bold text-background">
                          {m.initial}
                        </div>
                        <div className="min-w-0 leading-tight">
                          <div className="truncate text-sm font-semibold">{m.name}</div>
                          <div className="truncate font-mono text-[11px] text-muted-foreground">
                            {m.email}
                          </div>
                        </div>
                      </div>
                      <span className="rounded-full border bg-muted px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
                        {m.role}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:items-center">
                <div className="p-6">
                  <div className="label-caps">Danger zone</div>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">
                    Delete this workspace
                  </h3>
                  <p className="mt-1 max-w-md text-sm text-muted-foreground">
                    This permanently removes all leads, enrichment runs, API keys and member access.
                    This action cannot be undone.
                  </p>
                </div>
                <div className="border-t bg-danger-soft/30 p-6 md:border-l md:border-t-0">
                  <button className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--danger)]/30 bg-card px-4 py-2 text-sm font-bold text-[color:var(--danger)] hover:bg-[color:var(--danger)] hover:text-danger-foreground">
                    <XCircle className="h-4 w-4" /> Delete workspace
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
