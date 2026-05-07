import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, PageHeader, ProgressBar, StatusPill } from "@/components/ui-bits";
import {
  ChevronLeft,
  Plus,
  Settings2,
  X,
  Check,
  Bot,
  RotateCcw,
  Ban,
  FileDown,
} from "lucide-react";

export const Route = createFileRoute("/lead-search")({
  component: LeadSearchPage,
});

const ROWS = [
  {
    sel: true,
    status: "PASSED",
    tone: "success",
    name: "Sarah Jenkins",
    email: "s.jenkins@databricks.com",
    company: "Databricks",
    title: "VP Demand Gen",
    checks: [],
    conf: 98,
  },
  {
    sel: false,
    status: "DQ",
    tone: "danger",
    name: "Michael Ross",
    email: "mross@gmail.com",
    company: "Pearson VUE",
    title: "IT Director",
    checks: ["domain: aggregator", "title: mismatch"],
    conf: 32,
  },
  {
    sel: true,
    status: "AISDR",
    tone: "warning",
    name: "Leila Ahmed",
    email: "l.ahmed@snowflake.com",
    company: "Snowflake",
    title: "Principal Architect",
    checks: [],
    conf: 91,
  },
  {
    sel: true,
    status: "PASSED",
    tone: "success",
    name: "David Goggins",
    email: "dg@strava.com",
    company: "Strava",
    title: "Operations Head",
    checks: [],
    conf: 89,
  },
  {
    sel: false,
    status: "DQ",
    tone: "danger",
    name: "Elena Belova",
    email: "eb@freelancer.net",
    company: "Widow Labs",
    title: "Contractor",
    checks: ["domain: freelancer"],
    conf: 15,
  },
];

const SUMMARY = [
  { label: "Total in batch", value: "47", tone: "info", badge: "BATCH" },
  { label: "Passed", value: "31", tone: "success", badge: "READY" },
  { label: "AISDR Pipeline", value: "9", tone: "warning", badge: "REVIEW" },
  { label: "Disqualified", value: "7", tone: "danger", badge: "FLAGGED" },
];

function LeadSearchPage() {
  const tabs = ["All", "Passed", "DQ", "AISDR"];
  const filters = ["Region: North America", "Industry: SaaS", "Confidence > 85%"];
  const selectedCount = ROWS.filter((r) => r.sel).length;

  return (
    <AppShell
      topbar={
        <div className="flex items-center gap-2 text-sm">
          <button className="grid h-8 w-8 place-items-center rounded-lg hover:bg-muted">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-muted-foreground">Enrichment Tasks</span>
          <span className="text-muted-foreground">/</span>
          <span className="font-semibold">Q4 Enterprise SaaS Expansion</span>
        </div>
      }
    >
      <div className="mx-auto max-w-[1400px] space-y-6 p-6 pb-32 lg:p-8">
        <PageHeader
          eyebrow="Batch ENR_4492-BX · enriched 14:32 PT"
          title="Q4 Enterprise SaaS Expansion"
          // description="A 47-lead batch sourced from LinkedIn Sales Nav, validated against the 7-point clinical pipeline."
          // meta={
          //   <>
          //     <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> 47 leads</span>
          //     <span className="h-1 w-1 rounded-full bg-border" />
          //     <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> Oct 24, 2023</span>
          //     <span className="h-1 w-1 rounded-full bg-border" />
          //     <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Alex Chen</span>
          //   </>
          // }
          // actions={
          //   <>
          //     <button className="grid h-10 w-10 place-items-center rounded-xl border bg-card hover:bg-muted">
          //       <RefreshCw className="h-4 w-4" />
          //     </button>
          //     <button className="grid h-10 w-10 place-items-center rounded-xl border bg-card hover:bg-muted">
          //       <MoreVertical className="h-4 w-4" />
          //     </button>
          //     <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-foreground px-4 text-sm font-semibold text-background shadow-[var(--shadow-elevated)] transition-transform hover:-translate-y-0.5">
          //       <Download className="h-4 w-4" /> Export Dataset
          //     </button>
          //   </>
          // }
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {SUMMARY.map((s) => (
            <Card key={s.label} className="px-5 py-4">
              <div className="flex items-center justify-between">
                <div className="label-caps">{s.label}</div>
                <StatusPill tone={s.tone}>{s.badge}</StatusPill>
              </div>
              <div className="mt-2 font-display tabular text-3xl font-bold tracking-tight">
                {s.value}
              </div>
            </Card>
          ))}
        </div>

        {/* Filters bar */}
        <Card>
          <div className="flex flex-wrap items-center gap-3 border-b p-3">
            <div className="inline-flex rounded-xl border bg-muted/60 p-1">
              {tabs.map((t, i) => (
                <button
                  key={t}
                  className={
                    i === 0
                      ? "inline-flex items-center gap-1 rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background shadow-[var(--shadow-soft)]"
                      : "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  }
                >
                  {i === 3 && <Bot className="h-3.5 w-3.5" />}
                  {t}
                </button>
              ))}
            </div>
            {filters.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-xs font-medium"
              >
                {f}
                <button className="text-muted-foreground hover:text-foreground">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-info-soft px-3 py-1 text-xs font-semibold text-[color:var(--info)] ring-1 ring-info/20">
              <Check className="h-3 w-3" /> Has Email
            </span>
            <button className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-primary hover:bg-accent">
              <Plus className="h-3.5 w-3.5" /> More
            </button>
            <button className="ml-auto inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-1.5 text-xs font-semibold hover:bg-muted">
              <Settings2 className="h-3.5 w-3.5" /> Columns
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-panel/60 text-left">
                  <th className="w-10 px-4 py-2.5">
                    <input type="checkbox" className="h-4 w-4 rounded border-border" />
                  </th>
                  {["Status", "KDM Name", "Company", "Title", "Failed Checks", "Confidence"].map(
                    (h) => (
                      <th key={h} className="label-caps px-4 py-2.5">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr key={i} className="border-t transition-colors hover:bg-surface-raised/60">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        defaultChecked={r.sel}
                        className="h-4 w-4 rounded border-border accent-[color:var(--primary)]"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill
                        tone={r.tone}
                        icon={
                          r.status === "AISDR" ? (
                            <Bot className="h-3 w-3" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          )
                        }
                      >
                        {r.status}
                      </StatusPill>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{r.name}</div>
                      <div className="text-xs text-primary">{r.email}</div>
                    </td>
                    <td className="px-4 py-3">{r.company}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.title}</td>
                    <td className="px-4 py-3">
                      {r.checks.length === 0 ? (
                        <span className="text-xs italic text-muted-foreground">
                          No issues detected
                        </span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {r.checks.map((c) => (
                            <span
                              key={c}
                              className="rounded-md bg-danger-soft px-2 py-0.5 font-mono text-[10px] font-medium text-[color:var(--danger)] ring-1 ring-inset ring-danger/20"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <ProgressBar
                        value={r.conf}
                        tone={
                          r.tone === "danger"
                            ? "danger"
                            : r.tone === "warning"
                              ? "warning"
                              : "success"
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Floating selection bar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border bg-card p-2 pl-4 shadow-[var(--shadow-elevated)]">
          <div className="flex items-center gap-2 pr-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-xs font-bold text-background tabular">
              {selectedCount}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Leads
              <br />
              Selected
            </div>
          </div>
          <div className="h-8 w-px bg-border" />
          <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-semibold hover:bg-muted">
            <RotateCcw className="h-3.5 w-3.5" /> Re-run Enrichment
          </button>
          <button className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-danger-soft px-3 text-xs font-semibold text-[color:var(--danger)] ring-1 ring-inset ring-danger/20 hover:bg-danger hover:text-danger-foreground">
            <Ban className="h-3.5 w-3.5" /> Mark DQ
          </button>
          <button className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-semibold text-background hover:opacity-90">
            <FileDown className="h-3.5 w-3.5" /> Bulk Export
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </AppShell>
  );
}
