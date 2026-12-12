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
import { Badge, Card, PageHeader } from '../components/ui/DesignSystem';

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

  const [inputText, setInputText] = useState(SAMPLE_SNIPPETS[0].text);
  const [sourceType, setSourceType] = useState('Work summary');
  const [targetEmployeeId, setTargetEmployeeId] = useState(employees[0]?.id || 'EMP-001');
  const [extracted, setExtracted] = useState([]);
  const [engineUsed, setEngineUsed] = useState('');
  const [committedMsg, setCommittedMsg] = useState('');
  const [commitError, setCommitError] = useState('');

  const [rawTest, setRawTest] = useState('Postgre SQL');
  const [aliasTarget, setAliasTarget] = useState(taxonomy[0]?.name || 'React');
  const [newAliasInput, setNewAliasInput] = useState('');

  const normResult = normalizeSkillName(rawTest, taxonomy);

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

  const inputCls =
    'w-full px-3.5 py-2 text-xs bg-[#FDFCF8] text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-2xl focus:outline-none focus:bg-white focus:border-[#B9CEBA]';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="extraction, taxonomy & validation"
        title="Skill Intelligence & Validation"
        subtitle="Extract skills from unstructured work summaries, normalize synonyms against the canonical taxonomy, and inspect Match Quality benchmarks."
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#EAE7E1] pb-3.5">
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
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#E8EFE8] text-[#292524] border border-[#D0DFD1]'
                  : 'bg-white border border-[#EAE7E1] text-[#78716C] hover:text-[#292524] hover:bg-[#F7F5EF]'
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
                <h2 className="text-base font-semibold text-[#292524]">
                  Evidence-Grounded Skill Extraction
                </h2>
                <p className="text-xs text-[#78716C]">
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
                      setCommitError('');
                    }}
                    className="px-3 py-1.5 text-[11px] font-medium rounded-full border border-[#EAE7E1] bg-[#FDFCF8] hover:bg-[#EFEDF4] text-[#292524] transition-colors"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">
                  Target Employee Profile
                </label>
                <select
                  value={targetEmployeeId}
                  onChange={(e) => setTargetEmployeeId(e.target.value)}
                  className={inputCls}
                >
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.id} — {e.name} ({e.title})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#292524] mb-1">
                  Evidence Source Type
                </label>
                <select
                  value={sourceType}
                  onChange={(e) => setSourceType(e.target.value)}
                  className={inputCls}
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
              className="w-full p-4 text-sm bg-[#FDFCF8] text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-[20px] focus:outline-none focus:bg-white focus:border-[#B9CEBA]"
            />

            <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
              <span className="text-[11px] text-[#78716C]">
                Runs server-side Gemini proxy when configured, or deterministic taxonomy extraction locally.
              </span>
              <button
                onClick={handleExtract}
                disabled={!inputText.trim()}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] disabled:opacity-50 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Extract &amp; Normalize Skills
              </button>
            </div>

            {committedMsg && (
              <div className="mt-4 p-3.5 rounded-2xl bg-[#E8EFE8] border border-[#C5DBC7] text-xs text-[#2D5A39] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {committedMsg}
              </div>
            )}

            {extracted.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#EAE7E1] space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#292524]">
                      Review Extracted Skills ({extracted.length})
                    </span>
                    <Badge variant="indigo">{engineUsed}</Badge>
                  </div>
                  <button
                    onClick={handleCommitSkills}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve &amp; Add Selected to Profile
                  </button>
                </div>

                {commitError && (
                  <div className="p-3.5 rounded-2xl bg-[#FDECEA] border border-[#F6C8C4] text-xs text-[#963A35]">
                    {commitError}
                  </div>
                )}

                <div className="space-y-2.5">
                  {extracted.map((item) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-[20px] border transition-opacity ${
                        item.approved
                          ? 'border-[#DCD7EA] bg-[#EFEDF4]/55'
                          : 'border-[#EAE7E1] bg-[#FDFCF8] opacity-60'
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
                            className="mt-1 accent-[#6B8F71]"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-[#292524]">
                                {item.normalizedSkill}
                              </span>
                              <span className="text-[11px] text-[#78716C]">
                                (matched from &ldquo;{item.rawSkill}&rdquo;)
                              </span>
                              <Badge variant="blue">
                                Confidence: {Math.round(item.confidence * 100)}%
                              </Badge>
                              <Badge variant="neutral">{item.evidenceSource}</Badge>
                            </div>
                            <p className="text-xs text-[#78716C] mt-1">
                              Original phrase: <span className="italic">&ldquo;{item.originalPhrase}&rdquo;</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] text-[#78716C]">Proficiency:</span>
                          <select
                            value={item.estimatedProficiency || ''}
                            onChange={(e) =>
                              updateExtractedItem(item.id, {
                                estimatedProficiency: e.target.value || null,
                              })
                            }
                            className={`px-3 py-1.5 text-xs bg-white border rounded-full ${
                              !item.estimatedProficiency
                                ? 'border-[#EFE0C5] text-[#85581C]'
                                : 'border-[#EAE7E1] text-[#292524]'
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
            <h2 className="text-base font-semibold text-[#292524]">Live Normalization Tester</h2>
            <p className="text-xs text-[#78716C]">
              Test how raw CV strings map to canonical skills without creating duplicates.
            </p>
            <div>
              <label className="block text-xs font-medium text-[#292524] mb-1">Raw Skill String</label>
              <input
                type="text"
                value={rawTest}
                onChange={(e) => setRawTest(e.target.value)}
                placeholder="e.g. React.js, Python Programming, Postgre SQL"
                className={inputCls}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['ReactJS', 'React.js', 'Python Programming', 'Postgre SQL', 'Time Series', 'ML'].map(
                (sample) => (
                  <button
                    key={sample}
                    onClick={() => setRawTest(sample)}
                    className="px-2.5 py-1 text-[11px] rounded-full bg-[#F6F4EF] hover:bg-[#E8EFE8] text-[#292524] border border-[#EAE7E1] transition-colors"
                  >
                    {sample}
                  </button>
                )
              )}
            </div>

            <div className="p-4 rounded-[20px] bg-[#E8EFE8]/55 border border-[#D0DFD1] space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#78716C]">Canonical Skill:</span>
                <span className="font-bold text-[#2D5A39]">{normResult.canonical || '—'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#78716C]">Taxonomy Match:</span>
                <Badge variant={normResult.matched ? 'emerald' : 'amber'}>
                  {normResult.matched ? 'Exact / Synonym Match' : 'Unmapped Custom'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#78716C]">Category:</span>
                <span className="text-[#292524]">{normResult.category}</span>
              </div>
            </div>

            <form onSubmit={handleAddAlias} className="pt-3 border-t border-[#EAE7E1] space-y-2.5">
              <h3 className="text-xs font-semibold text-[#292524]">Register New Synonym</h3>
              <select
                value={aliasTarget}
                onChange={(e) => setAliasTarget(e.target.value)}
                className={inputCls}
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
                  className={`flex-1 ${inputCls}`}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-4 py-1.5 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            </form>
          </Card>

          <Card className="lg:col-span-2">
            <h2 className="text-base font-semibold text-[#292524] mb-3">
              Canonical Skill Taxonomy ({taxonomy.length} Skills)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[540px] overflow-y-auto pr-1">
              {taxonomy.map((t, idx) => (
                <div
                  key={t.name}
                  className={`p-3.5 rounded-[20px] border border-[#EAE7E1] ${
                    idx % 2 === 0 ? 'bg-[#FDFCF8]' : 'bg-[#EFEDF4]/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#292524]">{t.name}</span>
                    <Badge variant={idx % 2 === 0 ? 'blue' : 'indigo'}>{t.category}</Badge>
                  </div>
                  <div className="text-[11px] text-[#78716C] mt-1.5">
                    <span className="font-medium text-[#292524]">Synonyms:</span>{' '}
                    {(t.synonyms || []).slice(0, 5).join(', ')}
                  </div>
                  <div className="text-[11px] text-[#35523C] mt-1">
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
            <Card className="bg-linear-to-br from-[#EFEDF4] to-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                <Target className="w-4 h-4 text-[#5B4F82]" />
                Internal Fill Rate
              </div>
              <div className="text-3xl font-semibold text-[#292524] mt-2 tabular-nums">
                {successMetrics.internalFillRate}%
              </div>
              <p className="text-xs text-[#78716C] mt-1.5">
                {successMetrics.internallyFillableRoles} fillable roles / {successMetrics.totalRoles} total project roles across Nimbus Retail.
              </p>
            </Card>

            <Card className="bg-linear-to-br from-[#FFF1EE] to-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                <Sparkles className="w-4 h-4 text-[#96423D]" />
                Hidden Talent Rate
              </div>
              <div className="text-3xl font-semibold text-[#292524] mt-2 tabular-nums">
                {successMetrics.hiddenTalentRate}%
              </div>
              <p className="text-xs text-[#78716C] mt-1.5">
                {successMetrics.hiddenTalentRecommended} non-obvious title candidates out of{' '}
                {successMetrics.totalRecommendedCandidates} top eligible recommendations.
              </p>
            </Card>

            <Card className="bg-linear-to-br from-[#E8EFE8] to-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                <ShieldCheck className="w-4 h-4 text-[#2D5A39]" />
                Top-3 Hit Rate (Synthetic Benchmark)
              </div>
              <div className="text-3xl font-semibold text-[#2D5A39] mt-2 tabular-nums">
                {successMetrics.matchQuality}%
              </div>
              <p className="text-xs text-[#78716C] mt-1.5">
                {successMetrics.top3HitCount} / {successMetrics.totalTestCases} test cases passed. Disclosed synthetic validation set (not independent field validation).
              </p>
            </Card>
          </div>

          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-base font-semibold text-[#292524]">
                  Deterministic Validation Dataset — Top-3 Evaluation ({successMetrics.totalTestCases} Test Cases)
                </h2>
                <p className="text-xs text-[#78716C]">
                  Compares live engine top-3 eligible recommendations against expected benchmark rankings and mandatory availability gates.
                </p>
              </div>
              <Badge variant="amber">Synthetic Benchmark Only</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#EAE7E1] text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                    <th className="py-3 pr-3">Case</th>
                    <th className="py-3 px-3">Role &amp; Check</th>
                    <th className="py-3 px-3">Expected Top Candidates</th>
                    <th className="py-3 px-3">Actual Top-3 Recommendations</th>
                    <th className="py-3 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE7E1]">
                  {successMetrics.validationResults.map((v) => (
                    <tr key={v.id} className="hover:bg-[#FDFCF8] transition-colors">
                      <td className="py-3.5 pr-3 font-mono text-[#78716C]">{v.id}</td>
                      <td className="py-3.5 px-3">
                        <div className="font-semibold text-[#292524]">{v.roleTitle}</div>
                        <div className="text-[11px] text-[#78716C] mt-0.5">{v.notes}</div>
                      </td>
                      <td className="py-3.5 px-3 font-medium text-[#292524]">
                        {(v.expectedNames || v.expectedTopIds).join(', ')}
                      </td>
                      <td className="py-3.5 px-3 font-medium text-[#4E4570]">
                        {(v.actualTop3 || []).join(' • ') || 'None'}
                      </td>
                      <td className="py-3.5 pl-3 text-right">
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
