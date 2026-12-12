import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { AlertTriangle, BookOpen, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { DEPARTMENTS } from '../data/skillTaxonomy';
import {
  Badge,
  CHART_COLORS,
  Card,
  PageHeader,
  ProficiencyBadge,
} from '../components/ui/DesignSystem';

export default function GapAnalysisPage() {
  const { employees, skillGaps } = useHCX();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const urlSkill = searchParams.get('skill');
  const [selectedSkill, setSelectedSkill] = useState(urlSkill || skillGaps[0]?.skill || '');
  const [severityFilter, setSeverityFilter] = useState('All');

  useEffect(() => {
    if (urlSkill) setSelectedSkill(urlSkill);
  }, [urlSkill]);

  const filteredGaps = useMemo(() => {
    if (severityFilter === 'All') return skillGaps;
    return skillGaps.filter((g) => g.severity === severityFilter);
  }, [skillGaps, severityFilter]);

  const activeGap =
    skillGaps.find((g) => g.skill === selectedSkill) || filteredGaps[0] || skillGaps[0];

  const chartData = useMemo(
    () =>
      skillGaps.slice(0, 10).map((g) => ({
        skill: g.skill.length > 16 ? `${g.skill.slice(0, 14)}…` : g.skill,
        fullSkill: g.skill,
        demand: g.demandCount,
        availableQualified: g.availableQualifiedCount,
        totalWithSkill: g.totalWithSkill,
      })),
    [skillGaps]
  );

  const deptGaps = useMemo(() => {
    return DEPARTMENTS.map((dept) => {
      const staff = employees.filter((e) => e.department === dept);
      const selfReportOnly = staff.filter((e) => e.skills.some((s) => !s.verified)).length;
      const constrained = staff.filter((e) => e.availabilityPct < 50).length;
      return {
        dept: dept.replace('Customer Support', 'Support').replace('Data Analytics', 'Analytics'),
        fullDept: dept,
        headcount: staff.length,
        constrained,
        selfReportOnly,
      };
    });
  }, [employees]);

  const sevVariant = (sev) =>
    sev === 'Critical' ? 'rose' : sev === 'High' ? 'amber' : sev === 'Moderate' ? 'indigo' : 'emerald';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="supply vs. demand balance"
        title="Workforce Skill Gap Analysis"
        subtitle="Compare project demand against available qualified internal supply, inspect department gaps, and drill into adjacent-skill upskilling pools."
      />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-semibold text-[#292524]">Demand vs. Available Qualified Supply</h2>
          <p className="text-xs text-[#78716C] mb-4">
            Compares active &amp; planned role demand against employees meeting required proficiency AND &gt;=50% availability.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                <XAxis
                  dataKey="skill"
                  tick={{ fontSize: 10, fill: CHART_COLORS.label }}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={50}
                />
                <YAxis tick={{ fontSize: 11, fill: CHART_COLORS.axis }} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: '#F6F4EF' }}
                  contentStyle={{
                    backgroundColor: CHART_COLORS.tooltipBg,
                    border: `1px solid ${CHART_COLORS.tooltipBorder}`,
                    borderRadius: '16px',
                    fontSize: '12px',
                    color: CHART_COLORS.tooltipText,
                    boxShadow: '0 8px 24px -6px rgba(41,37,36,0.08)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: CHART_COLORS.label }} />
                <Bar dataKey="demand" name="Project Role Demand" fill={CHART_COLORS.coral} radius={[8, 8, 0, 0]} />
                <Bar dataKey="availableQualified" name="Available Qualified" fill={CHART_COLORS.sageDeep} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-[#292524]">Department Capacity &amp; Verification Gaps</h2>
          <p className="text-xs text-[#78716C] mb-4">
            Highlights capacity bottlenecks (&lt;50% availability) and unverified self-reported skill records by department.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptGaps}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                <XAxis dataKey="dept" tick={{ fontSize: 11, fill: CHART_COLORS.label }} />
                <YAxis tick={{ fontSize: 11, fill: CHART_COLORS.axis }} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: '#F6F4EF' }}
                  contentStyle={{
                    backgroundColor: CHART_COLORS.tooltipBg,
                    border: `1px solid ${CHART_COLORS.tooltipBorder}`,
                    borderRadius: '16px',
                    fontSize: '12px',
                    color: CHART_COLORS.tooltipText,
                    boxShadow: '0 8px 24px -6px rgba(41,37,36,0.08)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: CHART_COLORS.label }} />
                <Bar dataKey="constrained" name="Constrained (<50% Avail)" fill={CHART_COLORS.sand} radius={[8, 8, 0, 0]} />
                <Bar dataKey="selfReportOnly" name="Has Unverified Self-Report" fill={CHART_COLORS.lavenderDeep} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Interactive Table + Drilldown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#292524]">Required Skills Gap Matrix</h2>
              <p className="text-xs text-[#78716C]">
                Click any skill row to inspect qualified staff, adjacent talent, and training options.
              </p>
            </div>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="px-3.5 py-1.5 text-xs bg-[#FDFCF8] text-[#292524] border border-[#EAE7E1] rounded-full"
            >
              <option value="All">All Severities ({skillGaps.length})</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
              <option value="Low">Covered</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EAE7E1] text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  <th className="py-3 pr-3">Canonical Skill</th>
                  <th className="py-3 px-2">Min Level</th>
                  <th className="py-3 px-2">Demand</th>
                  <th className="py-3 px-2">With Skill</th>
                  <th className="py-3 px-2">Avail. Qualified</th>
                  <th className="py-3 pl-2">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7E1] text-xs">
                {filteredGaps.map((g) => {
                  const isSelected = activeGap?.skill === g.skill;
                  return (
                    <tr
                      key={g.skill}
                      onClick={() => setSelectedSkill(g.skill)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#E8EFE8]/65' : 'hover:bg-[#FDFCF8]'
                      }`}
                    >
                      <td className="py-3.5 pr-3 font-semibold text-[#292524]">{g.skill}</td>
                      <td className="py-3.5 px-2">
                        <ProficiencyBadge level={g.highestRequiredProficiency} />
                      </td>
                      <td className="py-3.5 px-2 tabular-nums text-[#78716C]">{g.demandCount} roles</td>
                      <td className="py-3.5 px-2 tabular-nums text-[#78716C]">{g.totalWithSkill}</td>
                      <td className="py-3.5 px-2 tabular-nums font-semibold">
                        <span className={g.availableQualifiedCount === 0 ? 'text-[#963A35]' : 'text-[#2D5A39]'}>
                          {g.availableQualifiedCount}
                        </span>
                      </td>
                      <td className="py-3.5 pl-2">
                        <Badge variant={sevVariant(g.severity)}>
                          {g.severity} • {g.status}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Drilldown Panel */}
        {activeGap && (
          <Card className="space-y-4 bg-linear-to-b from-[#EFEDF4]/45 to-white">
            <div className="flex items-start justify-between gap-2 border-b border-[#EAE7E1] pb-3">
              <div>
                <Badge variant={sevVariant(activeGap.severity)}>{activeGap.severity} Gap</Badge>
                <h3 className="text-base font-semibold text-[#292524] mt-1.5">{activeGap.skill}</h3>
                <p className="text-xs text-[#78716C]">
                  Required at {activeGap.highestRequiredProficiency}+ across {activeGap.projects.join(', ')}
                </p>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#292524] flex items-center gap-1.5 mb-2">
                <Users className="w-3.5 h-3.5 text-[#2D5A39]" />
                Employees Holding {activeGap.skill} ({activeGap.employeesWithSkill.length})
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {activeGap.employeesWithSkill.length === 0 ? (
                  <p className="text-xs text-[#78716C] italic">No employees currently hold this skill.</p>
                ) : (
                  activeGap.employeesWithSkill.map((e) => {
                    const sk = e.skills.find((s) => s.name === activeGap.skill);
                    return (
                      <button
                        key={e.id}
                        onClick={() => navigate(`/employees/${e.id}`)}
                        className="w-full text-left p-2.5 rounded-2xl bg-white hover:bg-[#E8EFE8]/55 border border-[#EAE7E1] text-xs flex items-center justify-between transition-colors"
                      >
                        <div>
                          <span className="font-medium text-[#292524]">{e.name}</span>
                          <span className="text-[#78716C] ml-1.5">({sk?.proficiency})</span>
                        </div>
                        <span
                          className={`font-medium ${
                            e.availabilityPct >= 50 ? 'text-[#2D5A39]' : 'text-[#963A35]'
                          }`}
                        >
                          {e.availabilityPct}% avail
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#292524] flex items-center gap-1.5 mb-2">
                <ArrowUpRight className="w-3.5 h-3.5 text-[#5B4F82]" />
                Adjacent-Skill Candidates ({activeGap.adjacentEmployees.length})
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {activeGap.adjacentEmployees.slice(0, 5).map((e) => (
                  <button
                    key={e.id}
                    onClick={() => navigate(`/employees/${e.id}`)}
                    className="w-full text-left p-2.5 rounded-2xl bg-white hover:bg-[#EFEDF4]/65 border border-[#EAE7E1] text-xs flex items-center justify-between transition-colors"
                  >
                    <span className="font-medium text-[#292524]">
                      {e.name} <span className="text-[#78716C] font-normal">({e.title})</span>
                    </span>
                    <span className="text-[#4E4570] font-medium">{e.availabilityPct}% avail</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-[20px] bg-[#E8EFE8]/60 border border-[#D0DFD1] space-y-2">
              <div className="text-xs font-semibold text-[#292524] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#35523C]" />
                Suggested Training &amp; Sourcing Path
              </div>
              <div className="text-xs text-[#78716C]">
                Course: <strong className="text-[#292524]">{activeGap.learning.course}</strong> ({activeGap.learning.weeks} weeks)
              </div>
              <div className="pt-1 flex items-center gap-2 text-xs">
                {activeGap.externalHireLikely ? (
                  <span className="inline-flex items-center gap-1 text-[#963A35] font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    External Hiring Likely Required
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#2D5A39] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Internal Move or Upskilling Feasible
                  </span>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
