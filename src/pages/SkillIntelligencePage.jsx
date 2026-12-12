import React, { useState } from 'react';
import {
  BrainCircuit,
  CheckCircle2,
  Sparkles,
  Tag,
  Plus,
  ShieldCheck,
  Target,
  FlaskConical,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { EVIDENCE_TYPES, PROFICIENCY_LEVELS } from '../data/skillTaxonomy';
import { extractSkills } from '../engines/skillExtraction';
import { normalizeSkillName } from '../engines/skillNormalization';
import { Badge, Card, PageHeader, ProficiencyBadge } from '../components/ui/DesignSystem';

const SAMPLE_SNIPPETS = [
  {
    label: 'React + REST + PostgreSQL (Prompt Example)',
    source: 'Work summary',
    text: 'I developed a dashboard using ReactJS, integrated REST APIs, and used PostgreSQL to store data.',
  },
  {
    label: 'Finance Analyst Hidden Forecasting CV',
    source: 'Previous project',
    text: 'Automated monthly financial reporting using Python Programming and built SQL queries for finance operations. Participated in a previous quarterly demand forecasting project using time-series forecasting models.',
  },
  {
    label: 'Certificate & Workshop Description',
    source: 'Certificate',
    text: 'Completed enterprise certification in Apache Spark, ETL Pipelines, and Cloud Infrastructure.',
  },
];

export default function SkillIntelligencePage() {
  const { employees, taxonomy, successMetrics, addSkillToEmployee, addTaxonomyAlias } = useHCX();

  const [activeTab, setActiveTab] = useState('extraction');

  // Extraction Workbench state
  const [inputText, setInputText] = useState(SAMPLE_SNIPPETS[0].text);
  const [sourceType, setSourceType] = useState('Work summary');
  const [targetEmployeeId, setTargetEmployeeId] = useState(employees[0]?.id || 'EMP-001');
  const [extracted, setExtracted] = useState([]);
  const [engineUsed, setEngineUsed] = useState('');
  const [committedMsg, setCommittedMsg] = useState('');

  // Normalization tester state
  const [rawTest, setRawTest] = useState('Postgre SQL');
  const [aliasTarget, setAliasTarget] = useState(taxonomy[0]?.name || 'React');
  const [newAliasInput, setNewAliasInput] = useState('');

  const normResult = normalizeSkillName(rawTest, taxonomy);

  const [commitError, setCommitError] = useState('');

  const handleExtract = async () => {
    setCommittedMsg('');
    setCommitError('');
    const res = await extractSkills(inputText, sourceType, taxonomy);
    setEngineUsed(res.engine);
    setExtracted(res.skills);
  };

  const updateExtractedItem = (id, patch) => {
    setCommitError('');
    setExtracted((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleCommitSkills = () => {
    const approved = extracted.filter((s) => s.approved);
    if (approved.length === 0) return;

    const missingProf = approved.filter((item) => !item.estimatedProficiency);
    if (missingProf.length > 0) {
      setCommitError(
        `Please select a proficiency level for: ${missingProf.map((m) => m.normalizedSkill).join(', ')} (unsupported by input text).`
      );
      return;
    }

    for (const item of approved) {
      addSkillToEmployee(targetEmployeeId, {
        name: item.normalizedSkill,
        proficiency: item.estimatedProficiency,
        evidenceType: item.evidenceSource,
        evidenceText: item.originalPhrase,
      });
    }
    const emp = employees.find((e) => e.id === targetEmployeeId);
    setCommittedMsg(
      `Approved and added ${approved.length} normalized skill(s) to ${emp?.name || targetEmployeeId}'s profile.`
    );
    setCommitError('');
    setExtracted([]);
  };

  const handleAddAlias = (e) => {
    e.preventDefault();
    if (!newAliasInput.trim()) return;
    addTaxonomyAlias(aliasTarget, newAliasInput);
    setNewAliasInput('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skill Intelligence & Validation"
        subtitle="Extract skills from unstructured work summaries, normalize synonyms against the canonical taxonomy, and inspect Match Quality benchmarks."
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'extraction', label: 'Skill Extraction Workbench', icon: BrainCircuit },
          { id: 'normalization', label: 'Normalization & Taxonomy', icon: Tag },
          { id: 'metrics', label: 'Success Metrics & Validation', icon: FlaskConical },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                active
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Skill Extraction */}
      {activeTab === 'extraction' && (
        <div className="space-y-6">
          <Card>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Evidence-Grounded Skill Extraction
                </h2>
                <p className="text-xs text-slate-500">
                  Extracts only explicitly supported skills, preserves original phrases, and never fabricates proficiency levels.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_SNIPPETS.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => {
                      setInputText(s.text);
                      setSourceType(s.source);
                      setCommittedMsg('');
                    }}
                    className="px-2.5 py-1.5 text-[11px] font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 text-slate-700"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Target Employee Profile
                </label>
                <select
                  value={targetEmployeeId}
                  onChange={(e) => setTargetEmployeeId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.id} — {e.name} ({e.title})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Evidence Source Type
                </label>
                <select
                  value={sourceType}
                  onChange={(e) => setSourceType(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  {EVIDENCE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <textarea
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste CV text, project descriptions, work summaries, or certificates..."
              className="w-full p-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-400"
            />

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                Runs server-side Gemini proxy when configured, or deterministic taxonomy extraction locally.
              </span>
              <button
                onClick={handleExtract}
                disabled={!inputText.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Extract & Normalize Skills
              </button>
            </div>

            {committedMsg && (
              <div className="mt-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {committedMsg}
              </div>
            )}

            {extracted.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      Review Extracted Skills ({extracted.length})
                    </span>
                    <Badge variant="indigo">{engineUsed}</Badge>
                  </div>
                  <button
                    onClick={handleCommitSkills}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve & Add Selected to Profile
                  </button>
                </div>

                {commitError && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    {commitError}
                  </div>
                )}

                <div className="space-y-2.5">
                  {extracted.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-xl border ${
                        item.approved
                          ? 'border-indigo-200 bg-indigo-50/30'
                          : 'border-slate-200 bg-slate-50 opacity-60'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={item.approved}
                            onChange={(e) =>
                              updateExtractedItem(item.id, { approved: e.target.checked })
                            }
                            className="mt-1 rounded border-slate-300 text-indigo-600"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-slate-900">
                                {item.normalizedSkill}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                (matched from &ldquo;{item.rawSkill}&rdquo;)
                              </span>
                              <Badge variant="blue">
                                Confidence: {Math.round(item.confidence * 100)}%
                              </Badge>
                              <Badge variant="neutral">{item.evidenceSource}</Badge>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">
                              Original phrase: <span className="italic">&ldquo;{item.originalPhrase}&rdquo;</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] text-slate-500">Proficiency:</span>
                          <select
                            value={item.estimatedProficiency || ''}
                            onChange={(e) =>
                              updateExtractedItem(item.id, {
                                estimatedProficiency: e.target.value || null,
                              })
                            }
                            className={`px-2.5 py-1.5 text-xs bg-white border rounded-lg ${
                              !item.estimatedProficiency ? 'border-amber-400 text-amber-900' : 'border-slate-300'
                            }`}
                          >
                            <option value="">Select proficiency...</option>
                            {PROFICIENCY_LEVELS.map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                          {!item.estimatedProficiency && (
                            <Badge variant="amber">Unspecified in text</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* TAB 2: Normalization & Taxonomy */}
      {activeTab === 'normalization' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">Live Normalization Tester</h2>
            <p className="text-xs text-slate-500">
              Test how raw CV strings map to canonical skills without creating duplicates.
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Raw Skill String</label>
              <input
                type="text"
                value={rawTest}
                onChange={(e) => setRawTest(e.target.value)}
                placeholder="e.g. React.js, Python Programming, Postgre SQL"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['ReactJS', 'React.js', 'Python Programming', 'Postgre SQL', 'Time Series', 'ML'].map(
                (sample) => (
                  <button
                    key={sample}
                    onClick={() => setRawTest(sample)}
                    className="px-2 py-1 text-[11px] rounded bg-slate-100 hover:bg-indigo-50 text-slate-700"
                  >
                    {sample}
                  </button>
                )
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Canonical Skill:</span>
                <span className="font-bold text-indigo-700">{normResult.canonical || '—'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Taxonomy Match:</span>
                <Badge variant={normResult.matched ? 'emerald' : 'amber'}>
                  {normResult.matched ? 'Exact / Synonym Match' : 'Unmapped Custom'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Category:</span>
                <span className="text-slate-700">{normResult.category}</span>
              </div>
            </div>

            <form onSubmit={handleAddAlias} className="pt-3 border-t border-slate-200 space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-900">Register New Synonym</h3>
              <select
                value={aliasTarget}
                onChange={(e) => setAliasTarget(e.target.value)}
                className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              >
                {taxonomy.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newAliasInput}
                  onChange={(e) => setNewAliasInput(e.target.value)}
                  placeholder="New alias (e.g. pgvector)"
                  className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            </form>
          </Card>

          <Card className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">
              Canonical Skill Taxonomy ({taxonomy.length} Skills)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[540px] overflow-y-auto pr-1">
              {taxonomy.map((t) => (
                <div key={t.name} className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/40">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900">{t.name}</span>
                    <Badge variant="neutral">{t.category}</Badge>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1.5">
                    <span className="font-medium text-slate-600">Synonyms:</span>{' '}
                    {(t.synonyms || []).slice(0, 5).join(', ')}
                  </div>
                  <div className="text-[11px] text-indigo-700 mt-1">
                    <span className="font-medium">Adjacent:</span> {(t.adjacent || []).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 3: Success Metrics & Validation */}
      {activeTab === 'metrics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Target className="w-4 h-4 text-indigo-600" />
                Internal Fill Rate
              </div>
              <div className="text-3xl font-bold text-slate-900 mt-2 tabular-nums">
                {successMetrics.internalFillRate}%
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                {successMetrics.internallyFillableRoles} fillable roles / {successMetrics.totalRoles} total project roles across Nimbus Retail.
              </p>
            </Card>

            <Card>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Hidden Talent Rate
              </div>
              <div className="text-3xl font-bold text-slate-900 mt-2 tabular-nums">
                {successMetrics.hiddenTalentRate}%
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                {successMetrics.hiddenTalentRecommended} non-obvious title candidates out of{' '}
                {successMetrics.totalRecommendedCandidates} top eligible recommendations.
              </p>
            </Card>

            <Card>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Top-3 Hit Rate (Synthetic Benchmark)
              </div>
              <div className="text-3xl font-bold text-slate-900 mt-2 tabular-nums">
                {successMetrics.matchQuality}%
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                {successMetrics.top3HitCount} / {successMetrics.totalTestCases} test cases passed. Disclosed synthetic validation set (not independent field validation).
              </p>
            </Card>
          </div>

          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Deterministic Validation Dataset — Top-3 Evaluation ({successMetrics.totalTestCases} Test Cases)
                </h2>
                <p className="text-xs text-slate-500">
                  Compares live engine top-3 eligible recommendations against expected benchmark rankings and mandatory availability gates.
                </p>
              </div>
              <Badge variant="amber">Synthetic Benchmark Only</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pr-3">Case</th>
                    <th className="py-2.5 px-3">Role &amp; Check</th>
                    <th className="py-2.5 px-3">Expected Top Candidates</th>
                    <th className="py-2.5 px-3">Actual Top-3 Recommendations</th>
                    <th className="py-2.5 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {successMetrics.validationResults.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-3 font-mono text-slate-500">{v.id}</td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-slate-900">{v.roleTitle}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{v.notes}</div>
                      </td>
                      <td className="py-3 px-3 font-medium text-slate-800">
                        {(v.expectedNames || v.expectedTopIds).join(', ')}
                      </td>
                      <td className="py-3 px-3 font-medium text-indigo-700">
                        {(v.actualTop3 || []).join(' • ') || 'None'}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <Badge variant={v.passed ? 'emerald' : 'rose'}>
                          {v.passed ? 'TOP-3 HIT' : 'MISS'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
