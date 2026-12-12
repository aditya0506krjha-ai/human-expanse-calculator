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
import { Badge, Card, PageHeader, ProficiencyBadge } from '../components/ui/DesignSystem';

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

  // Department-wise verified supply vs constrained headcount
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
    sev === 'Critical' ? 'rose' : sev === 'High' ? 'amber' : sev === 'Moderate' ? 'blue' : 'emerald';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workforce Skill Gap Analysis"
        subtitle="Compare project demand against available qualified internal supply, inspect department gaps, and drill into adjacent-skill upskilling pools."
      />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Demand vs. Available Qualified Supply</h2>
          <p className="text-xs text-slate-500 mb-4">
            Compares active & planned role demand against employees meeting required proficiency AND &gt;=50% availability.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="skill" tick={{ fontSize: 10, fill: '#334155' }} interval={0} angle={-18} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="demand" name="Project Role Demand" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="availableQualified" name="Available Qualified" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Department Capacity & Verification Gaps</h2>
          <p className="text-xs text-slate-500 mb-4">
            Highlights capacity bottlenecks (&lt;50% availability) and unverified self-reported skill records by department.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptGaps}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="dept" tick={{ fontSize: 11, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="constrained" name="Constrained (<50% Avail)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="selfReportOnly" name="Has Unverified Self-Report" fill="#6366f1" radius={[4, 4, 0, 0]} />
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
              <h2 className="text-sm font-semibold text-slate-900">Required Skills Gap Matrix</h2>
              <p className="text-xs text-slate-500">Click any skill row to inspect qualified staff, adjacent talent, and training options.</p>
            </div>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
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
                <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-3">Canonical Skill</th>
                  <th className="py-2.5 px-2">Min Level</th>
                  <th className="py-2.5 px-2">Demand</th>
                  <th className="py-2.5 px-2">With Skill</th>
                  <th className="py-2.5 px-2">Avail. Qualified</th>
                  <th className="py-2.5 pl-2">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredGaps.map((g) => {
                  const isSelected = activeGap?.skill === g.skill;
                  return (
                    <tr
                      key={g.skill}
                      onClick={() => setSelectedSkill(g.skill)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 pr-3 font-semibold text-slate-900">{g.skill}</td>
                      <td className="py-3 px-2">
                        <ProficiencyBadge level={g.highestRequiredProficiency} />
                      </td>
                      <td className="py-3 px-2 tabular-nums">{g.demandCount} roles</td>
                      <td className="py-3 px-2 tabular-nums">{g.totalWithSkill}</td>
                      <td className="py-3 px-2 tabular-nums font-semibold">
                        <span className={g.availableQualifiedCount === 0 ? 'text-rose-600' : 'text-emerald-700'}>
                          {g.availableQualifiedCount}
                        </span>
                      </td>
                      <td className="py-3 pl-2">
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
          <Card className="space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <Badge variant={sevVariant(activeGap.severity)}>{activeGap.severity} Gap</Badge>
                <h3 className="text-base font-semibold text-slate-900 mt-1.5">{activeGap.skill}</h3>
                <p className="text-xs text-slate-500">
                  Required at {activeGap.highestRequiredProficiency}+ across {activeGap.projects.join(', ')}
                </p>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5 mb-2">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                Employees Holding {activeGap.skill} ({activeGap.employeesWithSkill.length})
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {activeGap.employeesWithSkill.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No employees currently hold this skill.</p>
                ) : (
                  activeGap.employeesWithSkill.map((e) => {
                    const sk = e.skills.find((s) => s.name === activeGap.skill);
                    return (
                      <button
                        key={e.id}
                        onClick={() => navigate(`/employees/${e.id}`)}
                        className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-indigo-50 border border-slate-200/80 text-xs flex items-center justify-between"
                      >
                        <div>
                          <span className="font-medium text-slate-900">{e.name}</span>
                          <span className="text-slate-500 ml-1.5">({sk?.proficiency})</span>
                        </div>
                        <span
                          className={`font-medium ${
                            e.availabilityPct >= 50 ? 'text-emerald-700' : 'text-rose-600'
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
              <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5 mb-2">
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
                Adjacent-Skill Candidates ({activeGap.adjacentEmployees.length})
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {activeGap.adjacentEmployees.slice(0, 5).map((e) => (
                  <button
                    key={e.id}
                    onClick={() => navigate(`/employees/${e.id}`)}
                    className="w-full text-left p-2 rounded-lg bg-blue-50/40 hover:bg-blue-50 border border-blue-100 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-slate-900">
                      {e.name} <span className="text-slate-500 font-normal">({e.title})</span>
                    </span>
                    <span className="text-blue-700 font-medium">{e.availabilityPct}% avail</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                Suggested Training & Sourcing Path
              </div>
              <div className="text-xs text-slate-700">
                Course: <strong>{activeGap.learning.course}</strong> ({activeGap.learning.weeks} weeks)
              </div>
              <div className="pt-1 flex items-center gap-2 text-xs">
                {activeGap.externalHireLikely ? (
                  <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    External Hiring Likely Required
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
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
