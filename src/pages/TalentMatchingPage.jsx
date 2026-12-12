import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  SlidersHorizontal,
  UserCheck,
  AlertTriangle,
  ArrowUpRight,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { DEFAULT_SCORING_WEIGHTS, rankCandidatesForRole } from '../engines/matchingEngine';
import { Badge, Card, PageHeader, ProficiencyBadge, ProgressBar } from '../components/ui/DesignSystem';

export default function TalentMatchingPage() {
  const {
    employees,
    projects,
    taxonomy,
    recommendations,
    scoringWeights,
    setScoringWeights,
    approveCandidateForRole,
    unapproveCandidateForRole,
  } = useHCX();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const urlProjId = searchParams.get('project');
  const [selectedProjectId, setSelectedProjectId] = useState(urlProjId || projects[0]?.id);
  const selectedProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  useEffect(() => {
    if (urlProjId && projects.some((p) => p.id === urlProjId)) {
      setSelectedProjectId(urlProjId);
    }
  }, [urlProjId, projects]);

  const [selectedRoleId, setSelectedRoleId] = useState(selectedProject?.roles?.[0]?.id || '');
  const [showFailedConstraints, setShowFailedConstraints] = useState(true);
  const [hiddenOnly, setHiddenOnly] = useState(false);
  const [showWeights, setShowWeights] = useState(false);

  useEffect(() => {
    if (selectedProject && !selectedProject.roles.some((r) => r.id === selectedRoleId)) {
      setSelectedRoleId(selectedProject.roles[0]?.id || '');
    }
  }, [selectedProject, selectedRoleId]);

  const activeRole =
    selectedProject?.roles?.find((r) => r.id === selectedRoleId) || selectedProject?.roles?.[0];

  const rankedCandidates = useMemo(() => {
    if (!activeRole) return [];
    return rankCandidatesForRole(employees, activeRole, scoringWeights, { taxonomy });
  }, [employees, activeRole, scoringWeights, taxonomy]);

  const visibleCandidates = useMemo(() => {
    return rankedCandidates
      .filter((c) => (showFailedConstraints ? true : c.passesHardConstraints))
      .filter((c) => (hiddenOnly ? c.isHiddenTalent : true))
      .slice(0, 12);
  }, [rankedCandidates, showFailedConstraints, hiddenOnly]);

  // Step 8 Final Staffing Outcome for selected project (calculated directly from matching + recommendations)
  const projectOutcome = useMemo(() => {
    if (!selectedProject) return null;
    const projRecs = recommendations.filter((r) => r.projectId === selectedProject.id);
    const totalRoles = selectedProject.roles.length;

    let fillableInternally = 0;
    let hiddenDiscoveries = 0;
    const trainEmployees = [];
    const moveEmployees = [];
    let externalHires = 0;

    for (const role of selectedProject.roles) {
      const ranked = rankCandidatesForRole(employees, role, scoringWeights, { taxonomy });
      const eligible = ranked.filter((c) => c.passesHardConstraints);
      if (eligible.length > 0) {
        fillableInternally += 1;
        if (eligible[0].isHiddenTalent) hiddenDiscoveries += 1;
        moveEmployees.push({ name: eligible[0].employee.name, role: role.title, score: eligible[0].matchScore });
      } else {
        const rec = projRecs.find((r) => r.roleId === role.id);
        if (rec?.type === 'TRAIN') {
          trainEmployees.push({
            name: rec.employeesConsidered[0]?.employee?.name || 'Internal Candidate',
            role: role.title,
          });
        } else {
          externalHires += 1;
        }
      }
    }

    const initialPlan = selectedProject.initialExternalPlan || 2;
    const contractorsAvoided = Math.min(initialPlan, fillableInternally);
    const weeksSaved = contractorsAvoided * 6; // illustrative 6 weeks saved per internal placement vs external search
    const costAvoided = contractorsAvoided * 18000; // illustrative $18k hiring/contractor fee avoided per role

    return {
      totalRoles,
      fillableInternally,
      hiddenDiscoveries,
      trainEmployees,
      moveEmployees,
      externalHires,
      initialPlan,
      contractorsAvoided,
      weeksSaved,
      costAvoided,
    };
  }, [selectedProject, employees, scoringWeights, recommendations]);

  const weightTotal =
    scoringWeights.proficiency +
    scoringWeights.evidence +
    scoringWeights.availability +
    scoringWeights.experience;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Explainable Talent Matching Engine"
        subtitle="Searches all 60 employee profiles with separated hard constraint gates, evidence-weighted scoring, and mandatory human approval."
        actions={
          <div className="flex items-center gap-2">
            <select
              value={selectedProject?.id || ''}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.roles.length} roles)
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowWeights((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Scoring Weights
            </button>
          </div>
        }
      />

      {/* Configurable Weights Drawer */}
      {showWeights && (
        <Card className="border-indigo-200 bg-indigo-50/30">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Configurable Scoring Weights (Normalized Total: {weightTotal}%)
              </h3>
              <p className="text-xs text-slate-500">
                Note: Hard constraints (minimum skill proficiency & availability) are always enforced separately.
              </p>
            </div>
            <button
              onClick={() => setScoringWeights(DEFAULT_SCORING_WEIGHTS)}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Reset Default (35/30/20/15)
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { key: 'proficiency', label: 'Skill Proficiency' },
              { key: 'evidence', label: 'Evidence Strength' },
              { key: 'availability', label: 'Availability' },
              { key: 'experience', label: 'Project Experience' },
            ].map((w) => (
              <div key={w.key} className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>{w.label}</span>
                  <span className="tabular-nums text-indigo-600">{scoringWeights[w.key]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={scoringWeights[w.key]}
                  onChange={(e) =>
                    setScoringWeights((prev) => ({ ...prev, [w.key]: Number(e.target.value) }))
                  }
                  className="w-full accent-indigo-600"
                />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Step 8 Project Staffing Outcome Summary */}
      {projectOutcome && (
        <Card className="bg-linear-to-r from-slate-900 to-indigo-950 text-white border-slate-800">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                <TrendingUp className="w-4 h-4" />
                Live Staffing Outcome • {selectedProject.name}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Initial plan assumed <strong>{projectOutcome.initialPlan} external contractor(s)</strong>.
                HCX evaluates all 60 Nimbus Retail employees to calculate internal fulfillment.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              <div className="bg-white/10 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-emerald-300 tabular-nums">
                  {projectOutcome.fillableInternally}/{projectOutcome.totalRoles}
                </div>
                <div className="text-[10px] text-slate-300">Roles Fillable Internally</div>
              </div>
              <div className="bg-white/10 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-amber-300 tabular-nums">
                  {projectOutcome.hiddenDiscoveries}
                </div>
                <div className="text-[10px] text-slate-300">Hidden Talent Roles</div>
              </div>
              <div className="bg-white/10 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-white tabular-nums">
                  {projectOutcome.externalHires}
                </div>
                <div className="text-[10px] text-slate-300">External Hires Needed</div>
              </div>
              <div className="bg-white/10 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-blue-300 tabular-nums">
                  ~{projectOutcome.weeksSaved} wks
                </div>
                <div className="text-[10px] text-slate-300">Time Saved (Illustrative)</div>
              </div>
              <div className="bg-white/10 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-emerald-300 tabular-nums">
                  ${(projectOutcome.costAvoided / 1000).toFixed(0)}k
                </div>
                <div className="text-[10px] text-slate-300">Hiring Cost Avoided*</div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Role Tabs */}
      {selectedProject && (
        <div className="flex flex-wrap gap-2">
          {selectedProject.roles.map((role) => {
            const ranked = rankCandidatesForRole(employees, role, scoringWeights, { taxonomy });
            const eligibleCount = ranked.filter((c) => c.passesHardConstraints).length;
            const approvedCount = (role.approvedCandidateIds || []).length;
            const isActive = role.id === activeRole?.id;
            return (
              <button
                key={role.id}
                onClick={() => setSelectedRoleId(role.id)}
                className={`px-4 py-2.5 rounded-xl border text-left transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="text-xs font-semibold flex items-center gap-2">
                  {role.title}
                  {approvedCount > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] ${
                        isActive ? 'bg-emerald-400/20 text-emerald-100' : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {approvedCount} Approved
                    </span>
                  )}
                </div>
                <div className={`text-[11px] mt-0.5 ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {eligibleCount} eligible internal match(es)
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Role Requirements & Filters */}
      {activeRole && (
        <Card padding="p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-900 mr-1">
                Mandatory & Preferred Criteria:
              </span>
              {activeRole.requiredSkills.map((sk) => (
                <Badge key={sk.name} variant={sk.required ? 'indigo' : 'neutral'}>
                  {sk.name}: {sk.minProficiency}+ {sk.required ? '(Mandatory)' : '(Preferred)'}
                </Badge>
              ))}
              <Badge variant="blue">Min Availability: {activeRole.minAvailability}%</Badge>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-700 shrink-0">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hiddenOnly}
                  onChange={(e) => setHiddenOnly(e.target.checked)}
                />
                Hidden talent only
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFailedConstraints}
                  onChange={(e) => setShowFailedConstraints(e.target.checked)}
                />
                Show constraint-failed
              </label>
            </div>
          </div>
        </Card>
      )}

      {/* Candidate Cards */}
      <div className="space-y-4">
        {visibleCandidates.map((cand, index) => {
          const isApproved = (activeRole?.approvedCandidateIds || []).includes(cand.employee.id);
          return (
            <Card
              key={cand.employee.id}
              className={`transition-all ${
                !cand.passesHardConstraints
                  ? 'border-rose-200/80 bg-rose-50/20'
                  : cand.isHiddenTalent
                  ? 'border-amber-300/80 bg-amber-50/10'
                  : ''
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                {/* Left: Candidate Identity & Badges */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">#{index + 1}</span>
                    <button
                      onClick={() => navigate(`/employees/${cand.employee.id}`)}
                      className="text-base font-semibold text-slate-900 hover:text-indigo-600 inline-flex items-center gap-1"
                    >
                      {cand.employee.name}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <Badge variant="neutral">
                      {cand.employee.title} • {cand.employee.department}
                    </Badge>

                    {cand.isHiddenTalent && (
                      <Badge variant="amber">
                        <Sparkles className="w-3 h-3" />
                        Hidden Talent: Yes
                      </Badge>
                    )}

                    {cand.passesHardConstraints ? (
                      <Badge variant="emerald">
                        <CheckCircle2 className="w-3 h-3" />
                        Passes All Mandatory Gates
                      </Badge>
                    ) : (
                      <Badge variant="rose">
                        <XCircle className="w-3 h-3" />
                        Failed Mandatory Constraint
                      </Badge>
                    )}
                  </div>

                  {!cand.passesHardConstraints && (
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <div>
                        <span className="font-semibold">Hard Constraint Gate Triggered: </span>
                        {cand.failedMandatoryConstraints.join(' • ')}
                      </div>
                    </div>
                  )}

                  {cand.isHiddenTalent && cand.hiddenReason && (
                    <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      <span className="font-semibold">Why Hidden Talent: </span>
                      {cand.hiddenReason}
                    </div>
                  )}

                  {/* Matching Skills & Evidence */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Matching Skills & Evidence
                      </div>
                      <div className="space-y-1.5">
                        {cand.matchedSkills.map((ms) => (
                          <div
                            key={ms.name}
                            className="p-2 rounded-lg bg-slate-50 border border-slate-200/80 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-slate-900">{ms.name}</span>
                              <div className="flex items-center gap-1.5">
                                <ProficiencyBadge level={ms.proficiency} />
                                <Badge variant={ms.verified ? 'emerald' : 'amber'}>
                                  {ms.evidenceType}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-[11px] text-slate-600 mt-1 italic">
                              &ldquo;{ms.evidenceText}&rdquo;
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Why Recommended (Traceable Factors)
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                          {cand.reasons.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      {cand.missingSkills.length > 0 && (
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                            Missing / Adjacent Gaps
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cand.missingSkills.map((m) => (
                              <Badge key={m.name} variant={m.required ? 'rose' : 'neutral'}>
                                Missing: {m.name} ({m.minProficiency})
                              </Badge>
                            ))}
                            {cand.adjacentMatches.map((adj) => (
                              <Badge key={adj.missingSkill} variant="blue">
                                Adjacent via {adj.viaSkills.join(', ')}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Match Score Breakdown & Human Approval */}
                <div className="lg:w-64 shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-medium text-slate-500">Match Score</span>
                      <span
                        className={`text-2xl font-bold tabular-nums ${
                          cand.passesHardConstraints ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                      >
                        {cand.matchScore}%
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 mb-3">
                      Availability: <strong className="text-slate-800">{cand.employee.availabilityPct}%</strong>
                    </div>

                    <div className="space-y-2 text-[11px]">
                      {[
                        { label: 'Proficiency', val: cand.scoreBreakdown.proficiency },
                        { label: 'Evidence', val: cand.scoreBreakdown.evidence },
                        { label: 'Availability', val: cand.scoreBreakdown.availability },
                        { label: 'Experience', val: cand.scoreBreakdown.experience },
                      ].map((row) => (
                        <div key={row.label}>
                          <div className="flex justify-between text-slate-600 mb-0.5">
                            <span>{row.label}</span>
                            <span className="font-medium tabular-nums">{row.val}%</span>
                          </div>
                          <ProgressBar value={row.val} height="h-1.5" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {isApproved ? (
                    <button
                      onClick={() =>
                        unapproveCandidateForRole(selectedProject.id, activeRole.id, cand.employee.id)
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      Approved (Click to Revoke)
                    </button>
                  ) : (
                    <button
                      disabled={!cand.passesHardConstraints}
                      onClick={() =>
                        approveCandidateForRole(selectedProject.id, activeRole.id, cand.employee.id)
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
                    >
                      {cand.passesHardConstraints ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve Assignment
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Gate Failed (Ineligible)
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
