import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, CheckCircle2, Sparkles, Compass } from 'lucide-react';
import { useHCX } from '../../context/HCXContext';

const DEMO_STEPS = [
  {
    step: 1,
    title: 'Introduce Nimbus Retail & Its 60 Employees',
    summary:
      'Review live workforce intelligence across 60 synthetic Nimbus Retail employees, 8 departments, verified vs. self-reported skill inventories, and active project readiness.',
    route: '/',
    cta: 'Open Overview Dashboard',
  },
  {
    step: 2,
    title: 'Enter the Demand Forecasting Project',
    summary:
      'Open Project Requirement Intake and load the plain-English Demand Forecasting Dashboard brief (initially planning 2 external contractors, 2-week start window).',
    route: '/projects',
    cta: 'Open Project Intake',
  },
  {
    step: 3,
    title: 'Extract & Approve Structured Requirements',
    summary:
      'HCX parses the brief into 4 roles (Data Engineer, Time-Series Forecasting Specialist, Frontend Developer, Retail Domain Specialist) with normalized canonical skills and availability constraints.',
    route: '/projects',
    cta: 'Inspect Extracted Requirements',
  },
  {
    step: 4,
    title: 'Show Internal Candidate Rankings & Hard Constraints',
    summary:
      'Run the deterministic matching engine (35% proficiency, 30% evidence, 20% availability, 15% experience). Observe how unavailable employees (10% avail) are explicitly gated as ineligible.',
    route: '/matching',
    cta: 'Open Talent Matching',
  },
  {
    step: 5,
    title: 'Reveal the Finance Analyst as Hidden Talent',
    summary:
      'Priya Sharma (Finance Analyst) ranks #1 eligible for Time-Series Forecasting Specialist at 90% via verified quarterly demand forecasting project evidence & 80% availability.',
    route: '/employees/EMP-001',
    cta: 'Inspect Priya Sharma Profile',
  },
  {
    step: 6,
    title: 'Show Remaining Workforce Skill Gaps',
    summary:
      'Inspect Demand vs. Available Qualified Supply across Nimbus Retail projects to isolate missing skills (e.g. Cloud Infrastructure) and adjacent upskilling pools.',
    route: '/gap-analysis',
    cta: 'Open Gap Analysis',
  },
  {
    step: 7,
    title: 'Display Train / Move / Hire Recommendations',
    summary:
      'Review evidence-backed MOVE, TRAIN, and HIRE recommendations with employees considered, illustrative timelines, and confidence limitations.',
    route: '/recommendations',
    cta: 'Open Recommendations',
  },
  {
    step: 8,
    title: 'Final Internal Fill Rate & Hiring Savings',
    summary:
      'Confirm the final staffing outcome on Demand Forecasting Dashboard (4/4 roles fillable internally vs. 2 planned contractors) and model enterprise ROI & Trust disclosures.',
    route: '/matching',
    cta: 'View Final Outcome',
  },
];

export default function NimbusDemoWalkthrough() {
  const { demoModalOpen, setDemoModalOpen } = useHCX();
  const [activeIdx, setActiveIdx] = useState(0);
  const [dockVisible, setDockVisible] = useState(false);
  const navigate = useNavigate();

  const current = DEMO_STEPS[activeIdx];

  const handleGo = () => {
    navigate(current.route);
    setDemoModalOpen(false);
    setDockVisible(true);
  };

  const handleStepTo = (nextIdx) => {
    const clamped = Math.max(0, Math.min(DEMO_STEPS.length - 1, nextIdx));
    setActiveIdx(clamped);
    navigate(DEMO_STEPS[clamped].route);
  };

  if (!demoModalOpen && !dockVisible) return null;

  if (!demoModalOpen && dockVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-40 max-w-sm w-[calc(100vw-2rem)] bg-slate-900 text-white rounded-xl border border-slate-700 shadow-2xl p-3.5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-300 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            Demo Step {current.step} / {DEMO_STEPS.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDemoModalOpen(true)}
              className="text-[11px] text-slate-300 hover:text-white underline"
            >
              All Steps
            </button>
            <button
              onClick={() => setDockVisible(false)}
              className="text-slate-400 hover:text-white p-0.5"
              aria-label="Hide demo dock"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="text-xs font-semibold text-white">{current.title}</div>
        <p className="text-[11px] text-slate-300 mt-1 leading-snug">{current.summary}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={() => handleStepTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            className="px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            Prev
          </button>
          <div className="flex gap-1">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => handleStepTo(idx)}
                className={`w-2 h-2 rounded-full ${
                  idx === activeIdx ? 'bg-indigo-400' : idx < activeIdx ? 'bg-emerald-400' : 'bg-slate-600'
                }`}
                title={`Step ${s.step}: ${s.title}`}
              />
            ))}
          </div>
          {activeIdx < DEMO_STEPS.length - 1 ? (
            <button
              onClick={() => handleStepTo(activeIdx + 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded bg-indigo-600 hover:bg-indigo-500"
            >
              Next ({activeIdx + 2})
              <ArrowRight className="w-3 h-3" />
            </button>
          ) : (
            <button
              onClick={() => setDockVisible(false)}
              className="px-2.5 py-1 text-[11px] font-semibold rounded bg-emerald-600 hover:bg-emerald-500"
            >
              Finish Demo
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-indigo-400" />
            <div>
              <h2 className="text-sm font-semibold">Nimbus Retail — 5-Minute Guided Demo (8 Steps)</h2>
              <p className="text-xs text-slate-400">Demand Forecasting Dashboard • 60-Employee Workforce</p>
            </div>
          </div>
          <button
            onClick={() => setDemoModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close demo guide"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-8 gap-1.5 mb-6">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-colors ${
                  idx === activeIdx
                    ? 'bg-indigo-600'
                    : idx < activeIdx
                    ? 'bg-emerald-500'
                    : 'bg-slate-200 hover:bg-slate-300'
                }`}
                title={`Step ${s.step}: ${s.title}`}
              />
            ))}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Step {current.step} of {DEMO_STEPS.length}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mt-1">{current.title}</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{current.summary}</p>
          </div>

          <div className="mt-5 space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left px-3.5 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${
                  idx === activeIdx
                    ? 'border-indigo-300 bg-indigo-50/70 text-indigo-950 font-medium'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                      idx < activeIdx
                        ? 'bg-emerald-100 text-emerald-700'
                        : idx === activeIdx
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {idx < activeIdx ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.step}
                  </span>
                  {s.title}
                </span>
                <span className="text-[11px] text-slate-400">{s.route}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            disabled={activeIdx === 0}
            className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 disabled:opacity-40"
          >
            Previous
          </button>
          <div className="flex items-center gap-2.5">
            {activeIdx < DEMO_STEPS.length - 1 && (
              <button
                onClick={() => setActiveIdx((i) => Math.min(DEMO_STEPS.length - 1, i + 1))}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              >
                Next Step
              </button>
            )}
            <button
              onClick={handleGo}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs"
            >
              {current.cta}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
