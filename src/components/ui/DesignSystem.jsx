import React from 'react';

export const CHART_COLORS = {
  grid: '#EAE7E1',
  axis: '#78716C',
  label: '#292524',
  tooltipBg: '#FFFFFF',
  tooltipBorder: '#EAE7E1',
  tooltipText: '#292524',
  sageDeep: '#6B8F71',
  sageSoft: '#B9CEBA',
  lavenderDeep: '#8E84B8',
  lavenderSoft: '#C9C2DF',
  coral: '#F29C96',
  coralSoft: '#FFB7B2',
  sand: '#D9AE6C',
};

export function Card({ children, className = '', padding = 'p-6', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-[24px] border border-[#EAE7E1] shadow-[0_4px_20px_-4px_rgba(41,37,36,0.05)] ${padding} ${
        onClick
          ? 'cursor-pointer hover:border-[#C9C2DF] hover:shadow-[0_10px_28px_-6px_rgba(41,37,36,0.08)] hover:-translate-y-0.5 transition-all duration-300 ease-out'
          : 'transition-all duration-300 ease-out'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, actions, kicker }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
      <div>
        {kicker && (
          <span className="font-hand text-xl text-[#78716C] block leading-none mb-1">
            {kicker}
          </span>
        )}
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#292524] leading-tight">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-[#78716C] mt-1.5 max-w-3xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}

const BADGE_VARIANTS = {
  neutral: 'bg-[#F6F4EF] text-[#57534E] border-[#EAE7E1]',
  indigo: 'bg-[#EFEDF4] text-[#4E4570] border-[#DCD7EA]',
  blue: 'bg-[#E8EFE8] text-[#35523C] border-[#D0DFD1]',
  emerald: 'bg-[#E8EFE8] text-[#2D5A39] border-[#C5DBC7]',
  amber: 'bg-[#FDF4E7] text-[#85581C] border-[#EFE0C5]',
  rose: 'bg-[#FDECEA] text-[#963A35] border-[#F6C8C4]',
  violet: 'bg-[#EFEDF4] text-[#5B4F82] border-[#D8D1EA]',
  coral: 'bg-[#FFF0EE] text-[#8F3E39] border-[#FFB7B2]',
};

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full border ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function ProficiencyBadge({ level }) {
  const map = {
    Expert: 'coral',
    Advanced: 'indigo',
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

export function StatCard({ label, value, subtext, icon: Icon, trend, accent = 'sage' }) {
  const surfaceStyles = {
    indigo: 'bg-linear-to-br from-[#EFEDF4] via-[#F7F6FA] to-[#FFFFFF]',
    lavender: 'bg-linear-to-br from-[#EFEDF4] via-[#F7F6FA] to-[#FFFFFF]',
    blue: 'bg-linear-to-br from-[#E8EFE8] via-[#F4F8F4] to-[#FFFFFF]',
    sage: 'bg-linear-to-br from-[#E8EFE8] via-[#F4F8F4] to-[#FFFFFF]',
    emerald: 'bg-linear-to-br from-[#E8EFE8] via-[#F4F8F4] to-[#FFFFFF]',
    amber: 'bg-linear-to-br from-[#FFF1EE] via-[#FDF7F5] to-[#FFFFFF]',
    coral: 'bg-linear-to-br from-[#FFF1EE] via-[#FDF7F5] to-[#FFFFFF]',
    rose: 'bg-linear-to-br from-[#FDF0EE] via-[#FCF6F5] to-[#FFFFFF]',
  };

  const iconColors = {
    indigo: 'bg-white/90 text-[#5B4F82] border border-[#DCD7EA]',
    lavender: 'bg-white/90 text-[#5B4F82] border border-[#DCD7EA]',
    blue: 'bg-white/90 text-[#35523C] border border-[#D0DFD1]',
    sage: 'bg-white/90 text-[#35523C] border border-[#D0DFD1]',
    emerald: 'bg-white/90 text-[#2D5A39] border border-[#C5DBC7]',
    amber: 'bg-white/90 text-[#96423D] border border-[#FFB7B2]',
    coral: 'bg-white/90 text-[#96423D] border border-[#FFB7B2]',
    rose: 'bg-white/90 text-[#963A35] border border-[#F6C8C4]',
  };

  return (
    <Card
      padding="p-5"
      className={`flex flex-col justify-between ${surfaceStyles[accent] || surfaceStyles.sage}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#78716C]">{label}</p>
          <p className="text-[28px] font-semibold text-[#292524] mt-1 tabular-nums tracking-tight leading-none">
            {value}
          </p>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-2xl shadow-2xs ${iconColors[accent] || iconColors.sage}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      {(subtext || trend) && (
        <div className="mt-4 pt-3 border-t border-[#EAE7E1]/80 flex items-center justify-between text-xs">
          <span className="text-[#78716C]">{subtext}</span>
          {trend && <span className="font-medium text-[#292524]">{trend}</span>}
        </div>
      )}
    </Card>
  );
}

export function ProgressBar({ value = 0, max = 100, color = 'bg-[#6B8F71]', height = 'h-2' }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className={`w-full bg-[#F3F0EA] border border-[#EAE7E1] rounded-full overflow-hidden ${height}`}>
      <div
        className={`${color} ${height} rounded-full transition-all duration-300 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-12 px-6 bg-white rounded-[24px] border border-dashed border-[#EAE7E1]">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#E8EFE8] text-[#35523C] flex items-center justify-center mx-auto mb-3">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-[#292524]">{title}</h3>
      <p className="text-xs text-[#78716C] mt-1 max-w-md mx-auto">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
