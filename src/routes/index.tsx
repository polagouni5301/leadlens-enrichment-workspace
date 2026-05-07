import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, MetricCard, PageHeader, ProgressBar, SectionHeader, StatusPill } from "@/components/ui-bits";
import {
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Upload,
  Zap,
  Download,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Filter,
  ChevronDown,
  Wifi,
  Activity,
  ArrowUpRight,
  FileSpreadsheet,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const LEADS = [
  { id: "LD-2026-0412", initial: "N", company: "NexGen Robotics", domain: "nexgen-robotics.ai", region: "NA-West", status: "PENDING", confidence: 42, tone: "warning" as const },
  { id: "LD-2026-0388", initial: "S", company: "Stripe", domain: "stripe.com", region: "Global", status: "PASSED", confidence: 96, tone: "success" as const },
  { id: "LD-2026-0401", initial: "L", company: "Local Bakery Co", domain: "localbakery.io", region: "EMEA", status: "DQ", confidence: 18, tone: "danger" as const, sub: "(SIZE)" },
  { id: "LD-2026-0445", initial: "A", company: "Auth0 by Okta", domain: "auth0.com", region: "NA-East", status: "PASSED", confidence: 92, tone: "success" as const },
  { id: "LD-2026-0461", initial: "V", company: "Vercel Inc.", domain: "vercel.com", region: "NA-West", status: "PASSED", confidence: 88, tone: "success" as const },
];

const FEED = [
  { tone: "success", title: "Snowflake passed all 7 checks", time: "2 min ago", body: "Decision-maker email validated via SMTP probe." },
  { tone: "warning", title: "Job #8821 moved 4 leads to AISDR", time: "12 min ago", body: "Bounce risk above 18% — secondary validator queued." },
  { tone: "danger", title: "12 leads disqualified: domain aggregator", time: "1 hr ago", body: "freelancer.net, gmail.com flagged by domain authority filter." },
  { tone: "info", title: "Weekly digest scheduled", time: "3 hr ago", body: "Pipeline summary will be delivered Monday 09:00 PT." },
] as const;

function Index() {
  return (
    <AppShell
      topbar={
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Global Search leads.. "
            className="h-9 w-full rounded-xl border bg-card pl-9 pr-3 text-sm shadow-[var(--shadow-soft)] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      }
    >
      <div className="mx-auto max-w-[1600px] space-y-6 p-6 pb-32 lg:p-8">
        {/* <PageHeader
          eyebrow="Tuesday, April 28 — Workspace overview"
          title="Pipeline is healthy. 412 records in active enrichment."
          // description="A clinical view of every lead moving through validation, enrichment and AISDR routing today."
          // meta={
          //   <>
          //     <span className="inline-flex items-center gap-1.5"><Activity className="h-3.5 w-3.5 text-[color:var(--success)]" /> All providers online</span>
          //     <span className="h-1 w-1 rounded-full bg-border" />
          //     <span>Last sync 14:31:02 PT</span>
          //     <span className="h-1 w-1 rounded-full bg-border" />
          //     <span>Scope <span className="font-mono text-foreground">workspace://main</span></span>
          //   </>
          // }
          // actions={
          //   <>
          //     <button className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-semibold shadow-[var(--shadow-soft)] hover:bg-muted">
          //       <FileSpreadsheet className="h-4 w-4" /> Import sheet
          //     </button>
          //     <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-foreground px-4 text-sm font-semibold text-background shadow-[var(--shadow-elevated)] transition-transform hover:-translate-y-0.5">
          //       <Sparkles className="h-4 w-4" /> Run enrichment
          //     </button>
          //   </>
          // }
        /> */}

        {/* KPI strip */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Total Leads" value="1,284" delta="+12.4%" hint="vs. previous 30 days" accent="primary" icon={<Users className="h-4 w-4" />} trend={[12, 18, 14, 22, 28, 24, 32, 36, 40]} />
          <MetricCard label="Pending Enrichment" value="412" hint="Active queue" accent="warning" icon={<Clock className="h-4 w-4" />} trend={[40, 44, 38, 42, 50, 46, 41, 38, 36]} />
          <MetricCard label="Passed (Ready)" value="638" delta="+8.1%" hint="Clean, deliverable data" accent="success" icon={<CheckCircle2 className="h-4 w-4" />} trend={[20, 24, 28, 32, 30, 36, 40, 44, 48]} />
          <MetricCard label="DQ / AISDR Reject" value="234" delta="-3.2%" hint="Flagged by validators" accent="danger" icon={<AlertTriangle className="h-4 w-4" />} trend={[38, 36, 34, 32, 30, 28, 26, 24, 22]} />
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Upload Hub */}
          <Card className="lg:col-span-1">
            <SectionHeader
              eyebrow="Bulk intake"
              title="Upload Hub"
              subtitle="Drop a sheet to enrich in bulk"
              action={
                <button className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-[color:var(--accent-foreground)] hover:bg-primary hover:text-primary-foreground">
                  <Upload className="h-4 w-4" />
                </button>
              }
            />
            <div className="p-5">
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-surface-panel p-8 text-center">
                <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "var(--gradient-mesh)" }} />
                <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-white shadow-[var(--shadow-elevated)]">
                  <Upload className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <div className="relative mt-4 font-display text-base font-semibold tracking-tight">Drop .xlsx or .csv sheet</div>
                <div className="relative mt-1 text-xs text-muted-foreground">Max file size: 50 MB · 25k rows</div>
                <button className="relative mt-5 rounded-xl bg-foreground px-5 py-2 text-xs font-semibold text-background shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5">
                  Browse files
                </button>
              </div>
              <div className="mt-5">
                <div className="label-caps mb-2">Expected Columns</div>
                <div className="flex flex-wrap gap-1.5">
                  {["company_name", "domain", "first_name", "title", "linkedin_url"].map((c) => (
                    <span key={c} className="rounded-md border bg-muted px-2 py-1 font-mono text-[11px] text-foreground">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="editorial-rule my-5" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Recent: <span className="font-mono text-foreground">q4_enterprise.xlsx</span></span>
                <button className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                  History <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </Card>

          {/* Leads table */}
          <Card className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3 border-b px-5 py-3">
              <div className="relative flex-1 min-w-[200px]">
                <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  placeholder="Filter by ID, Company or Agent"
                  className="h-9 w-full rounded-lg border bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-muted">
                All Agents <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-muted">
                Global Region <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-muted">
                Last 30 Days <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex items-center justify-between border-b bg-surface-panel px-5 py-2.5">
              <div className="text-xs">
                <span className="label-caps">Selection actions:</span>{" "}
                <span className="tabular font-bold text-foreground">24 selected</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-semibold text-background hover:opacity-90">
                  <Zap className="h-3.5 w-3.5" /> Bulk Enrich
                </button>
                <button className="inline-flex h-8 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-semibold hover:bg-muted">
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left">
                    {["Lead ID", "Company", "Region", "Status", "KDM Confidence", ""].map((h) => (
                      <th key={h} className="label-caps px-5 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {LEADS.map((l) => (
                    <tr key={l.id} className="border-t transition-colors hover:bg-surface-raised/60">
                      <td className="px-5 py-3.5 font-mono text-xs tabular text-muted-foreground">{l.id}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="grid h-9 w-9 place-items-center rounded-xl bg-foreground text-[12px] font-bold text-background shadow-[var(--shadow-soft)]">
                            {l.initial}
                          </div>
                          <div className="leading-tight">
                            <div className="font-semibold">{l.company}</div>
                            <div className="font-mono text-[11px] text-muted-foreground">{l.domain}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm">{l.region}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <StatusPill tone={l.tone}>{l.status}</StatusPill>
                          {l.sub && <span className="text-[10px] font-semibold text-[color:var(--danger)]">{l.sub}</span>}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <ProgressBar value={l.confidence} tone={l.tone === "danger" ? "danger" : l.tone === "warning" ? "warning" : "success"} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t px-5 py-3 text-xs text-muted-foreground">
              <span>Showing 1 to 24 of <span className="tabular font-semibold text-foreground">1,284</span> leads</span>
              <div className="flex items-center gap-1">
                <button className="grid h-7 w-7 place-items-center rounded-md border hover:bg-muted"><ChevronLeft className="h-3.5 w-3.5" /></button>
                <button className="h-7 w-7 rounded-md bg-foreground text-xs font-semibold text-background">1</button>
                <button className="h-7 w-7 rounded-md text-xs hover:bg-muted">2</button>
                <button className="h-7 w-7 rounded-md text-xs hover:bg-muted">3</button>
                <span className="px-1">…</span>
                <button className="h-7 w-7 rounded-md text-xs hover:bg-muted">54</button>
                <button className="grid h-7 w-7 place-items-center rounded-md border hover:bg-muted"><ChevronRight className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </Card>
        </div>

        {/* Activity feed + engine */}
        {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <SectionHeader
              eyebrow="Real-time"
              title="Pipeline activity"
              subtitle="Streaming events from validators, enrichment providers and AISDR agents."
              action={
                <button className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                  Open log <ArrowUpRight className="h-3 w-3" />
                </button>
              }
            />
            <ol className="relative px-5 py-4">
              <span className="absolute left-[34px] top-6 bottom-6 w-px bg-border" />
              {FEED.map((f, i) => {
                const dot =
                  f.tone === "success" ? "bg-[color:var(--success)]"
                  : f.tone === "warning" ? "bg-[color:var(--warning)]"
                  : f.tone === "danger" ? "bg-[color:var(--danger)]"
                  : "bg-[color:var(--info)]";
                return (
                  <li key={i} className="relative flex gap-4 py-3">
                    <span className={`relative z-10 mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-card ring-2 ring-border`}>
                      <span className={`h-2 w-2 rounded-full ${dot}`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <div className="text-sm font-semibold text-foreground">{f.title}</div>
                        <div className="text-[11px] text-muted-foreground">{f.time}</div>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Card>

          <Card>
            <SectionHeader eyebrow="Health" title="System status" subtitle="Provider latency & quotas" />
            <div className="space-y-4 p-5">
              {[
                { name: "SMTP Validator", val: "99.98%", tone: "success" as const, sub: "p50 24 ms" },
                { name: "LinkedIn Sales Nav", val: "97.2%", tone: "success" as const, sub: "p50 412 ms" },
                { name: "Crunchbase API", val: "92.4%", tone: "warning" as const, sub: "rate-limit close" },
                { name: "AISDR Agent v2", val: "100%", tone: "success" as const, sub: "12 active" },
              ].map((s) => (
                <div key={s.name} className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold">{s.name}</div>
                    <div className="text-[11px] text-muted-foreground">{s.sub}</div>
                  </div>
                  <StatusPill tone={s.tone}>{s.val}</StatusPill>
                </div>
              ))}
              <div className="editorial-rule" />
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Wifi className="h-3.5 w-3.5" /> Engine <span className="tabular font-semibold text-foreground">v2.4.1</span>
                </div>
                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[color:var(--success)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--success)]" /> All clear
                </span>
              </div>
            </div>
          </Card>
        </div> */}
      </div>
    </AppShell>
  );
}
