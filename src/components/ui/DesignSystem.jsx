import React from 'react';

export function Card({ children, className = '', padding = 'p-5', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_3px_0_rgba(15,23,42,0.04)] ${padding} ${
        onClick ? 'cursor-pointer hover:border-indigo-300 transition-colors' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1 max-w-3xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}

const BADGE_VARIANTS = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  violet: 'bg-violet-50 text-violet-700 border-violet-200',
};

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-md border ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function ProficiencyBadge({ level }) {
  const map = {
    Expert: 'indigo',
    Advanced: 'blue',
    Intermediate: 'emerald',
    Beginner: 'neutral',
  };
  return <Badge variant={map[level] || 'neutral'}>{level}</Badge>;
}

export function EvidenceBadge({ type, verified }) {
  if (type === 'Inferred (Requires confirmation)') {
    return <Badge variant="violet">Inferred • Needs Confirmation</Badge>;
  }
  if (type === 'Employee self-report' || !verified) {
    return <Badge variant="amber">Self-Reported (Lower Weight)</Badge>;
  }
  if (type === 'Manager review') {
    return <Badge variant="blue">Manager-Reviewed • Verified</Badge>;
  }
  return <Badge variant="emerald">{type} • Verified</Badge>;
}

export function StatCard({ label, value, subtext, icon: Icon, trend, accent = 'indigo' }) {
  const iconColors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
  };

  return (
    <Card className="flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">{value}</p>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-lg ${iconColors[accent] || iconColors.indigo}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {(subtext || trend) && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500">{subtext}</span>
          {trend && <span className="font-medium text-indigo-600">{trend}</span>}
        </div>
      )}
    </Card>
  );
}

export function ProgressBar({ value = 0, max = 100, color = 'bg-indigo-600', height = 'h-2' }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${height}`}>
      <div
        className={`${color} ${height} rounded-full transition-all duration-300`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-12 px-6 bg-white rounded-xl border border-dashed border-slate-300">
      {Icon && (
        <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
