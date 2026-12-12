import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  FolderKanban,
  Target,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  PlayCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { useHCX } from '../context/HCXContext';
import { DEPARTMENTS } from '../data/skillTaxonomy';
import { rankCandidatesForRole } from '../engines/matchingEngine';
import { Badge, Card, PageHeader, ProgressBar, StatCard } from '../components/ui/DesignSystem';

export default function OverviewPage() {
  const {
    employees,
    projects,
    taxonomy,
    skillGaps,
    recommendations,
    successMetrics,
    scoringWeights,
    setDemoModalOpen,
  } = useHCX();
  const navigate = useNavigate();

  const metrics = useMemo(() => {
    const totalEmployees = employees.length;
    const allSkills = employees.flatMap((e) => e.skills);
    const verifiedSkills = allSkills.filter((s) => s.verified).length;
    const activeOrPlannedProjects = projects.length;
    const openGaps = skillGaps.filter((g) => g.status !== 'Covered').length;

    // Discover hidden talent across all project roles
    const hiddenMap = new Map();
    for (const proj of projects) {
      for (const role of proj.roles || []) {
        const ranked = rankCandidatesForRole(employees, role, scoringWeights, { taxonomy }).filter(
          (c) => c.passesHardConstraints && c.isHiddenTalent
        );
        for (const cand of ranked) {
          if (!hiddenMap.has(cand.employee.id)) {
            hiddenMap.set(cand.employee.id, {
              employee: cand.employee,
              roleTitle: role.title,
              projectName: proj.name,
              matchScore: cand.matchScore,
              reason: cand.hiddenReason,
            });
          }
        }
      }
    }

    return {
      totalEmployees,
      verifiedSkills,
      totalSkillEntries: allSkills.length,
      activeOrPlannedProjects,
      internalMatchRate: successMetrics.internalFillRate,
      hiddenTalentList: Array.from(hiddenMap.values()).sort((a, b) => b.matchScore - a.matchScore),
      openGaps,
    };
  }, [employees, projects, taxonomy, skillGaps, successMetrics, scoringWeights]);

  // Workforce skill distribution (top 8 skills by headcount)
  const skillDistribution = useMemo(() => {
    const counts = new Map();
    for (const emp of employees) {
      for (const s of emp.skills) {
        if (!counts.has(s.name)) counts.set(s.name, { name: s.name, verified: 0, selfReported: 0 });
        const row = counts.get(s.name);
        if (s.verified) row.verified += 1;
        else row.selfReported += 1;
      }
    }
    return Array.from(counts.values())
      .sort((a, b) => b.verified + b.selfReported - (a.verified + a.selfReported))
      .slice(0, 8);
  }, [employees]);

  // Department-wise skill coverage (avg verified skills per employee + available headcount)
  const deptCoverage = useMemo(() => {
    return DEPARTMENTS.map((dept) => {
      const members = employees.filter((e) => e.department === dept);
      const verified = members.reduce(
        (sum, e) => sum + e.skills.filter((s) => s.verified).length,
        0
      );
      const available = members.filter((e) => e.availabilityPct >= 50).length;
      return {
        department: dept.replace('Customer Support', 'Support').replace('Data Analytics', 'Analytics'),
        fullDepartment: dept,
        headcount: members.length,
        verifiedSkills: verified,
        availableCount: available,
      };
    });
  }, [employees]);

  const inDemandSkills = useMemo(
    () => [...skillGaps].sort((a, b) => b.demandCount - a.demandCount).slice(0, 6),
    [skillGaps]
  );

  const projectStaffing = useMemo(() => {
    return projects.map((p) => {
      const totalRoles = p.roles.length;
      const approved = p.roles.filter((r) => (r.approvedCandidateIds || []).length > 0).length;
      const fillable = p.roles.filter((r) =>
        rankCandidatesForRole(employees, r, scoringWeights, { taxonomy }).some((c) => c.passesHardConstraints)
      ).length;
      return {
        ...p,
        totalRoles,
        approved,
        fillable,
      };
    });
  }, [projects, employees, scoringWeights, taxonomy]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workforce Intelligence Overview"
        subtitle="Evidence-backed skills inventory, internal talent discovery, and staffing readiness across Nimbus Retail."
        actions={
          <>
            <button
              onClick={() => setDemoModalOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              <PlayCircle className="w-4 h-4" />
              Start 5-Min Demo Tour
            </button>
            <button
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs transition-colors"
            >
              New Project Intake
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        }
      />

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Employees"
          value={metrics.totalEmployees}
          subtext="Across 8 departments"
          icon={Users}
          accent="indigo"
        />
        <StatCard
          label="Verified Skills"
          value={metrics.verifiedSkills}
          subtext={`${metrics.totalSkillEntries} total skill records`}
          icon={ShieldCheck}
          accent="emerald"
        />
        <StatCard
          label="Active Projects"
          value={metrics.activeOrPlannedProjects}
          subtext="Active & planned initiatives"
          icon={FolderKanban}
          accent="blue"
        />
        <StatCard
          label="Internal Match Rate"
          value={`${metrics.internalMatchRate}%`}
          subtext={`${successMetrics.internallyFillableRoles}/${successMetrics.totalRoles} roles fillable`}
          icon={Target}
          accent="indigo"
        />
        <StatCard
          label="Hidden Talent"
          value={metrics.hiddenTalentList.length}
          subtext="Cross-title discoveries"
          icon={Sparkles}
          accent="amber"
        />
        <StatCard
          label="Open Skill Gaps"
          value={metrics.openGaps}
          subtext="Missing or partial supply"
          icon={AlertTriangle}
          accent="rose"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Workforce Skill Distribution</h2>
              <p className="text-xs text-slate-500">Top canonical skills split by verified vs. self-reported evidence</p>
            </div>
            <button
              onClick={() => navigate('/skill-intelligence')}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Taxonomy
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDistribution} layout="vertical" margin={{ left: 20, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" width={125} tick={{ fontSize: 11, fill: '#334155' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="verified" name="Verified Evidence" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} />
                <Bar dataKey="selfReported" name="Self-Reported" stackId="a" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Department-Wise Skill Coverage</h2>
              <p className="text-xs text-slate-500">Verified skill records and available capacity (&ge;50%) per department</p>
            </div>
            <button
              onClick={() => navigate('/employees')}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Directory
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptCoverage} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="department" tick={{ fontSize: 11, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="verifiedSkills" name="Verified Skills" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="availableCount" name="Available Staff (>=50%)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Middle Row: Project Staffing Status & Most In-Demand Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Project Staffing Status</h2>
              <p className="text-xs text-slate-500">Internal matching readiness and human-approved assignments</p>
            </div>
            <button
              onClick={() => navigate('/matching')}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Open Matching Engine
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-4">Project</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Roles Fillable Internally</th>
                  <th className="py-2.5 px-3">Human Approved</th>
                  <th className="py-2.5 pl-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {projectStaffing.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-slate-900 flex items-center gap-2">
                        {p.name}
                        {p.isFlagshipDemo && <Badge variant="indigo">Demo</Badge>}
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        {p.durationWeeks} weeks • Start within {p.startWithinDays}d
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={p.status === 'Active' ? 'emerald' : 'blue'}>{p.status}</Badge>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-800 tabular-nums">
                          {p.fillable}/{p.totalRoles}
                        </span>
                        <div className="w-20">
                          <ProgressBar
                            value={p.fillable}
                            max={p.totalRoles}
                            color={p.fillable === p.totalRoles ? 'bg-emerald-500' : 'bg-indigo-600'}
                            height="h-1.5"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-700 tabular-nums">
                      {p.approved}/{p.totalRoles} signed off
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        onClick={() => navigate(`/matching?project=${p.id}`)}
                        className="text-indigo-600 hover:text-indigo-800 font-medium"
                      >
                        Match →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Most In-Demand Skills</h2>
              <p className="text-xs text-slate-500">Demand across Nimbus Retail projects</p>
            </div>
            <button
              onClick={() => navigate('/gap-analysis')}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Gap View
            </button>
          </div>
          <div className="space-y-3">
            {inDemandSkills.map((g) => (
              <div
                key={g.skill}
                onClick={() => navigate(`/gap-analysis?skill=${encodeURIComponent(g.skill)}`)}
                className="p-2.5 rounded-lg border border-slate-100 hover:border-indigo-200 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">{g.skill}</span>
                  <Badge
                    variant={
                      g.severity === 'Critical'
                        ? 'rose'
                        : g.severity === 'High'
                        ? 'amber'
                        : g.severity === 'Moderate'
                        ? 'blue'
                        : 'emerald'
                    }
                  >
                    {g.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1.5">
                  <span>{g.demandCount} role demand</span>
                  <span>{g.availableQualifiedCount} available qualified</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row: Hidden Talent & Recent Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Recently Discovered Hidden Talent</h2>
                <p className="text-xs text-slate-500">Employees qualified by evidence outside their job title</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/matching')}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              View Rankings
            </button>
          </div>
          <div className="space-y-3">
            {metrics.hiddenTalentList.slice(0, 4).map((item) => (
              <div
                key={item.employee.id}
                onClick={() => navigate(`/employees/${item.employee.id}`)}
                className="p-3.5 rounded-xl border border-slate-200/80 hover:border-indigo-300 bg-slate-50/50 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-slate-900">{item.employee.name}</span>
                      <Badge variant="amber">Hidden Talent</Badge>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {item.employee.title} ({item.employee.department}) →{' '}
                      <span className="font-medium text-indigo-700">{item.roleTitle}</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-indigo-600 tabular-nums">{item.matchScore}%</div>
                    <div className="text-[11px] text-slate-500">{item.employee.availabilityPct}% avail</div>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-2">{item.reason}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Recent Train / Move / Hire Recommendations</h2>
                <p className="text-xs text-slate-500">Actionable workforce plans generated from live gaps</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/recommendations')}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              All Decisions
            </button>
          </div>
          <div className="space-y-3">
            {recommendations.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                onClick={() => navigate('/recommendations')}
                className="p-3.5 rounded-xl border border-slate-200/80 hover:border-indigo-300 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        rec.type === 'MOVE' ? 'emerald' : rec.type === 'TRAIN' ? 'blue' : 'rose'
                      }
                    >
                      {rec.type}
                    </Badge>
                    <span className="text-xs font-semibold text-slate-900">{rec.roleTitle}</span>
                  </div>
                  <span className="text-[11px] text-slate-500">{rec.projectName}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{rec.reason}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
