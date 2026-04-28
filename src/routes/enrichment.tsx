import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui-bits";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Mail,
  Phone,
  ChevronRight,
  ShieldCheck,
  Globe,
  Building2,
  MapPin,
  Link2,
  ChevronDown,
} from "lucide-react";

export const Route = createFileRoute("/enrichment")({
  component: EnrichmentPage,
});

function CheckRow({
  num,
  title,
  status,
  badges,
  children,
  open,
}: {
  num: number;
  title: string;
  status: "ok" | "warn" | "fail";
  badges?: React.ReactNode;
  children?: React.ReactNode;
  open?: boolean;
}) {
  const Icon = status === "ok" ? CheckCircle2 : status === "warn" ? AlertTriangle : XCircle;
  const color = status === "ok" ? "text-[color:var(--success)] bg-success-soft" : status === "warn" ? "text-[color:var(--warning-foreground)] bg-warning-soft" : "text-[color:var(--danger)] bg-danger-soft";
  return (
    <div className="rounded-xl border bg-card transition-colors hover:bg-surface-raised/40">
      <div className="flex items-center gap-3 p-4">
        <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${color}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 text-sm font-semibold">
          {num}. {title}
        </div>
        {badges}
        {children && <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />}
      </div>
      {open && children && <div className="border-t bg-surface-panel/50 p-4">{children}</div>}
    </div>
  );
}

function ToggleChip({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${active ? "bg-info-soft text-[color:var(--info)] ring-1 ring-info/30" : "border bg-card text-muted-foreground hover:bg-muted"}`}>{children}</span>
  );
}

function EnrichmentPage() {
  return (
    <AppShell
      topbar={
        <div className="flex items-center gap-2 text-sm">
          <span className="rounded-full bg-success-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--success)] ring-1 ring-inset ring-success/30">Live Enrichment</span>
        </div>
      }
    >
      <div className="mx-auto max-w-[1400px] p-6 pb-32">
        {/* Lead header */}
        <Card className="mb-6 overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-4 p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-white shadow-[var(--shadow-soft)]">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight">NebulaStream AI</h1>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-info-soft text-[color:var(--info)]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Link2 className="h-3.5 w-3.5" /> nebulastream.io</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> B2B SaaS / Data Infrastructure</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> San Francisco, CA</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="label-caps">Enrichment Verdict</div>
              <div className="flex items-center gap-2">
                <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-[color:var(--success)] px-4 text-sm font-bold text-success-foreground shadow-[var(--shadow-soft)]">
                  <CheckCircle2 className="h-4 w-4" /> PASS
                </button>
                <button className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-semibold text-muted-foreground hover:bg-muted">
                  <XCircle className="h-4 w-4" /> DQ
                </button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Checklist */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[color:var(--success)]" />
              <h2 className="text-lg font-semibold tracking-tight">7-Point Validation Checklist</h2>
            </div>

            <CheckRow num={1} title="Website Reachability" status="ok" open badges={<span className="rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[color:var(--success)]">HTTP 200</span>}>
              <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="text-muted-foreground">DNS Resolution: <span className="font-semibold text-foreground">Success (1.1.1.1)</span></div>
                  <div className="text-muted-foreground">SSL Certificate: <span className="font-semibold text-[color:var(--success)]">Valid (Exp: 2025-10-12)</span></div>
                  <div className="text-muted-foreground">Load Time: <span className="font-semibold text-foreground tabular">1.2 s</span></div>
                </div>
                <div className="rounded-lg border bg-card p-3 font-mono text-[11px] text-muted-foreground">
                  <div className="text-foreground">$ curl -I https://nebulastream.io</div>
                  <div className="text-[color:var(--success)]">HTTP/2 200 OK</div>
                  <div>server: cloudflare</div>
                  <div>content-type: text/html</div>
                </div>
              </div>
            </CheckRow>

            <CheckRow num={2} title="Business Model Classification" status="ok" badges={
              <div className="flex gap-1.5">
                <ToggleChip>SMB</ToggleChip>
                <ToggleChip active>Mid-market</ToggleChip>
                <ToggleChip>Enterprise</ToggleChip>
              </div>
            } />

            <CheckRow num={3} title="Geo-Linguistic Alignment" status="ok" badges={
              <div className="flex gap-1.5">
                <ToggleChip active>🇺🇸 USA (West)</ToggleChip>
                <ToggleChip active>English (EN-US)</ToggleChip>
              </div>
            } />

            <CheckRow num={4} title="Digital Footprint Scan" status="warn" open>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: "LinkedIn", val: "1,240 Followers", ok: true },
                  { label: "Instagram", val: "No profile found", ok: false },
                  { label: "Google Biz", val: "4.8 Rating (230 reviews)", ok: true },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg border bg-card p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-semibold">{s.label}</div>
                      {s.ok ? <CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" /> : <XCircle className="h-4 w-4 text-[color:var(--danger)]" />}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{s.val}</div>
                  </div>
                ))}
              </div>
            </CheckRow>

            <CheckRow num={5} title="Domain Authority Check" status="ok" badges={
              <div className="flex gap-1.5">
                <ToggleChip active>Direct</ToggleChip>
                <ToggleChip>Aggregator</ToggleChip>
              </div>
            } />

            <CheckRow num={6} title="Headcount & Scale Sanity" status="ok" badges={
              <div className="text-right text-xs">
                <div className="font-bold tabular text-foreground">50 – 200 Employees</div>
                <div className="text-muted-foreground">Verified via LinkedIn & Tax Filings</div>
              </div>
            } />

            <CheckRow num={7} title="Vertical Alignment" status="ok" badges={
              <ToggleChip active>Data Science / ML Ops</ToggleChip>
            } />
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <Card>
              <div className="border-b p-5">
                <div className="flex items-center gap-2">
                  <div className="grid h-7 w-7 place-items-center rounded-lg bg-info-soft text-[color:var(--info)]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="text-sm font-semibold">Key Decision Maker</div>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-sm font-bold text-white">SS</div>
                  <div>
                    <div className="font-semibold">Sarah Sterling</div>
                    <div className="text-xs text-primary">Director of Infrastructure</div>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <a className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-xs hover:bg-accent">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-mono">s.sterling@nebulastream.io</span>
                  </a>
                  <a className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-xs hover:bg-accent">
                    <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="tabular">+1 (415) 555-0192</span>
                  </a>
                </div>
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <div className="label-caps">Enrichment Confidence</div>
                    <div className="tabular text-sm font-bold text-[color:var(--success)]">94%</div>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-[color:var(--success)]" style={{ width: "94%" }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between border-b px-5 py-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Other Contacts Found</div>
                <span className="rounded-full bg-info-soft px-2 py-0.5 text-[10px] font-bold text-[color:var(--info)]">+2</span>
              </div>
              <div className="divide-y">
                {[
                  { in: "JD", name: "James D. Miller", role: "VP Operations" },
                  { in: "AL", name: "Anna Loft", role: "Head of Growth" },
                ].map((p) => (
                  <button key={p.name} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-surface-raised/60">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-muted text-[11px] font-bold">{p.in}</div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.role}</div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </Card>

            <Card>
              <div className="border-b px-5 py-3">
                <div className="label-caps">Analyst Notes</div>
              </div>
              <div className="p-5">
                <textarea
                  placeholder="Enter session notes here…"
                  className="h-24 w-full resize-none rounded-lg border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--success)]" />
                  Auto-saving…
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer action bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/90 px-6 py-3 backdrop-blur lg:left-[240px]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <kbd className="rounded-md border bg-card px-1.5 py-0.5 font-mono text-[10px]">ALT + [</kbd> Previous Lead
            <kbd className="rounded-md border bg-card px-1.5 py-0.5 font-mono text-[10px]">ALT + ]</kbd> Next Lead
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted">Discard</button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] hover:opacity-90">
              Save & Process Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}