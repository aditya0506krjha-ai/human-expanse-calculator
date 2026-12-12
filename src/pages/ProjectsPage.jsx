import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  FolderKanban,
  Clock,
  Users,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { NIMBUS_DEMO_BRIEF } from '../data/projectsData';
import { PROFICIENCY_LEVELS } from '../data/skillTaxonomy';
import { extractProjectRequirementsLocally } from '../engines/projectExtraction';
import { Badge, Card, PageHeader } from '../components/ui/DesignSystem';

export default function ProjectsPage() {
  const { projects, taxonomy, addProject } = useHCX();
  const navigate = useNavigate();

  const [brief, setBrief] = useState(NIMBUS_DEMO_BRIEF);
  const [draft, setDraft] = useState(null);
  const [extracting, setExtracting] = useState(false);

  const handleExtract = () => {
    if (!brief.trim()) return;
    setExtracting(true);
    setTimeout(() => {
      const extracted = extractProjectRequirementsLocally(brief, taxonomy);
      setDraft(extracted);
      setExtracting(false);
    }, 180);
  };

  const updateDraftRole = (roleIdx, patch) => {
    setDraft((prev) => ({
      ...prev,
      roles: prev.roles.map((r, i) => (i === roleIdx ? { ...r, ...patch } : r)),
    }));
  };

  const updateRoleSkill = (roleIdx, skillIdx, patch) => {
    setDraft((prev) => ({
      ...prev,
      roles: prev.roles.map((r, i) =>
        i === roleIdx
          ? {
              ...r,
              requiredSkills: r.requiredSkills.map((s, si) =>
                si === skillIdx ? { ...s, ...patch } : s
              ),
            }
          : r
      ),
    }));
  };

  const addRoleSkill = (roleIdx) => {
    setDraft((prev) => ({
      ...prev,
      roles: prev.roles.map((r, i) =>
        i === roleIdx
          ? {
              ...r,
              requiredSkills: [
                ...r.requiredSkills,
                { name: taxonomy[0].name, minProficiency: 'Intermediate', required: true },
              ],
            }
          : r
      ),
    }));
  };

  const removeRoleSkill = (roleIdx, skillIdx) => {
    setDraft((prev) => ({
      ...prev,
      roles: prev.roles.map((r, i) =>
        i === roleIdx
          ? { ...r, requiredSkills: r.requiredSkills.filter((_, si) => si !== skillIdx) }
          : r
      ),
    }));
  };

  const handleApproveAndSave = () => {
    if (!draft) return;
    const saved = addProject({
      ...draft,
      createdBy: 'Project Lead (Approved Intake)',
    });
    setDraft(null);
    navigate(`/matching?project=${saved.id}`);
  };

  const fieldCls =
    'px-3.5 py-2 text-xs bg-white text-[#292524] border border-[#EAE7E1] rounded-2xl focus:outline-none focus:border-[#B9CEBA]';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="plain-english project intake"
        title="Projects & Natural-Language Intake"
        subtitle="Describe upcoming initiatives in plain English, extract normalized skill requirements, review and edit before running internal matching."
      />

      {/* Intake Card */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-semibold text-[#292524]">
              Step 1 &amp; 2: Project Requirement Intake
            </h2>
            <p className="text-xs text-[#78716C]">
              Works deterministically with zero external API keys required.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setBrief(NIMBUS_DEMO_BRIEF)}
              className="px-3.5 py-1.5 text-xs font-medium rounded-full border border-[#DCD7EA] bg-[#EFEDF4] text-[#292524] hover:bg-[#E3DFEE] transition-colors"
            >
              Load Nimbus Retail Demo Brief
            </button>
            <button
              onClick={() =>
                setBrief(
                  'Create a Cloud Inventory API Modernization service for Nimbus Retail. Requires backend architecture, PostgreSQL, REST API development, and React admin views for 10 weeks starting within 14 days.'
                )
              }
              className="px-3.5 py-1.5 text-xs font-medium rounded-full border border-[#EAE7E1] bg-[#FDFCF8] text-[#78716C] hover:text-[#292524] hover:bg-[#E8EFE8]/50 transition-colors"
            >
              Load Backend Sample
            </button>
          </div>
        </div>

        <textarea
          rows={3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Describe project goals, required capabilities, and timeline..."
          className="w-full p-4 text-sm bg-[#FDFCF8] text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-[20px] focus:outline-none focus:bg-white focus:border-[#B9CEBA]"
        />

        <div className="mt-3.5 flex items-center justify-between flex-wrap gap-2">
          <span className="text-[11px] text-[#78716C]">
            Extracts project title, normalized roles, proficiency floors, availability window, and priority.
          </span>
          <button
            onClick={handleExtract}
            disabled={extracting || !brief.trim()}
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] disabled:opacity-50 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {extracting ? 'Extracting Requirements...' : 'Extract Requirements'}
          </button>
        </div>

        {/* Editable Draft Review */}
        {draft && (
          <div className="mt-6 pt-6 border-t border-[#EAE7E1] space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="indigo">Review &amp; Approve Extracted Spec</Badge>
                <span className="text-xs text-[#78716C]">{draft.engine}</span>
              </div>
              <button
                onClick={() => setDraft(null)}
                className="text-xs text-[#78716C] hover:text-[#292524]"
              >
                Discard Draft
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-[#292524] mb-1">Project Name</label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className={`w-full ${fieldCls}`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">
                  Duration (Weeks)
                </label>
                <input
                  type="number"
                  min={1}
                  value={draft.durationWeeks}
                  onChange={(e) => setDraft({ ...draft, durationWeeks: Number(e.target.value) || 8 })}
                  className={`w-full ${fieldCls}`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">
                  Priority / Start Window
                </label>
                <div className="flex gap-2">
                  <select
                    value={draft.priority}
                    onChange={(e) => setDraft({ ...draft, priority: e.target.value })}
                    className={`w-1/2 ${fieldCls}`}
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={draft.startWithinDays}
                    onChange={(e) =>
                      setDraft({ ...draft, startWithinDays: Number(e.target.value) || 14 })
                    }
                    className={`w-1/2 ${fieldCls}`}
                    title="Start within days"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#292524]">
                Extracted Roles ({draft.roles.length})
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {draft.roles.map((role, rIdx) => (
                  <div
                    key={role.id}
                    className="p-4 rounded-[22px] border border-[#EAE7E1] bg-[#E8EFE8]/45 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={role.title}
                        onChange={(e) => updateDraftRole(rIdx, { title: e.target.value })}
                        className="font-semibold text-xs text-[#292524] bg-white border border-[#EAE7E1] rounded-full px-3 py-1.5 flex-1 focus:outline-none focus:border-[#B9CEBA]"
                      />
                      <div className="flex items-center gap-1.5 text-[11px] text-[#78716C]">
                        <span>Min Avail:</span>
                        <input
                          type="number"
                          min={10}
                          max={100}
                          value={role.minAvailability}
                          onChange={(e) =>
                            updateDraftRole(rIdx, { minAvailability: Number(e.target.value) || 50 })
                          }
                          className="w-14 px-2 py-1 bg-white text-[#292524] border border-[#EAE7E1] rounded-full text-xs text-center"
                        />
                        <span>%</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {role.requiredSkills.map((sk, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2">
                          <select
                            value={sk.name}
                            onChange={(e) => updateRoleSkill(rIdx, sIdx, { name: e.target.value })}
                            className="flex-1 px-2.5 py-1.5 text-xs bg-white text-[#292524] border border-[#EAE7E1] rounded-full"
                          >
                            {taxonomy.map((t) => (
                              <option key={t.name} value={t.name}>
                                {t.name}
                              </option>
                            ))}
                          </select>
                          <select
                            value={sk.minProficiency}
                            onChange={(e) =>
                              updateRoleSkill(rIdx, sIdx, { minProficiency: e.target.value })
                            }
                            className="w-28 px-2.5 py-1.5 text-xs bg-white text-[#292524] border border-[#EAE7E1] rounded-full"
                          >
                            {PROFICIENCY_LEVELS.map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                          <label className="flex items-center gap-1 text-[11px] text-[#292524]">
                            <input
                              type="checkbox"
                              checked={sk.required}
                              onChange={(e) =>
                                updateRoleSkill(rIdx, sIdx, { required: e.target.checked })
                              }
                              className="accent-[#6B8F71]"
                            />
                            Req
                          </label>
                          <button
                            onClick={() => removeRoleSkill(rIdx, sIdx)}
                            className="p-1 text-[#78716C] hover:text-[#963A35]"
                            title="Remove skill"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => addRoleSkill(rIdx)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#35523C] hover:underline"
                      >
                        <Plus className="w-3 h-3" />
                        Add Required Skill
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleApproveAndSave}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Approve Requirements &amp; Run Talent Matching
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Portfolio List */}
      <div>
        <h2 className="text-base font-semibold text-[#292524] mb-3">
          Nimbus Retail Project Portfolio ({projects.length})
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((p) => (
            <Card key={p.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-[#78716C]">{p.id}</span>
                      <Badge variant={p.status === 'Active' ? 'emerald' : 'indigo'}>{p.status}</Badge>
                      <Badge variant={p.priority === 'High' ? 'coral' : 'neutral'}>
                        {p.priority} Priority
                      </Badge>
                    </div>
                    <h3 className="text-base font-semibold text-[#292524] mt-2 flex items-center gap-2">
                      <FolderKanban className="w-4 h-4 text-[#5B4F82]" />
                      {p.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[#78716C] mt-2 leading-relaxed">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.roles.map((r) => (
                    <span
                      key={r.id}
                      className="px-3 py-1 rounded-full bg-[#FDFCF8] border border-[#EAE7E1] text-[#292524] text-[11px] font-medium"
                    >
                      {r.title}
                      {(r.approvedCandidateIds || []).length > 0 && (
                        <span className="ml-1 text-[#2D5A39] font-semibold">✓</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#EAE7E1] flex items-center justify-between text-xs">
                <div className="flex items-center gap-4 text-[#78716C]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {p.durationWeeks}w • Start &lt;={p.startWithinDays}d
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {p.roles.length} roles
                  </span>
                </div>
                <button
                  onClick={() => navigate(`/matching?project=${p.id}`)}
                  className="inline-flex items-center gap-1 font-semibold text-[#292524] hover:text-[#8F3E39]"
                >
                  Match Candidates
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
