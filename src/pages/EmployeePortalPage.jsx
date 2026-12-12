import React, { useMemo, useState } from 'react';
import {
  UserCheck,
  Plus,
  CheckCircle2,
  BookOpen,
  FolderKanban,
  ShieldCheck,
  Trash2,
  Send,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { EVIDENCE_TYPES, PROFICIENCY_LEVELS } from '../data/skillTaxonomy';
import { getAdjacentSkills, getLearningRecommendation, normalizeSkillName } from '../engines/skillNormalization';
import {
  Badge,
  Card,
  EvidenceBadge,
  PageHeader,
  ProficiencyBadge,
} from '../components/ui/DesignSystem';

export default function EmployeePortalPage() {
  const {
    employees,
    projects,
    taxonomy,
    activePortalEmployeeId,
    setActivePortalEmployeeId,
    addSkillToEmployee,
    removeSkillFromEmployee,
    updateEmployee,
    projectInterests,
    submitProjectInterest,
  } = useHCX();

  const employee =
    employees.find((e) => e.id === activePortalEmployeeId) || employees[0];

  const [newSkill, setNewSkill] = useState('');
  const [newProf, setNewProf] = useState('Intermediate');
  const [newEvType, setNewEvType] = useState('Work summary');
  const [newEvText, setNewEvText] = useState('');

  const [interestNotes, setInterestNotes] = useState({});
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const learningPaths = useMemo(() => {
    const held = new Set(employee.skills.map((s) => s.name));
    const adjSet = new Set();
    for (const s of employee.skills) {
      for (const a of getAdjacentSkills(s.name, taxonomy)) {
        if (!held.has(a)) adjSet.add(a);
      }
    }
    return Array.from(adjSet)
      .slice(0, 4)
      .map((name) => ({ name, ...getLearningRecommendation(name, taxonomy) }));
  }, [employee, taxonomy]);

  const handleAddOrUpdateSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim() || !newEvText.trim()) return;
    const norm = normalizeSkillName(newSkill, taxonomy);
    addSkillToEmployee(employee.id, {
      name: norm.canonical,
      proficiency: newProf,
      evidenceType: newEvType,
      evidenceText: newEvText.trim(),
    });
    setNewSkill('');
    setNewEvText('');
    setFeedbackMsg(`Updated "${norm.canonical}" on your profile.`);
  };

  const handleCorrectProficiency = (skillObj, nextProf) => {
    addSkillToEmployee(employee.id, {
      ...skillObj,
      proficiency: nextProf,
    });
    setFeedbackMsg(`Corrected ${skillObj.name} proficiency to ${nextProf}.`);
  };

  const inputCls =
    'w-full px-3.5 py-2 text-xs bg-[#FDFCF8] text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-2xl focus:outline-none focus:bg-white focus:border-[#B9CEBA]';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="your skills, your voice"
        title="Employee Self-Service Portal"
        subtitle="Review your evidence-backed skill profile, correct inaccuracies, submit new evidence, and explore internal projects."
        actions={
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#78716C]">Viewing as:</span>
            <select
              value={employee.id}
              onChange={(e) => {
                setActivePortalEmployeeId(e.target.value);
                setFeedbackMsg('');
              }}
              className="px-4 py-2 text-xs font-medium bg-white text-[#292524] border border-[#EAE7E1] rounded-full focus:outline-none focus:border-[#B9CEBA]"
            >
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} — {e.title} ({e.department})
                </option>
              ))}
            </select>
          </div>
        }
      />

      {/* Empowerment & Privacy Banner */}
      <div className="p-4 rounded-[22px] bg-[#E8EFE8] border border-[#D0DFD1] text-xs text-[#292524] flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#2D5A39] shrink-0" />
          <span>
            <strong>Transparency Guarantee:</strong> Your profile uses only work summaries, verified project history, and self-submitted evidence—never private messages or activity monitoring.
          </span>
        </div>
        <Badge variant="emerald">{employee.availabilityPct}% Available</Badge>
      </div>

      {feedbackMsg && (
        <div className="p-3.5 rounded-[20px] bg-[#E8EFE8] border border-[#C5DBC7] text-xs text-[#2D5A39] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedbackMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: My Skills + Review/Correct + Add Skill */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-base font-semibold text-[#292524]">
                  My Skill Inventory ({employee.skills.length})
                </h2>
                <p className="text-xs text-[#78716C]">
                  Correct your proficiency level or remove outdated skills anytime.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#78716C]">Availability:</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={employee.availabilityPct}
                  onChange={(e) =>
                    updateEmployee(employee.id, { availabilityPct: Number(e.target.value) })
                  }
                  className="w-24 accent-[#6B8F71]"
                />
                <span className="font-semibold text-[#292524] tabular-nums">
                  {employee.availabilityPct}%
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {employee.skills.map((s) => (
                <div
                  key={s.name}
                  className="p-4 rounded-[20px] border border-[#EAE7E1] bg-[#FDFCF8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-[#292524]">{s.name}</span>
                      <ProficiencyBadge level={s.proficiency} />
                      <EvidenceBadge type={s.evidenceType} verified={s.verified} />
                    </div>
                    <p className="text-xs text-[#78716C] mt-1.5">{s.evidenceText}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {s.evidenceType === 'Inferred (Requires confirmation)' && (
                      <button
                        onClick={() => {
                          addSkillToEmployee(employee.id, {
                            ...s,
                            evidenceType: 'Work summary',
                            verified: true,
                            evidenceText: s.evidenceText.replace(
                              /;?\s*pending employee confirmation\.?/i,
                              ' (Confirmed by employee).'
                            ),
                          });
                          setFeedbackMsg(`Confirmed inferred skill "${s.name}" on your profile.`);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold rounded-full bg-[#EFEDF4] border border-[#DCD7EA] text-[#4E4570] hover:bg-[#E2DEEE] transition-colors"
                      >
                        Confirm
                      </button>
                    )}
                    <select
                      value={s.proficiency}
                      onChange={(e) => handleCorrectProficiency(s, e.target.value)}
                      className="px-3 py-1.5 text-xs bg-white text-[#292524] border border-[#EAE7E1] rounded-full"
                      title="Correct proficiency"
                    >
                      {PROFICIENCY_LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeSkillFromEmployee(employee.id, s.name)}
                      className="p-1.5 text-[#78716C] hover:text-[#963A35] rounded-full hover:bg-[#FDECEA] transition-colors"
                      title="Remove skill"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-[#292524] mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#8F3E39]" />
              Add New Skill or Submit Evidence
            </h2>
            <form onSubmit={handleAddOrUpdateSkill} className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">Skill</label>
                <input
                  type="text"
                  required
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. ReactJS, Data Visualization"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">Proficiency</label>
                <select
                  value={newProf}
                  onChange={(e) => setNewProf(e.target.value)}
                  className={inputCls}
                >
                  {PROFICIENCY_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">Evidence Source</label>
                <select
                  value={newEvType}
                  onChange={(e) => setNewEvType(e.target.value)}
                  className={inputCls}
                >
                  {EVIDENCE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-medium text-[#292524] mb-1">
                  Evidence Summary (Project link, deliverable, or certificate details)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={newEvText}
                    onChange={(e) => setNewEvText(e.target.value)}
                    placeholder="e.g. Built automated SKU margin forecast dashboard for Q3 review."
                    className={`flex-1 ${inputCls}`}
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] shrink-0 transition-colors"
                  >
                    Submit Evidence
                  </button>
                </div>
              </div>
            </form>
          </Card>
        </div>

        {/* Right: Open Internal Opportunities & Learning */}
        <div className="space-y-6">
          <Card className="bg-linear-to-b from-[#EFEDF4]/50 to-white">
            <h2 className="text-base font-semibold text-[#292524] mb-3 flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-[#5B4F82]" />
              Open Internal Opportunities
            </h2>
            <div className="space-y-3">
              {projects.map((p) => {
                const alreadyExpressed = projectInterests.some(
                  (i) => i.employeeId === employee.id && i.projectId === p.id
                );
                return (
                  <div key={p.id} className="p-3.5 rounded-[20px] border border-[#EAE7E1] bg-white space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#292524]">{p.name}</span>
                      <Badge variant="indigo">{p.durationWeeks}w</Badge>
                    </div>
                    <div className="text-[11px] text-[#78716C]">
                      Roles: {p.roles.map((r) => r.title).join(', ')}
                    </div>
                    {alreadyExpressed ? (
                      <div className="text-xs text-[#2D5A39] font-semibold flex items-center gap-1 pt-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        Interest Submitted to Project Lead
                      </div>
                    ) : (
                      <div className="flex gap-1.5 pt-1">
                        <input
                          type="text"
                          value={interestNotes[p.id] || ''}
                          onChange={(e) =>
                            setInterestNotes((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          placeholder="Optional note..."
                          className="flex-1 px-3 py-1.5 text-[11px] bg-[#FDFCF8] text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-full"
                        />
                        <button
                          onClick={() => {
                            submitProjectInterest(
                              employee.id,
                              p.id,
                              p.roles[0]?.id,
                              interestNotes[p.id] || 'Interested in contributing.'
                            );
                            setFeedbackMsg(`Interest submitted for "${p.name}".`);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E]"
                        >
                          <Send className="w-3 h-3" />
                          Express Interest
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="bg-linear-to-b from-[#E8EFE8]/45 to-white">
            <h2 className="text-base font-semibold text-[#292524] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#2D5A39]" />
              Your Recommended Learning Paths
            </h2>
            <div className="space-y-2.5">
              {learningPaths.map((lp) => (
                <div key={lp.name} className="p-3.5 rounded-[18px] bg-white border border-[#EAE7E1]">
                  <div className="flex justify-between text-xs font-semibold text-[#292524]">
                    <span>{lp.name}</span>
                    <span className="text-[#35523C]">{lp.weeks} weeks</span>
                  </div>
                  <div className="text-[11px] text-[#78716C] mt-0.5">{lp.course}</div>
                  <div className="text-[10px] text-[#78716C]/80 mt-0.5">{lp.provider}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
