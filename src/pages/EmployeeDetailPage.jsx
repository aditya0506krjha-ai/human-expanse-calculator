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
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white"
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

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/employees')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Employee Directory
      </button>

      <PageHeader
        title={employee.name}
        subtitle={`${employee.title} • ${employee.department} • ${employee.id}`}
        actions={
          <>
            <button
              onClick={() => setAddingSkill((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Verified Skill
            </button>
            <button
              onClick={() => {
                setAvailInput(employee.availabilityPct);
                setAllocInput(employee.currentAllocation);
                setEditingProfile((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Availability / Profile
            </button>
          </>
        }
      />

      {editingProfile && (
        <Card className="border-indigo-200 bg-indigo-50/40">
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Availability (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={availInput}
                onChange={(e) => setAvailInput(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Current Project Allocation
              </label>
              <input
                type="text"
                value={allocInput}
                onChange={(e) => setAllocInput(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              >
                <Check className="w-3.5 h-3.5" />
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {addingSkill && (
        <Card className="border-indigo-200 bg-indigo-50/30">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">
            Add Skill with Supporting Evidence (Auto-Normalized)
          </h3>
          <form onSubmit={handleAddSkill} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Skill Name</label>
              <input
                type="text"
                required
                placeholder="e.g. ReactJS, Postgre SQL, Forecasting"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Proficiency</label>
              <select
                value={newSkillProf}
                onChange={(e) => setNewSkillProf(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              >
                {PROFICIENCY_LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Evidence Source</label>
              <select
                value={newSkillEvType}
                onChange={(e) => setNewSkillEvType(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              >
                {EVIDENCE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Supporting Evidence</label>
              <input
                type="text"
                required
                placeholder="Describe concrete work or certificate..."
                value={newSkillEvText}
                onChange={(e) => setNewSkillEvText(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div className="md:col-span-4 flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAddingSkill(false)}
                className="px-3 py-1.5 text-xs text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Save & Normalize Skill
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-xs text-slate-500">Current Availability</div>
          <div className="flex items-center justify-between mt-1.5 mb-2">
            <span className="text-xl font-bold text-slate-900 tabular-nums">
              {employee.availabilityPct}%
            </span>
            <Badge variant={employee.availabilityPct >= 50 ? 'emerald' : 'rose'}>
              <Clock className="w-3 h-3" />
              {employee.availabilityPct >= 50 ? 'Eligible' : 'Constrained'}
            </Badge>
          </div>
          <ProgressBar
            value={employee.availabilityPct}
            color={employee.availabilityPct >= 50 ? 'bg-emerald-500' : 'bg-rose-500'}
          />
        </Card>

        <Card>
          <div className="text-xs text-slate-500">Current Allocation</div>
          <div className="text-sm font-semibold text-slate-900 mt-1.5">{employee.currentAllocation}</div>
          <div className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {employee.location}
          </div>
        </Card>

        <Card>
          <div className="text-xs text-slate-500">Experience</div>
          <div className="text-xl font-bold text-slate-900 mt-1.5 tabular-nums">
            {employee.experienceYears} years
          </div>
          <div className="text-[11px] text-slate-500 mt-2">
            {employee.projectHistory.length} documented internal project(s)
          </div>
        </Card>

        <Card>
          <div className="text-xs text-slate-500">Evidence Verification</div>
          <div className="text-xl font-bold text-slate-900 mt-1.5 tabular-nums">
            {verifiedCount} / {employee.skills.length}
          </div>
          <div className="text-[11px] text-emerald-700 mt-2 flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified vs. Self-Reported tracked
          </div>
        </Card>
      </div>

      {/* Main Detail Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skill Inventory + Evidence */}
        <Card className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">
            Skill Inventory & Supporting Evidence
          </h2>
          <div className="space-y-3">
            {employee.skills.map((s) => (
              <div
                key={s.name}
                className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">{s.name}</span>
                    <ProficiencyBadge level={s.proficiency} />
                  </div>
                  <div className="flex items-center gap-2">
                    <EvidenceBadge type={s.evidenceType} verified={s.verified} />
                    <span className="text-[11px] text-slate-400">{s.date}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  <span className="font-medium text-slate-700">Evidence:</span> {s.evidenceText}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Right Column: Project History, Timeline, Learning */}
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-semibold text-slate-900">Evidence Timeline</h2>
            </div>
            <div className="space-y-3">
              {[...employee.skills]
                .sort((a, b) => String(b.date).localeCompare(String(a.date)))
                .map((ev) => (
                  <div key={`${ev.name}-${ev.date}`} className="border-l-2 border-slate-200 pl-3 py-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-900">{ev.name}</span>
                      <span className="text-slate-400 tabular-nums">{ev.date}</span>
                    </div>
                    <div className="text-[11px] text-indigo-700 font-medium">{ev.evidenceType}</div>
                    <p className="text-xs text-slate-600 mt-0.5">{ev.evidenceText}</p>
                  </div>
                ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Briefcase className="w-4 h-4 text-indigo-600" />
              <h2 className="text-sm font-semibold text-slate-900">Project History</h2>
            </div>
            <div className="space-y-3">
              {employee.projectHistory.map((ph, idx) => (
                <div key={idx} className="border-l-2 border-indigo-200 pl-3 py-0.5">
                  <div className="text-xs font-semibold text-slate-900">{ph.project}</div>
                  <div className="text-[11px] text-indigo-700 font-medium">
                    {ph.role} • {ph.duration}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{ph.outcome}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <h2 className="text-sm font-semibold text-slate-900">Suggested Learning Paths</h2>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              Adjacent capabilities reachable from {employee.name}&apos;s current verified skills:
            </p>
            <div className="space-y-2.5">
              {learningOpportunities.length === 0 ? (
                <p className="text-xs text-slate-500">All adjacent taxonomy skills already covered.</p>
              ) : (
                learningOpportunities.map((lp) => (
                  <div key={lp.skillName} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">{lp.skillName}</span>
                      <span className="text-[11px] text-indigo-600 font-medium">{lp.weeks} weeks</span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{lp.course}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{lp.provider}</div>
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
