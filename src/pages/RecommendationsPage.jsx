import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  Layers,
  ShieldCheck,
  Users,
  Info,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { Badge, Card, PageHeader } from '../components/ui/DesignSystem';

export default function RecommendationsPage() {
  const { recommendations, projects, employees } = useHCX();
  const navigate = useNavigate();

  const [typeFilter, setTypeFilter] = useState('ALL');
  const [projectFilter, setProjectFilter] = useState('ALL');

  const [extCost, setExtCost] = useState(18000);
  const [extWeeks, setExtWeeks] = useState(7);
  const [rolesFilledInternally, setRolesFilledInternally] = useState(4);
  const [avgTrainingCost, setAvgTrainingCost] = useState(1500);
  const [weeklyProductivityGain, setWeeklyProductivityGain] = useState(2200);

  const roiStats = useMemo(() => {
    const grossHiringAvoided = rolesFilledInternally * extCost;
    const trainingInvestment =
      (rolesFilledInternally > 0 ? Math.max(1, Math.floor(rolesFilledInternally / 2)) : 0) *
      avgTrainingCost;
    const productivitySaved =
      rolesFilledInternally * Math.max(0, extWeeks - 2) * weeklyProductivityGain;
    const netBenefit = grossHiringAvoided + productivitySaved - trainingInvestment;
    const totalWeeksSaved = rolesFilledInternally * Math.max(0, extWeeks - 2);
    return { grossHiringAvoided, trainingInvestment, productivitySaved, netBenefit, totalWeeksSaved };
  }, [extCost, extWeeks, rolesFilledInternally, avgTrainingCost, weeklyProductivityGain]);

  const filteredRecs = useMemo(() => {
    return recommendations
      .filter((r) => (typeFilter === 'ALL' ? true : r.type === typeFilter))
      .filter((r) => (projectFilter === 'ALL' ? true : r.projectId === projectFilter));
  }, [recommendations, typeFilter, projectFilter]);

  const counts = useMemo(
    () => ({
      MOVE: recommendations.filter((r) => r.type === 'MOVE').length,
      TRAIN: recommendations.filter((r) => r.type === 'TRAIN').length,
      HIRE: recommendations.filter((r) => r.type === 'HIRE').length,
    }),
    [recommendations]
  );

  const inputCls =
    'mt-1 w-full px-3.5 py-2 bg-[#FDFCF8] text-[#292524] border border-[#EAE7E1] rounded-2xl focus:outline-none focus:bg-white focus:border-[#B9CEBA]';

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="recommendations before decisions"
        title="Train / Move / Hire Recommendations & Business Value"
        subtitle="Actionable staffing strategies per unresolved project requirement, paired with illustrative ROI modeling and authorized integration architecture."
      />

      {/* Disclaimer Banner */}
      <div className="p-4 rounded-[22px] bg-[#FDF4E7] border border-[#EFE0C5] text-xs text-[#85581C] flex items-start gap-2.5">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <div>
          <strong>Illustrative Demo Assumptions:</strong> Cost figures, training durations, and recruitment cycle savings shown below are illustrative demo assumptions for hackathon evaluation, not audited financial data.
        </div>
      </div>

      {/* Summary Counts & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'ALL', label: `All (${recommendations.length})`, activeCls: 'bg-[#292524] text-[#FDFCF8]' },
            { key: 'MOVE', label: `Internal Move (${counts.MOVE})`, activeCls: 'bg-[#E8EFE8] text-[#2D5A39] border-[#C5DBC7]' },
            { key: 'TRAIN', label: `Train / Upskill (${counts.TRAIN})`, activeCls: 'bg-[#EFEDF4] text-[#4E4570] border-[#DCD7EA]' },
            { key: 'HIRE', label: `External Hire (${counts.HIRE})`, activeCls: 'bg-[#FFF0EE] text-[#8F3E39] border-[#FFB7B2]' },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setTypeFilter(btn.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                typeFilter === btn.key
                  ? btn.activeCls
                  : 'bg-white border-[#EAE7E1] text-[#78716C] hover:text-[#292524] hover:bg-[#F7F5EF]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <select
          value={projectFilter}
          onChange={(e) => setProjectFilter(e.target.value)}
          className="px-4 py-2 text-xs bg-white text-[#292524] border border-[#EAE7E1] rounded-full"
        >
          <option value="ALL">All Projects</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Recommendation Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredRecs.map((rec) => {
          const badgeVariant =
            rec.type === 'MOVE' ? 'emerald' : rec.type === 'TRAIN' ? 'indigo' : 'coral';
          const surfaceWash =
            rec.type === 'MOVE'
              ? 'bg-linear-to-b from-[#E8EFE8]/45 to-white'
              : rec.type === 'TRAIN'
              ? 'bg-linear-to-b from-[#EFEDF4]/55 to-white'
              : 'bg-linear-to-b from-[#FFF0EE]/55 to-white';
          return (
            <Card key={rec.id} className={`flex flex-col justify-between space-y-4 ${surfaceWash}`}>
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant={badgeVariant}>{rec.type}</Badge>
                      <Badge variant="neutral">{rec.status}</Badge>
                    </div>
                    <h3 className="text-base font-semibold text-[#292524] mt-2">
                      {rec.roleTitle}
                    </h3>
                    <div className="text-xs text-[#78716C]">{rec.projectName}</div>
                  </div>
                  <div className="text-right text-xs">
                    <div className="text-[#78716C]">Est. Cost (Illustrative)</div>
                    <div className="font-semibold text-base text-[#292524] tabular-nums">
                      ${rec.estimatedCost.toLocaleString()}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#292524] leading-relaxed">{rec.reason}</p>

                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-[18px] bg-[#FDFCF8] border border-[#EAE7E1] text-xs">
                  <div>
                    <span className="text-[#78716C] block text-[11px]">Estimated Timeline</span>
                    <span className="font-medium text-[#292524]">{rec.estimatedTime}</span>
                  </div>
                  <div>
                    <span className="text-[#78716C] block text-[11px]">Confidence / Limits</span>
                    <span className="font-medium text-[#292524]">{rec.confidence}</span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1.5">
                    Employees Considered
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {rec.employeesConsidered.length === 0 ? (
                      <span className="text-xs text-[#78716C] italic">
                        No internal candidates near threshold
                      </span>
                    ) : (
                      rec.employeesConsidered.map((c) => (
                        <button
                          key={c.employee.id}
                          onClick={() => navigate(`/employees/${c.employee.id}`)}
                          className="px-3 py-1 rounded-full bg-white border border-[#EAE7E1] hover:border-[#C9C2DF] text-xs text-[#292524] font-medium transition-colors"
                        >
                          {c.employee.name} ({c.matchScore}% • {c.employee.availabilityPct}% avail)
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE7E1] flex items-center justify-between text-xs">
                <span className="text-[#78716C]">{rec.expectedOutcome}</span>
                <button
                  onClick={() => navigate(`/matching?project=${rec.projectId}`)}
                  className="inline-flex items-center gap-1 font-semibold text-[#292524] hover:text-[#8F3E39] shrink-0 ml-2"
                >
                  Review
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Business Model & Interactive ROI Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <Card className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-2xl bg-[#E8EFE8] border border-[#D0DFD1]">
              <Calculator className="w-4 h-4 text-[#2D5A39]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#292524]">
                Interactive Workforce ROI Calculator (Illustrative)
              </h2>
              <p className="text-xs text-[#78716C]">
                Adjust planning assumptions to model illustrative financial and speed-to-staffing impact for Nimbus Retail.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="text-xs">
              <span className="text-[#292524] font-medium">External Hire / Contractor Cost ($)</span>
              <input
                type="number"
                value={extCost}
                onChange={(e) => setExtCost(Number(e.target.value) || 0)}
                className={inputCls}
              />
            </label>
            <label className="text-xs">
              <span className="text-[#292524] font-medium">External Time-to-Fill (Weeks)</span>
              <input
                type="number"
                value={extWeeks}
                onChange={(e) => setExtWeeks(Number(e.target.value) || 1)}
                className={inputCls}
              />
            </label>
            <label className="text-xs">
              <span className="text-[#292524] font-medium">Internal Roles Filled</span>
              <input
                type="number"
                value={rolesFilledInternally}
                onChange={(e) => setRolesFilledInternally(Number(e.target.value) || 0)}
                className={inputCls}
              />
            </label>
            <label className="text-xs">
              <span className="text-[#292524] font-medium">Avg Upskilling Cost ($)</span>
              <input
                type="number"
                value={avgTrainingCost}
                onChange={(e) => setAvgTrainingCost(Number(e.target.value) || 0)}
                className={inputCls}
              />
            </label>
            <label className="text-xs sm:col-span-2">
              <span className="text-[#292524] font-medium">
                Weekly Delivery Value per Staffed Role ($)
              </span>
              <input
                type="number"
                value={weeklyProductivityGain}
                onChange={(e) => setWeeklyProductivityGain(Number(e.target.value) || 0)}
                className={inputCls}
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-4 rounded-[20px] bg-[#E8EFE8] border border-[#D0DFD1]">
              <div className="text-[11px] text-[#2D5A39]">Hiring Cost Avoided*</div>
              <div className="text-lg font-semibold text-[#292524] tabular-nums mt-0.5">
                ${roiStats.grossHiringAvoided.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-[20px] bg-[#EFEDF4] border border-[#DCD7EA]">
              <div className="text-[11px] text-[#4E4570]">Productivity Gain*</div>
              <div className="text-lg font-semibold text-[#292524] tabular-nums mt-0.5">
                ${roiStats.productivitySaved.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-[20px] bg-[#FDFCF8] border border-[#EAE7E1]">
              <div className="text-[11px] text-[#78716C]">Time Saved*</div>
              <div className="text-lg font-semibold text-[#292524] tabular-nums mt-0.5">
                {roiStats.totalWeeksSaved} role-weeks
              </div>
            </div>
            <div className="p-4 rounded-[20px] bg-[#FFB7B2]/60 border border-[#FFB7B2] text-[#292524]">
              <div className="text-[11px] text-[#8F3E39] font-medium">Net Illustrative Benefit*</div>
              <div className="text-lg font-semibold tabular-nums mt-0.5">
                ${roiStats.netBenefit.toLocaleString()}
              </div>
            </div>
          </div>
        </Card>

        <Card className="space-y-4 bg-linear-to-b from-[#EFEDF4]/55 to-white">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#5B4F82]" />
            <h2 className="text-sm font-semibold text-[#292524]">SaaS Model &amp; Buyers</h2>
          </div>
          <div className="space-y-3 text-xs">
            <div>
              <span className="font-semibold text-[#292524]">Target Buyers:</span>
              <p className="text-[#78716C] mt-0.5">
                CHRO / HR Leadership, Heads of L&amp;D, Business Unit Leaders, Enterprise COO/CTO.
              </p>
            </div>
            <div>
              <span className="font-semibold text-[#292524]">Daily Users:</span>
              <p className="text-[#78716C] mt-0.5">
                Project Leads, HR Business Partners, Talent Acquisition, and Employees ({employees.length} profiles).
              </p>
            </div>
            <div className="p-3.5 rounded-[18px] bg-white border border-[#EAE7E1]">
              <span className="font-semibold text-[#292524]">Illustrative Pricing &amp; Packaging:</span>
              <p className="text-[#78716C] mt-0.5">
                Growth Tier: $12/employee/mo • Enterprise Intelligence Tier: $22/employee/mo • Optional Integration &amp; Custom Analytics add-on packages.
              </p>
            </div>
            <div>
              <span className="font-semibold text-[#292524]">Why Employees Update Profiles:</span>
              <p className="text-[#78716C] mt-0.5">
                Visibility into stretch projects, internal mobility ahead of external hires, and personalized upskilling paths.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* First-Customer Acquisition Strategy */}
      <Card>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <h2 className="text-base font-semibold text-[#292524]">
            First-Customer Acquisition Strategy (Land &amp; Expand)
          </h2>
          <Badge variant="indigo">5-Step Pilot Playbook</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          {[
            ['1. Pilot Partner', 'Launch a focused 60-day pilot with one mid-sized enterprise (250–1,000 staff).'],
            ['2. Authorized Ingest', 'Import authorized employee skills, project histories, and LMS certificates.'],
            ['3. Live Staffing Case', 'Run one high-priority internal staffing initiative before external contracting.'],
            ['4. Measure Impact', 'Quantify internal fill rate, hidden talent discovered, and recruitment weeks saved.'],
            ['5. Dept Expansion', 'Roll out across Engineering, Operations, Finance, and Analytics business units.'],
          ].map(([title, desc], i) => (
            <div
              key={title}
              className={`p-3.5 rounded-[20px] border border-[#EAE7E1] ${
                i % 2 === 0 ? 'bg-[#E8EFE8]/45' : 'bg-[#EFEDF4]/45'
              }`}
            >
              <div className="font-semibold text-[#292524]">{title}</div>
              <p className="text-[#78716C] mt-1 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Authorized Integration Roadmap */}
      <Card>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#5B4F82]" />
            <h2 className="text-base font-semibold text-[#292524]">
              Enterprise Integration Roadmap (Authorized Work Data Only)
            </h2>
          </div>
          <Badge variant="emerald">
            <ShieldCheck className="w-3 h-3" />
            No Private Message Scraping or Surveillance
          </Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {[
            {
              name: 'HRMS Platforms',
              tools: 'Workday, Darwinbox, BambooHR',
              scope: 'Sync department, role, tenure, and approved capacity allocation only.',
            },
            {
              name: 'Project Management',
              tools: 'Jira, Linear, Asana',
              scope: 'Ingest completed project epics & delivery summaries with employee visibility.',
            },
            {
              name: 'Learning Management (LMS)',
              tools: 'Coursera, Udemy Business, Workday Learning',
              scope: 'Verify completed certifications and map course completions to taxonomy.',
            },
            {
              name: 'Code Hosting (Opt-In)',
              tools: 'GitHub Enterprise, GitLab',
              scope: 'Authorized repository metadata & tech-stack summaries with employee consent.',
            },
          ].map((item) => (
            <div key={item.name} className="p-4 rounded-[20px] bg-[#FDFCF8] border border-[#EAE7E1]">
              <div className="font-semibold text-[#292524]">{item.name}</div>
              <div className="text-[11px] text-[#4E4570] font-medium mt-0.5">{item.tools}</div>
              <p className="text-[#78716C] mt-1.5 leading-relaxed">{item.scope}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
