import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  label,
  value,
  description,
  icon: Icon,
  trend,
}) {
  return (
    <div className="rounded-card border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon size={20} strokeWidth={1.8} />
            </div>
          )}

          <span className="text-sm font-medium text-secondary">
            {label}
          </span>
        </div>

        {trend && (
          <span className="flex items-center gap-1 text-xs font-medium text-accent">
            <ArrowUpRight size={14} />
            {trend}
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="text-3xl font-semibold tracking-tight text-primary">
          {value}
        </p>

        {description && (
          <p className="mt-1 text-sm text-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}