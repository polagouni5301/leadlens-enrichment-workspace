import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function StatusPill({
  tone,
  children,
  icon,
  className,
}: {
  tone: "success" | "warning" | "danger" | "info" | "neutral";
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  const tones = {
    success: "bg-success-soft text-[color:var(--success)] ring-success/20",
    warning: "bg-warning-soft text-[color:var(--warning-foreground)] ring-warning/30",
    danger: "bg-danger-soft text-[color:var(--danger)] ring-danger/20",
    info: "bg-info-soft text-[color:var(--info)] ring-info/20",
    neutral: "bg-muted text-muted-foreground ring-border",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

function Sparkline({ data, tone = "primary" }: { data: number[]; tone?: "primary" | "success" | "warning" | "danger" }) {
  const w = 88;
  const h = 28;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${h - ((v - min) / range) * h}`).join(" ");
  const stroke = {
    primary: "var(--primary)",
    success: "var(--success)",
    warning: "var(--warning)",
    danger: "var(--danger)",
  }[tone];
  const id = `spark-${tone}-${data.join("-")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-7 w-22" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.25" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={`0,${h} ${points} ${w},${h}`} fill={`url(#${id})`} />
      <polyline points={points} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MetricCard({
  label,
  value,
  delta,
  hint,
  accent = "primary",
  icon,
  trend,
}: {
  label: string;
  value: string;
  delta?: string;
  hint?: string;
  accent?: "primary" | "success" | "warning" | "danger";
  icon?: ReactNode;
  trend?: number[];
}) {
  const accentMap = {
    primary: "from-info-soft to-transparent text-[color:var(--info)]",
    success: "from-success-soft to-transparent text-[color:var(--success)]",
    warning: "from-warning-soft to-transparent text-[color:var(--warning-foreground)]",
    danger: "from-danger-soft to-transparent text-[color:var(--danger)]",
  } as const;
  const barMap = {
    primary: "bg-primary",
    success: "bg-[color:var(--success)]",
    warning: "bg-[color:var(--warning)]",
    danger: "bg-[color:var(--danger)]",
  } as const;
  const deltaPositive = delta?.startsWith("+");
  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]">
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-px bg-gradient-to-r",
          accentMap[accent],
        )}
      />
      <div className="flex items-start justify-between">
        <div className="label-caps">{label}</div>
        {icon && (
          <div
            className={cn(
              "grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br",
              accentMap[accent],
            )}
          >
            {icon}
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <div className="font-display tabular text-[34px] font-bold leading-none tracking-tight">{value}</div>
        {delta && (
          <div className={cn(
            "tabular text-xs font-bold",
            deltaPositive ? "text-[color:var(--success)]" : "text-[color:var(--danger)]"
          )}>
            {delta}
          </div>
        )}
      </div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
      <div className="mt-4 flex items-end justify-between">
        <div className={cn("h-1 w-12 rounded-full opacity-70", barMap[accent])} />
        {trend && <Sparkline data={trend} tone={accent} />}
      </div>
    </div>
  );
}

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-card shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b px-5 py-4">
      <div>
        {eyebrow && <div className="label-caps mb-1">{eyebrow}</div>}
        <h3 className="font-display text-base font-semibold tracking-tight">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({
  value,
  tone = "success",
}: {
  value: number;
  tone?: "success" | "warning" | "danger" | "primary";
}) {
  const map = {
    success: "bg-[color:var(--success)]",
    warning: "bg-[color:var(--warning)]",
    danger: "bg-[color:var(--danger)]",
    primary: "bg-primary",
  } as const;
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-1.5 w-24 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", map[tone])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      <span className="tabular text-xs font-bold text-foreground">{value}%</span>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 pb-2">
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border bg-card px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground shadow-[var(--shadow-soft)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent-amber)]" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-[34px] font-bold leading-[1.05] tracking-tight text-balance">{title}</h1>
        {description && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground text-balance">{description}</p>
        )}
        {meta && <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">{meta}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
