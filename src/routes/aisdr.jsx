import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card, PageHeader } from "@/components/ui-bits";
import {
  Building2,
  User,
  AlertTriangle,
  Bot,
  Sparkles,
  Activity,
  Pause,
  Settings2,
} from "lucide-react";

export const Route = createFileRoute("/aisdr")({
  component: AISDRPage,
});

const STAGES = [
  { label: "Passed", value: 15, color: "var(--success)", percent: 32 },
  { label: "DQ", value: 4, color: "var(--danger)", percent: 8 },
  { label: "AISDR Pipeline", value: 7, color: "var(--warning)", percent: 15 },
  { label: "In Progress", value: 12, color: "var(--info)", percent: 26 },
  { label: "Queued", value: 9, color: "oklch(0.78 0.02 240)", percent: 19 },
];

const ACTIVITY = [
  {
    icon: Building2,
    title: "Quantico Systems Inc.",
    sub: "enriching: linkedin_sales_nav, crunched_api",
    dots: ["s", "s", "s", "s", "i", "i", "i"],
  },
  {
    icon: User,
    title: "Sarah Jenkins @ CloudFlare",
    sub: "validating: corporate_email_smtp",
    dots: ["s", "s", "s", "s", "s", "s", "s"],
  },
  {
    icon: AlertTriangle,
    title: "Lead ID: #4492-12  [DQ]",
    sub: "reason: missing_decision_maker_level",
    dots: ["d", "d", "d", "i", "i", "i", "i"],
    danger: true,
  },
  {
    icon: Bot,
    title: "DeepMind Analytics",
    sub: "agent: AISDR_v2_intent_analysis",
    dots: ["s", "s", "s", "w", "w", "i", "i"],
  },
];

const dotColor = (k) =>
  k === "s"
    ? "bg-[color:var(--success)]"
    : k === "d"
      ? "bg-[color:var(--danger)]"
      : k === "w"
        ? "bg-[color:var(--warning)]"
        : "bg-muted";

function AISDRPage() {
  // Donut: 75% success
  const r = 60;
  const c = 2 * Math.PI * r;
  const success = 0.75;
  return (
    <AppShell
      topbar={
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Enrichment</span>
          <span className="text-muted-foreground">›</span>
          <span className="font-semibold">Bulk Job #8821</span>
        </div>
      }
    >
      <div className="mx-auto max-w-[1400px] space-y-6 p-6 lg:p-8">
        <PageHeader
          eyebrow="Job ENR_4492-BX · started 14:32:01 PT"
          title="Enriching 47 leads — pipeline streaming live."
          description="Watch each record traverse the 7-point validation pipeline in real time. Estimated wrap-up at 14:41 PT."
          meta={
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--success)]" />{" "}
                Running
              </span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span>
                ~4 m left · ETA <span className="tabular text-foreground">14:41:00</span>
              </span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span>
                Throughput <span className="tabular text-foreground">12.4 leads / min</span>
              </span>
            </>
          }
          actions={
            <>
              <button className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-semibold shadow-[var(--shadow-soft)] hover:bg-muted">
                <Pause className="h-4 w-4" /> Pause job
              </button>
              <button className="grid h-10 w-10 place-items-center rounded-xl border bg-card hover:bg-muted">
                <Settings2 className="h-4 w-4" />
              </button>
            </>
          }
        />

        {/* Progress bar */}
        <Card className="overflow-hidden p-5">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
            {STAGES.map((s) => (
              <div
                key={s.label}
                style={{ width: `${s.percent}%`, background: s.color }}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {STAGES.map((s) => (
              <div key={s.label} className="border-l-2 pl-3" style={{ borderColor: s.color }}>
                <div className="label-caps" style={{ color: s.color }}>
                  {s.label}
                </div>
                <div className="tabular mt-1 text-3xl font-bold tracking-tight">{s.value}</div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Live activity */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                <h2 className="text-base font-semibold tracking-tight">Live Activity</h2>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--success)]" />
                Streaming Records
              </div>
            </div>
            <div className="space-y-3 p-5">
              {ACTIVITY.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-4 rounded-xl border p-4 transition-colors hover:bg-surface-raised/60 ${a.danger ? "border-danger/20 bg-danger-soft/30" : "bg-card"}`}
                  >
                    <div
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${a.danger ? "bg-danger-soft text-[color:var(--danger)]" : "bg-info-soft text-[color:var(--info)]"}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold">{a.title}</div>
                      <div className="truncate font-mono text-[11px] text-muted-foreground">
                        {a.sub}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {a.dots.map((d, di) => (
                        <span key={di} className={`h-1.5 w-1.5 rounded-full ${dotColor(d)}`} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Insight */}
          <div className="space-y-4">
            <Card>
              <div className="border-b px-5 py-4">
                <h2 className="text-base font-semibold tracking-tight">Analysis & Insight</h2>
              </div>
              <div className="p-5">
                <div className="label-caps mb-3 text-center">Enrichment Quality</div>
                <div className="relative mx-auto h-44 w-44">
                  <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r={r}
                      stroke="var(--danger-soft)"
                      strokeWidth="14"
                      fill="none"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r={r}
                      stroke="var(--success)"
                      strokeWidth="14"
                      fill="none"
                      strokeDasharray={c}
                      strokeDashoffset={c * (1 - success)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="tabular text-3xl font-bold">75%</div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Success
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4 border-t pt-4 text-center">
                  <div>
                    <div className="text-xs text-muted-foreground">Pass Rate</div>
                    <div className="tabular mt-1 text-xl font-bold text-[color:var(--success)]">
                      78.2%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Avg / Lead</div>
                    <div className="tabular mt-1 text-xl font-bold text-primary">12.4 s</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <div className="label-caps mb-2">Top Failure Reason</div>
              <div className="flex items-start gap-3">
                <div className="h-12 w-1 shrink-0 rounded-full bg-[color:var(--danger)]" />
                <div>
                  <div className="text-sm font-semibold">Missing Decision Maker</div>
                  <div className="text-xs text-muted-foreground">
                    Occurring in 62% of DQ'd leads
                  </div>
                </div>
              </div>
            </Card>

            <Card className="overflow-hidden p-5">
              <div className="mb-2 flex items-center gap-2">
                <div className="grid h-6 w-6 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="text-sm font-semibold">Auto-Optimization</div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                AISDR is currently re-routing{" "}
                <span className="font-semibold text-foreground">4 leads</span> to secondary email
                validation providers to resolve bounce potential.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
