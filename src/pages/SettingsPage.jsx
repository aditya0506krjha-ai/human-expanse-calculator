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
        kicker="responsible talent intelligence"
        title="Trust, Governance & Methodology"
        subtitle="Configure matching weights, inspect responsible data commitments, review scoring methodology, and verify honest mocked-vs-functional disclosures."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matching Engine Weights */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#5B4F82]" />
              <h2 className="text-base font-semibold text-[#292524]">
                Matching Engine Scoring Weights
              </h2>
            </div>
            <button
              onClick={() => setScoringWeights(DEFAULT_SCORING_WEIGHTS)}
              className="text-xs font-medium text-[#5B4F82] hover:underline"
            >
              Restore Defaults
            </button>
          </div>
          <p className="text-xs text-[#78716C]">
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
                <div className="flex justify-between text-xs font-medium text-[#292524] mb-1">
                  <span>{item.label}</span>
                  <span className="text-[#4E4570] tabular-nums">{scoringWeights[item.key]}%</span>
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
                  className="w-full accent-[#8E84B8]"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* System Status & Reset */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#35523C]" />
            <h2 className="text-base font-semibold text-[#292524]">Environment &amp; Demo State</h2>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FDFCF8] border border-[#EAE7E1]">
              <span className="text-[#78716C]">Organization Tenant</span>
              <span className="font-semibold text-[#292524]">{organizationName}</span>
            </div>
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FDFCF8] border border-[#EAE7E1]">
              <span className="text-[#78716C]">Persistence Backend</span>
              <Badge variant="emerald">{storageMode}</Badge>
            </div>
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FDFCF8] border border-[#EAE7E1]">
              <span className="text-[#78716C]">Extraction &amp; Requirement AI</span>
              <Badge variant="indigo">Deterministic Local Engine (Gemini Proxy Optional)</Badge>
            </div>
          </div>

          <div className="pt-2 border-t border-[#EAE7E1]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#292524]">Reset Demo Workspace</div>
                <div className="text-[11px] text-[#78716C]">
                  Restores all 60 Nimbus Retail employees, projects, and approvals to initial state.
                </div>
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border border-[#FFB7B2] bg-[#FFF0EE] text-[#8F3E39] hover:bg-[#FFB7B2]/55 shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
            </div>
            {resetDone && (
              <div className="mt-3 p-3 rounded-2xl bg-[#E8EFE8] border border-[#C5DBC7] text-xs text-[#2D5A39] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Demo dataset restored cleanly.
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Trust & Governance Commitments */}
      <Card className="bg-linear-to-b from-[#E8EFE8]/45 to-white">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#2D5A39]" />
            <h2 className="text-base font-semibold text-[#292524]">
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
              className="p-3.5 rounded-[20px] bg-white border border-[#EAE7E1] flex items-start gap-2.5 text-[#292524]"
            >
              <ShieldCheck className="w-4 h-4 text-[#2D5A39] shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Methodology Panel & Mocked vs Functional Disclosure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="space-y-3 bg-linear-to-b from-[#EFEDF4]/45 to-white">
          <div className="flex items-center gap-2 mb-1">
            <BookOpenCheck className="w-4 h-4 text-[#5B4F82]" />
            <h2 className="text-base font-semibold text-[#292524]">Core Methodology Panel</h2>
          </div>
          <div className="space-y-2.5">
            {METHODOLOGY_ITEMS.map((m) => (
              <div key={m.title} className="p-3.5 rounded-[20px] bg-white border border-[#EAE7E1] text-xs">
                <div className="font-semibold text-[#292524]">{m.title}</div>
                <p className="text-[#78716C] mt-1 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <FileSpreadsheet className="w-4 h-4 text-[#8F3E39]" />
            <div>
              <h2 className="text-base font-semibold text-[#292524]">
                Demo Methodology &amp; Data Sources
              </h2>
              <p className="text-xs text-[#78716C]">
                Transparent disclosure of functional logic vs. synthetic demo datasets.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#EAE7E1] text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  <th className="py-2.5 pr-3">Component</th>
                  <th className="py-2.5 pl-3">Implementation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7E1]">
                {DISCLOSURE_ROWS.map(([comp, impl]) => (
                  <tr key={comp} className="hover:bg-[#FDFCF8] transition-colors">
                    <td className="py-3 pr-3 font-semibold text-[#292524] whitespace-nowrap">{comp}</td>
                    <td className="py-3 pl-3 text-[#78716C]">{impl}</td>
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
