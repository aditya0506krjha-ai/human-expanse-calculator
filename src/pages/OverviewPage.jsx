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
} from 'recharts';
import { useHCX } from '../context/HCXContext';
import { DEPARTMENTS } from '../data/skillTaxonomy';
import { rankCandidatesForRole } from '../engines/matchingEngine';
import {
  Badge,
  CHART_COLORS,
  Card,
  PageHeader,
  ProgressBar,
  StatCard,
} from '../components/ui/DesignSystem';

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
    <div className="space-y-7">
      <PageHeader
        kicker="nimbus retail • workforce pulse"
        title="Workforce Intelligence Overview"
        subtitle="Evidence-backed skills inventory, internal talent discovery, and staffing readiness across Nimbus Retail."
        actions={
          <>
            <button
              onClick={() => setDemoModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full border border-[#EAE7E1] bg-white text-[#292524] hover:bg-[#EFEDF4] transition-colors"
            >
              <PlayCircle className="w-4 h-4 text-[#5B4F82]" />
              Start 5-Min Demo Tour
            </button>
            <button
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] transition-colors"
            >
              New Project Intake
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        }
      />

      {/* Top KPI Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Employees"
          value={metrics.totalEmployees}
          subtext="Across 8 departments"
          icon={Users}
          accent="lavender"
        />
        <StatCard
          label="Verified Skills"
          value={metrics.verifiedSkills}
          subtext={`${metrics.totalSkillEntries} total skill records`}
          icon={ShieldCheck}
          accent="sage"
        />
        <StatCard
          label="Active Projects"
          value={metrics.activeOrPlannedProjects}
          subtext="Active & planned initiatives"
          icon={FolderKanban}
          accent="lavender"
        />
        <StatCard
          label="Internal Match Rate"
          value={`${metrics.internalMatchRate}%`}
          subtext={`${successMetrics.internallyFillableRoles}/${successMetrics.totalRoles} roles fillable`}
          icon={Target}
          accent="sage"
        />
        <StatCard
          label="Hidden Talent"
          value={metrics.hiddenTalentList.length}
          subtext="Cross-title discoveries"
          icon={Sparkles}
          accent="coral"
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
              <h2 className="text-base font-semibold text-[#292524] tracking-tight">
                Workforce skill distribution
              </h2>
              <p className="text-xs text-[#78716C]">
                Top canonical skills split by verified vs. self-reported evidence
              </p>
            </div>
            <button
              onClick={() => navigate('/skill-intelligence')}
              className="text-xs font-medium text-[#5B4F82] bg-[#EFEDF4] px-3 py-1 rounded-full hover:bg-[#E2DEEE] transition-colors"
            >
              Taxonomy
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDistribution} layout="vertical" margin={{ left: 20, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: CHART_COLORS.axis }} />
                <YAxis dataKey="name" type="category" width={125} tick={{ fontSize: 11, fill: CHART_COLORS.label }} />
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
                <Bar dataKey="verified" name="Verified Evidence" stackId="a" fill={CHART_COLORS.sageDeep} radius={[0, 0, 0, 0]} />
                <Bar dataKey="selfReported" name="Self-Reported" stackId="a" fill={CHART_COLORS.coralSoft} radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#292524] tracking-tight">
                Department-wise skill coverage
              </h2>
              <p className="text-xs text-[#78716C]">
                Verified skill records and available capacity (&ge;50%) per department
              </p>
            </div>
            <button
              onClick={() => navigate('/employees')}
              className="text-xs font-medium text-[#35523C] bg-[#E8EFE8] px-3 py-1 rounded-full hover:bg-[#DAE6DB] transition-colors"
            >
              Directory
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptCoverage} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                <XAxis dataKey="department" tick={{ fontSize: 11, fill: CHART_COLORS.label }} />
                <YAxis tick={{ fontSize: 11, fill: CHART_COLORS.axis }} />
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
                <Bar dataKey="verifiedSkills" name="Verified Skills" fill={CHART_COLORS.lavenderDeep} radius={[8, 8, 0, 0]} />
                <Bar dataKey="availableCount" name="Available Staff (>=50%)" fill={CHART_COLORS.sageDeep} radius={[8, 8, 0, 0]} />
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
              <h2 className="text-base font-semibold text-[#292524] tracking-tight">
                Project staffing status
              </h2>
              <p className="text-xs text-[#78716C]">
                Internal matching readiness and human-approved assignments
              </p>
            </div>
            <button
              onClick={() => navigate('/matching')}
              className="text-xs font-medium text-[#292524] bg-[#FFF0EE] border border-[#FFB7B2] px-3 py-1 rounded-full hover:bg-[#FFB7B2]/60 transition-colors"
            >
              Open Matching Engine
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EAE7E1] text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  <th className="py-3 pr-4">Project</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Roles Fillable Internally</th>
                  <th className="py-3 px-3">Human Approved</th>
                  <th className="py-3 pl-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7E1] text-xs">
                {projectStaffing.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FDFCF8] transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-[#292524] flex items-center gap-2">
                        {p.name}
                        {p.isFlagshipDemo && <Badge variant="coral">Demo</Badge>}
                      </div>
                      <div className="text-[#78716C] text-[11px] mt-0.5">
                        {p.durationWeeks} weeks • Start within {p.startWithinDays}d
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant={p.status === 'Active' ? 'emerald' : 'indigo'}>{p.status}</Badge>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-medium text-[#292524] tabular-nums">
                          {p.fillable}/{p.totalRoles}
                        </span>
                        <div className="w-20">
                          <ProgressBar
                            value={p.fillable}
                            max={p.totalRoles}
                            color={p.fillable === p.totalRoles ? 'bg-[#6B8F71]' : 'bg-[#8E84B8]'}
                            height="h-1.5"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-medium text-[#78716C] tabular-nums">
                      {p.approved}/{p.totalRoles} signed off
                    </td>
                    <td className="py-3.5 pl-3 text-right">
                      <button
                        onClick={() => navigate(`/matching?project=${p.id}`)}
                        className="text-[#292524] hover:text-[#8F3E39] font-medium"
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

        <Card className="bg-linear-to-b from-[#EFEDF4]/55 to-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#292524] tracking-tight">
                Most in-demand skills
              </h2>
              <p className="text-xs text-[#78716C]">Demand across Nimbus Retail projects</p>
            </div>
            <button
              onClick={() => navigate('/gap-analysis')}
              className="text-xs font-medium text-[#4E4570] hover:underline"
            >
              Gap View
            </button>
          </div>
          <div className="space-y-2.5">
            {inDemandSkills.map((g) => (
              <div
                key={g.skill}
                onClick={() => navigate(`/gap-analysis?skill=${encodeURIComponent(g.skill)}`)}
                className="p-3 rounded-[18px] border border-[#EAE7E1] bg-white hover:border-[#C9C2DF] hover:bg-[#EFEDF4]/40 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#292524]">{g.skill}</span>
                  <Badge
                    variant={
                      g.severity === 'Critical'
                        ? 'rose'
                        : g.severity === 'High'
                        ? 'amber'
                        : g.severity === 'Moderate'
                        ? 'indigo'
                        : 'emerald'
                    }
                  >
                    {g.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#78716C] mt-1.5">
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
        <Card className="bg-linear-to-b from-[#E8EFE8]/45 to-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-2xl bg-[#FFF0EE] border border-[#FFB7B2]">
                <Sparkles className="w-4 h-4 text-[#8F3E39]" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#292524] tracking-tight">
                  Recently discovered hidden talent
                </h2>
                <p className="text-xs text-[#78716C]">
                  Employees qualified by evidence outside their job title
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/matching')}
              className="text-xs font-medium text-[#35523C] hover:underline"
            >
              View Rankings
            </button>
          </div>
          <div className="space-y-3">
            {metrics.hiddenTalentList.slice(0, 4).map((item) => (
              <div
                key={item.employee.id}
                onClick={() => navigate(`/employees/${item.employee.id}`)}
                className="p-4 rounded-[20px] border border-[#EAE7E1] hover:border-[#FFB7B2] bg-white cursor-pointer transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-[#292524]">{item.employee.name}</span>
                      <Badge variant="coral">Hidden Talent</Badge>
                    </div>
                    <p className="text-xs text-[#78716C] mt-0.5">
                      {item.employee.title} ({item.employee.department}) →{' '}
                      <span className="font-medium text-[#292524]">{item.roleTitle}</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base font-semibold text-[#292524] tabular-nums">{item.matchScore}%</div>
                    <div className="text-[11px] text-[#78716C]">{item.employee.availabilityPct}% avail</div>
                  </div>
                </div>
                <p className="text-xs text-[#78716C] mt-2 leading-relaxed">{item.reason}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-2xl bg-[#E8EFE8] border border-[#D0DFD1]">
                <CheckCircle2 className="w-4 h-4 text-[#2D5A39]" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#292524] tracking-tight">
                  Recent Train / Move / Hire recommendations
                </h2>
                <p className="text-xs text-[#78716C]">Actionable workforce plans generated from live gaps</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/recommendations')}
              className="text-xs font-medium text-[#78716C] hover:text-[#292524] hover:underline"
            >
              All Decisions
            </button>
          </div>
          <div className="space-y-3">
            {recommendations.slice(0, 4).map((rec) => (
              <div
                key={rec.id}
                onClick={() => navigate('/recommendations')}
                className="p-4 rounded-[20px] border border-[#EAE7E1] hover:border-[#D0DFD1] bg-[#FDFCF8] hover:bg-[#E8EFE8]/35 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        rec.type === 'MOVE' ? 'emerald' : rec.type === 'TRAIN' ? 'indigo' : 'coral'
                      }
                    >
                      {rec.type}
                    </Badge>
                    <span className="text-xs font-semibold text-[#292524]">{rec.roleTitle}</span>
                  </div>
                  <span className="text-[11px] text-[#78716C]">{rec.projectName}</span>
                </div>
                <p className="text-xs text-[#78716C] mt-1.5 line-clamp-2">{rec.reason}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
