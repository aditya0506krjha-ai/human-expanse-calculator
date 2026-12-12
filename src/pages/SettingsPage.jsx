import React, { useState } from 'react';
import {
  ShieldCheck,
  RotateCcw,
  SlidersHorizontal,
  Database,
  CheckCircle2,
  Lock,
  BookOpenCheck,
  FileSpreadsheet,
} from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { DEFAULT_SCORING_WEIGHTS } from '../engines/matchingEngine';
import { Badge, Card, PageHeader } from '../components/ui/DesignSystem';

const DISCLOSURE_ROWS = [
  ['Employee records', 'Synthetic demo dataset (60 Nimbus Retail employees)'],
  ['Skill evidence', 'Synthetic project histories, work summaries, and certificates'],
  ['Skill extraction', 'Actual deterministic rule-based extraction, with server-side Gemini AI optional'],
  ['Skill normalization', 'Working canonical skill dictionary & alias mapper (32 canonical skills)'],
  ['Candidate matching', 'Deterministic weighted scoring algorithm with separate hard-constraint gates'],
  ['Availability', 'Synthetic availability percentages editable live in UI'],
  ['Gap analysis', 'Calculated dynamically from live employee and project data'],
  ['Train / Move / Hire', 'Rule-based recommendation engine responding to live role deficits'],
  ['Financial savings', 'Illustrative configurable assumptions (not audited company financials)'],
  ['External integrations', 'Architectural roadmap unless Firebase / Gemini credentials are configured'],
];

const METHODOLOGY_ITEMS = [
  {
    title: '1. How Skills Are Extracted',
    detail:
      'Clause-level parser matches canonical skills and synonyms strictly present in pasted text, recording the exact original phrase and estimating proficiency only when concrete action cues exist.',
  },
  {
    title: '2. How Skills Are Normalized',
    detail:
      'Incoming strings (e.g., "ReactJS", "Postgre SQL") are stripped of punctuation/suffix noise and mapped through the canonical taxonomy index so variants never create duplicate skill records.',
  },
  {
    title: '3. How Candidate Scores Are Calculated',
    detail:
      'Candidates are scored deterministically across Proficiency Compatibility (35%), Evidence Reliability (30%, where Previous Project = 1.0 vs. Self-Report = 0.45), Availability (20%), and Relevant Experience (15%).',
  },
  {
    title: '4. How Availability & Hard Constraints Work',
    detail:
      'Mandatory skill floors and minimum availability thresholds (e.g., >=50%) act as separate pass/fail gates. Failing a mandatory gate marks the candidate Ineligible regardless of weighted score.',
  },
  {
    title: '5. How Success Metrics Are Measured',
    detail:
      'Internal Fill Rate and Hidden Talent Rate compute live over active/planned projects; Match Quality measures Top-3 Hit Rate against a disclosed 4-case synthetic validation benchmark.',
  },
];

export default function SettingsPage() {
  const {
    organizationName,
    storageMode,
    scoringWeights,
    setScoringWeights,
    resetDemoData,
  } = useHCX();

  const [resetDone, setResetDone] = useState(false);

  const handleReset = () => {
    resetDemoData();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Trust, Governance & Methodology"
        subtitle="Configure matching weights, inspect responsible data commitments, review scoring methodology, and verify honest mocked-vs-functional disclosures."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matching Engine Weights */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                Matching Engine Scoring Weights
              </h2>
            </div>
            <button
              onClick={() => setScoringWeights(DEFAULT_SCORING_WEIGHTS)}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Restore Defaults
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Controls relative ranking among candidates who pass mandatory skill proficiency and availability gates.
          </p>
          <div className="space-y-3">
            {[
              { key: 'proficiency', label: 'Skill Proficiency Compatibility (Default 35%)' },
              { key: 'evidence', label: 'Evidence Reliability (Default 30%)' },
              { key: 'availability', label: 'Employee Availability (Default 20%)' },
              { key: 'experience', label: 'Relevant Project Experience (Default 15%)' },
            ].map((item) => (
              <div key={item.key}>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>{item.label}</span>
                  <span className="text-indigo-600 tabular-nums">{scoringWeights[item.key]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={scoringWeights[item.key]}
                  onChange={(e) =>
                    setScoringWeights((prev) => ({
                      ...prev,
                      [item.key]: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-indigo-600"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* System Status & Reset */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">Environment &amp; Demo State</h2>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-600">Organization Tenant</span>
              <span className="font-semibold text-slate-900">{organizationName}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-600">Persistence Backend</span>
              <Badge variant="emerald">{storageMode}</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-600">Extraction &amp; Requirement AI</span>
              <Badge variant="blue">Deterministic Local Engine (Gemini Proxy Optional)</Badge>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-900">Reset Demo Workspace</div>
                <div className="text-[11px] text-slate-500">
                  Restores all 60 Nimbus Retail employees, projects, and approvals to initial state.
                </div>
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
            </div>
            {resetDone && (
              <div className="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Demo dataset restored cleanly.
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Trust & Governance Commitments */}
      <Card>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Trust &amp; Governance — Responsible Use of Data
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="emerald">Verified Evidence (1.0)</Badge>
            <Badge variant="blue">Manager-Reviewed (0.9)</Badge>
            <Badge variant="amber">Self-Reported (0.45)</Badge>
            <Badge variant="violet">Inferred • Needs Confirmation (0.35)</Badge>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            'Synthetic data only in the hackathon demo (60 Nimbus Retail employees; zero real PII).',
            'Evidence attached to every skill; unsupported assumptions are never presented as verified facts.',
            'Employees have direct access to their own profile in the Employee Portal to review and correct inaccuracies.',
            'Zero protected attributes (gender, age, religion, caste, disability, or proxies) stored or used in matching.',
            'No private-message analysis and no employee surveillance or activity tracking.',
            'No automated employment decisions: human approval is mandatory before any project assignment.',
          ].map((rule, i) => (
            <div
              key={i}
              className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-200/70 flex items-start gap-2.5 text-slate-700"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Methodology Panel & Mocked vs Functional Disclosure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <BookOpenCheck className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">Core Methodology Panel</h2>
          </div>
          <div className="space-y-2.5">
            {METHODOLOGY_ITEMS.map((m) => (
              <div key={m.title} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <div className="font-semibold text-slate-900">{m.title}</div>
                <p className="text-slate-600 mt-1 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Demo Methodology &amp; Data Sources
              </h2>
              <p className="text-xs text-slate-500">
                Transparent disclosure of functional logic vs. synthetic demo datasets.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-2 pr-3">Component</th>
                  <th className="py-2 pl-3">Implementation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DISCLOSURE_ROWS.map(([comp, impl]) => (
                  <tr key={comp} className="hover:bg-slate-50/70">
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 whitespace-nowrap">{comp}</td>
                    <td className="py-2.5 pl-3 text-slate-600">{impl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
