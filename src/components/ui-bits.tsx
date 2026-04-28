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
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function MetricCard({
  label,
  value,
  delta,
  hint,
  accent = "primary",
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  hint?: string;
  accent?: "primary" | "success" | "warning" | "danger";
  icon?: ReactNode;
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
  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] transition-all hover:shadow-[var(--shadow-elevated)]">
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
        <div className="tabular text-3xl font-bold tracking-tight">{value}</div>
        {delta && (
          <div className="tabular text-xs font-semibold text-[color:var(--success)]">
            {delta}
          </div>
        )}
      </div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
      <div className={cn("mt-4 h-1 w-12 rounded-full opacity-60", barMap[accent])} />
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
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b px-5 py-4">
      <div>
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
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
      <span className="tabular text-xs font-semibold text-foreground">{value}%</span>
    </div>
  );
}