import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, MetricCard, ProgressBar, SectionHeader, StatusPill } from "@/components/ui-bits";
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
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const LEADS = [
  { id: "LD-2026-0412", initial: "N", company: "NexGen Robotics", domain: "nexgen-robotics.ai", region: "NA-West", status: "PENDING", confidence: 42, tone: "warning" as const },
  { id: "LD-2026-0388", initial: "S", company: "Stripe", domain: "stripe.com", region: "Global", status: "PASSED", confidence: 96, tone: "success" as const },
  { id: "LD-2026-0401", initial: "L", company: "Local Bakery Co", domain: "localbakery.io", region: "EMEA", status: "DQ", confidence: 18, tone: "danger" as const, sub: "(SIZE)" },
  { id: "LD-2026-0445", initial: "A", company: "Auth0 by Okta", domain: "auth0.com", region: "NA-East", status: "PASSED", confidence: 92, tone: "success" as const },
];

function Index() {
  return (
    <AppShell
      topbar={
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Global search leads, domains, KDMs…"
            className="h-9 w-full rounded-lg border bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      }
    >
      <div className="mx-auto max-w-[1400px] space-y-6 p-6">
        {/* KPI strip */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Total Leads" value="1,284" delta="+12.4%" hint="vs. previous 30 days" accent="primary" icon={<Users className="h-4 w-4" />} />
          <MetricCard label="Pending Enrichment" value="412" hint="Active queue" accent="warning" icon={<Clock className="h-4 w-4" />} />
          <MetricCard label="Passed (Ready)" value="638" hint="Clean data" accent="success" icon={<CheckCircle2 className="h-4 w-4" />} />
          <MetricCard label="DQ / AISDR Reject" value="234" hint="Flagged" accent="danger" icon={<AlertTriangle className="h-4 w-4" />} />
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Upload Hub */}
          <Card className="lg:col-span-1">
            <SectionHeader
              title="Upload Hub"
              subtitle="Drop a sheet to enrich in bulk"
              action={
                <button className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-[color:var(--accent-foreground)] hover:bg-primary hover:text-primary-foreground">
                  <Upload className="h-4 w-4" />
                </button>
              }
            />
            <div className="p-5">
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-surface-panel p-8 text-center">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-white shadow-[var(--shadow-soft)]">
                  <Upload className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <div className="mt-3 text-sm font-semibold">Drop .xlsx or .csv sheet</div>
                <div className="mt-1 text-xs text-muted-foreground">Max file size: 50 MB</div>
                <button className="mt-4 rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                  Browse files
                </button>
              </div>
              <div className="mt-5">
                <div className="label-caps mb-2">Expected Columns</div>
                <div className="flex flex-wrap gap-1.5">
                  {["company_name", "domain", "first_name", "title"].map((c) => (
                    <span key={c} className="rounded-md border bg-muted px-2 py-1 font-mono text-[11px] text-foreground">
                      {c}
                    </span>
                  ))}
                </div>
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
                <span className="font-semibold tabular text-foreground">24 selected</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground hover:opacity-90">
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
                          <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-[11px] font-bold text-[color:var(--accent-foreground)]">
                            {l.initial}
                          </div>
                          <div className="leading-tight">
                            <div className="font-semibold">{l.company}</div>
                            <div className="text-xs text-muted-foreground">{l.domain}</div>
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
                <button className="h-7 w-7 rounded-md bg-primary text-xs font-semibold text-primary-foreground">1</button>
                <button className="h-7 w-7 rounded-md text-xs hover:bg-muted">2</button>
                <button className="h-7 w-7 rounded-md text-xs hover:bg-muted">3</button>
                <span className="px-1">…</span>
                <button className="h-7 w-7 rounded-md text-xs hover:bg-muted">54</button>
                <button className="grid h-7 w-7 place-items-center rounded-md border hover:bg-muted"><ChevronRight className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </Card>
        </div>

        {/* Engine status footer */}
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
            <div className="flex items-center gap-6 text-xs">
              <div className="flex items-center gap-2 font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--success)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--success)]" />
                </span>
                Enrichment Engine Online
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Wifi className="h-3.5 w-3.5" /> API latency: <span className="tabular font-semibold text-foreground">24 ms</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              Version <span className="tabular font-semibold text-foreground">2.4.1-stable</span>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
