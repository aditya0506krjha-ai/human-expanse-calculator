import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Briefcase,
  BookOpen,
  Edit3,
  Plus,
  Check,
  Clock,
  MapPin,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { EVIDENCE_TYPES, PROFICIENCY_LEVELS } from '../data/skillTaxonomy';
import { getAdjacentSkills, getLearningRecommendation, normalizeSkillName } from '../engines/skillNormalization';
import {
  Badge,
  Card,
  EmptyState,
  EvidenceBadge,
  PageHeader,
  ProficiencyBadge,
  ProgressBar,
} from '../components/ui/DesignSystem';

export default function EmployeeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, taxonomy, updateEmployee, addSkillToEmployee } = useHCX();

  const employee = employees.find((e) => e.id === id);

  const [editingProfile, setEditingProfile] = useState(false);
  const [availInput, setAvailInput] = useState(employee?.availabilityPct ?? 50);
  const [allocInput, setAllocInput] = useState(employee?.currentAllocation ?? '');

  const [addingSkill, setAddingSkill] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillProf, setNewSkillProf] = useState('Intermediate');
  const [newSkillEvType, setNewSkillEvType] = useState('Work summary');
  const [newSkillEvText, setNewSkillEvText] = useState('');

  useEffect(() => {
    setEditingProfile(false);
    setAddingSkill(false);
    setAvailInput(employee?.availabilityPct ?? 50);
    setAllocInput(employee?.currentAllocation ?? '');
  }, [id, employee?.availabilityPct, employee?.currentAllocation]);

  const learningOpportunities = useMemo(() => {
    if (!employee) return [];
    const held = new Set(employee.skills.map((s) => s.name));
    const candidates = new Set();
    for (const s of employee.skills) {
      for (const adj of getAdjacentSkills(s.name, taxonomy)) {
        if (!held.has(adj)) candidates.add(adj);
      }
    }
    return Array.from(candidates)
      .slice(0, 4)
      .map((skillName) => ({
        skillName,
        ...getLearningRecommendation(skillName, taxonomy),
      }));
  }, [employee, taxonomy]);

  if (!employee) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Employee not found"
        description={`No employee profile exists for ID "${id}".`}
        action={
          <button
            onClick={() => navigate('/employees')}
            className="px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524]"
          >
            Back to Directory
          </button>
        }
      />
    );
  }

  const verifiedCount = employee.skills.filter((s) => s.verified).length;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateEmployee(employee.id, {
      availabilityPct: Math.min(100, Math.max(0, Number(availInput) || 0)),
      currentAllocation: allocInput.trim() || employee.currentAllocation,
    });
    setEditingProfile(false);
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim() || !newSkillEvText.trim()) return;
    const norm = normalizeSkillName(newSkillName, taxonomy);
    addSkillToEmployee(employee.id, {
      name: norm.canonical,
      proficiency: newSkillProf,
      evidenceType: newSkillEvType,
      evidenceText: newSkillEvText.trim(),
    });
    setNewSkillName('');
    setNewSkillEvText('');
    setAddingSkill(false);
  };

  const inputCls =
    'w-full px-3.5 py-2 text-xs bg-white text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-2xl focus:outline-none focus:border-[#B9CEBA]';

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/employees')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78716C] hover:text-[#292524] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Employee Directory
      </button>

      <PageHeader
        kicker="verified capability dossier"
        title={employee.name}
        subtitle={`${employee.title} • ${employee.department} • ${employee.id}`}
        actions={
          <>
            <button
              onClick={() => setAddingSkill((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full border border-[#EAE7E1] bg-white text-[#292524] hover:bg-[#E8EFE8]/60 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#35523C]" />
              Add Verified Skill
            </button>
            <button
              onClick={() => {
                setAvailInput(employee.availabilityPct);
                setAllocInput(employee.currentAllocation);
                setEditingProfile((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Availability / Profile
            </button>
          </>
        }
      />

      {editingProfile && (
        <Card className="bg-[#EFEDF4]/55 border-[#DCD7EA]">
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-[#292524] mb-1">
                Availability (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={availInput}
                onChange={(e) => setAvailInput(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#292524] mb-1">
                Current Project Allocation
              </label>
              <input
                type="text"
                value={allocInput}
                onChange={(e) => setAllocInput(e.target.value)}
                className={inputCls}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E]"
              >
                <Check className="w-3.5 h-3.5" />
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-3 py-2 text-xs font-medium text-[#78716C] hover:text-[#292524]"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {addingSkill && (
        <Card className="bg-[#E8EFE8]/55 border-[#D0DFD1]">
          <h3 className="text-sm font-semibold text-[#292524] mb-3">
            Add Skill with Supporting Evidence (Auto-Normalized)
          </h3>
          <form onSubmit={handleAddSkill} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#292524] mb-1">Skill Name</label>
              <input
                type="text"
                required
                placeholder="e.g. ReactJS, Postgre SQL, Forecasting"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#292524] mb-1">Proficiency</label>
              <select
                value={newSkillProf}
                onChange={(e) => setNewSkillProf(e.target.value)}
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
                value={newSkillEvType}
                onChange={(e) => setNewSkillEvType(e.target.value)}
                className={inputCls}
              >
                {EVIDENCE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#292524] mb-1">Supporting Evidence</label>
              <input
                type="text"
                required
                placeholder="Describe concrete work or certificate..."
                value={newSkillEvText}
                onChange={(e) => setNewSkillEvText(e.target.value)}
                className={inputCls}
              />
            </div>
            <div className="md:col-span-4 flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAddingSkill(false)}
                className="px-3 py-1.5 text-xs text-[#78716C] hover:text-[#292524]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E]"
              >
                Save &amp; Normalize Skill
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-linear-to-br from-[#E8EFE8]/75 to-white">
          <div className="text-xs text-[#78716C]">Current Availability</div>
          <div className="flex items-center justify-between mt-1.5 mb-2">
            <span className="text-2xl font-semibold text-[#292524] tabular-nums">
              {employee.availabilityPct}%
            </span>
            <Badge variant={employee.availabilityPct >= 50 ? 'emerald' : 'rose'}>
              <Clock className="w-3 h-3" />
              {employee.availabilityPct >= 50 ? 'Eligible' : 'Constrained'}
            </Badge>
          </div>
          <ProgressBar
            value={employee.availabilityPct}
            color={employee.availabilityPct >= 50 ? 'bg-[#6B8F71]' : 'bg-[#F29C96]'}
          />
        </Card>

        <Card className="bg-linear-to-br from-[#EFEDF4]/75 to-white">
          <div className="text-xs text-[#78716C]">Current Allocation</div>
          <div className="text-sm font-semibold text-[#292524] mt-1.5">{employee.currentAllocation}</div>
          <div className="text-[11px] text-[#78716C] mt-2 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#5B4F82]" />
            {employee.location}
          </div>
        </Card>

        <Card className="bg-linear-to-br from-[#FFF1EE]/75 to-white">
          <div className="text-xs text-[#78716C]">Experience</div>
          <div className="text-2xl font-semibold text-[#292524] mt-1.5 tabular-nums">
            {employee.experienceYears} years
          </div>
          <div className="text-[11px] text-[#78716C] mt-2">
            {employee.projectHistory.length} documented internal project(s)
          </div>
        </Card>

        <Card className="bg-linear-to-br from-[#E8EFE8]/75 to-white">
          <div className="text-xs text-[#78716C]">Evidence Verification</div>
          <div className="text-2xl font-semibold text-[#292524] mt-1.5 tabular-nums">
            {verifiedCount} / {employee.skills.length}
          </div>
          <div className="text-[11px] text-[#2D5A39] mt-2 flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified vs. Self-Reported tracked
          </div>
        </Card>
      </div>

      {/* Main Detail Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skill Inventory + Evidence */}
        <Card className="lg:col-span-2">
          <h2 className="text-base font-semibold text-[#292524] mb-4">
            Skill Inventory &amp; Supporting Evidence
          </h2>
          <div className="space-y-3">
            {employee.skills.map((s) => (
              <div
                key={s.name}
                className="p-4 rounded-[20px] border border-[#EAE7E1] bg-[#FDFCF8]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#292524]">{s.name}</span>
                    <ProficiencyBadge level={s.proficiency} />
                  </div>
                  <div className="flex items-center gap-2">
                    <EvidenceBadge type={s.evidenceType} verified={s.verified} />
                    <span className="text-[11px] text-[#78716C]">{s.date}</span>
                  </div>
                </div>
                <p className="text-xs text-[#78716C] mt-2 leading-relaxed">
                  <span className="font-medium text-[#292524]">Evidence:</span> {s.evidenceText}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Right Column: Timeline, Project History, Learning */}
        <div className="space-y-6">
          <Card className="bg-linear-to-b from-[#E8EFE8]/45 to-white">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[#35523C]" />
              <h2 className="text-sm font-semibold text-[#292524]">Evidence Timeline</h2>
            </div>
            <div className="space-y-3">
              {[...employee.skills]
                .sort((a, b) => String(b.date).localeCompare(String(a.date)))
                .map((ev) => (
                  <div key={`${ev.name}-${ev.date}`} className="border-l-2 border-[#B9CEBA] pl-3 py-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#292524]">{ev.name}</span>
                      <span className="text-[#78716C] tabular-nums">{ev.date}</span>
                    </div>
                    <div className="text-[11px] text-[#35523C] font-medium">{ev.evidenceType}</div>
                    <p className="text-xs text-[#78716C] mt-0.5">{ev.evidenceText}</p>
                  </div>
                ))}
            </div>
          </Card>

          <Card className="bg-linear-to-b from-[#EFEDF4]/45 to-white">
            <div className="flex items-center gap-2 mb-3">
              <Briefcase className="w-4 h-4 text-[#5B4F82]" />
              <h2 className="text-sm font-semibold text-[#292524]">Project History</h2>
            </div>
            <div className="space-y-3">
              {employee.projectHistory.map((ph, idx) => (
                <div key={idx} className="border-l-2 border-[#C9C2DF] pl-3 py-0.5">
                  <div className="text-xs font-semibold text-[#292524]">{ph.project}</div>
                  <div className="text-[11px] text-[#5B4F82] font-medium">
                    {ph.role} • {ph.duration}
                  </div>
                  <p className="text-xs text-[#78716C] mt-1">{ph.outcome}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-[#35523C]" />
              <h2 className="text-sm font-semibold text-[#292524]">Suggested Learning Paths</h2>
            </div>
            <p className="text-[11px] text-[#78716C] mb-3">
              Adjacent capabilities reachable from {employee.name}&apos;s current verified skills:
            </p>
            <div className="space-y-2.5">
              {learningOpportunities.length === 0 ? (
                <p className="text-xs text-[#78716C]">All adjacent taxonomy skills already covered.</p>
              ) : (
                learningOpportunities.map((lp) => (
                  <div key={lp.skillName} className="p-3 rounded-[18px] bg-[#FDFCF8] border border-[#EAE7E1]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#292524]">{lp.skillName}</span>
                      <span className="text-[11px] text-[#35523C] font-medium">{lp.weeks} weeks</span>
                    </div>
                    <div className="text-[11px] text-[#78716C] mt-0.5">{lp.course}</div>
                    <div className="text-[10px] text-[#78716C]/80 mt-0.5">{lp.provider}</div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
