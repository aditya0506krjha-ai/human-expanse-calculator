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
      <div className="fixed bottom-4 right-4 z-40 max-w-sm w-[calc(100vw-2rem)] bg-white text-[#292524] rounded-[24px] border border-[#EAE7E1] shadow-[0_14px_34px_-6px_rgba(41,37,36,0.14)] p-4">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8F3E39] uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-[#F29C96]" />
            Demo Step {current.step} / {DEMO_STEPS.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDemoModalOpen(true)}
              className="text-[11px] text-[#78716C] hover:text-[#292524] underline"
            >
              All Steps
            </button>
            <button
              onClick={() => setDockVisible(false)}
              className="text-[#78716C] hover:text-[#292524] p-0.5"
              aria-label="Hide demo dock"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="text-xs font-semibold text-[#292524]">{current.title}</div>
        <p className="text-[11px] text-[#78716C] mt-1 leading-snug">{current.summary}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={() => handleStepTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            className="px-3 py-1 text-[11px] rounded-full bg-[#F6F4EF] border border-[#EAE7E1] text-[#292524] hover:bg-[#E8EFE8] disabled:opacity-40"
          >
            Prev
          </button>
          <div className="flex gap-1">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => handleStepTo(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === activeIdx ? 'bg-[#F29C96]' : idx < activeIdx ? 'bg-[#6B8F71]' : 'bg-[#EAE7E1]'
                }`}
                title={`Step ${s.step}: ${s.title}`}
              />
            ))}
          </div>
          {activeIdx < DEMO_STEPS.length - 1 ? (
            <button
              onClick={() => handleStepTo(activeIdx + 1)}
              className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold rounded-full bg-[#FFB7B2] hover:bg-[#FFA49E] text-[#292524] transition-colors"
            >
              Next ({activeIdx + 2})
              <ArrowRight className="w-3 h-3" />
            </button>
          ) : (
            <button
              onClick={() => setDockVisible(false)}
              className="px-3 py-1 text-[11px] font-semibold rounded-full bg-[#E8EFE8] text-[#2D5A39] hover:bg-[#D5E3D6]"
            >
              Finish Demo
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#292524]/30 backdrop-blur-xs p-4">
      <div className="bg-white rounded-[28px] border border-[#EAE7E1] shadow-[0_24px_56px_-12px_rgba(41,37,36,0.18)] max-w-2xl w-full overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#FDFCF8] text-[#292524] border-b border-[#EAE7E1]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-2xl bg-[#FFF0EE] border border-[#FFB7B2]">
              <Compass className="w-4 h-4 text-[#8F3E39]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Nimbus Retail — 5-Minute Guided Demo (8 Steps)</h2>
              <p className="text-xs text-[#78716C]">Demand Forecasting Dashboard • 60-Employee Workforce</p>
            </div>
          </div>
          <button
            onClick={() => setDemoModalOpen(false)}
            className="p-1.5 rounded-full text-[#78716C] hover:text-[#292524] hover:bg-[#F6F4EF] transition-colors"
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
                    ? 'bg-[#F29C96]'
                    : idx < activeIdx
                    ? 'bg-[#6B8F71]'
                    : 'bg-[#EAE7E1] hover:bg-[#D7D2C8]'
                }`}
                title={`Step ${s.step}: ${s.title}`}
              />
            ))}
          </div>

          <div className="bg-linear-to-br from-[#E8EFE8]/70 via-[#EFEDF4]/60 to-[#FFF0EE]/50 border border-[#EAE7E1] rounded-[22px] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8F3E39] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Step {current.step} of {DEMO_STEPS.length}
            </div>
            <h3 className="text-lg font-semibold text-[#292524] mt-1">{current.title}</h3>
            <p className="text-sm text-[#78716C] mt-2 leading-relaxed">{current.summary}</p>
          </div>

          <div className="mt-5 space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl border text-xs flex items-center justify-between transition-colors ${
                  idx === activeIdx
                    ? 'border-[#FFB7B2] bg-[#FFF0EE]/60 text-[#292524] font-medium'
                    : 'border-[#EAE7E1] bg-[#FDFCF8] hover:bg-[#E8EFE8]/40 text-[#78716C]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                      idx < activeIdx
                        ? 'bg-[#E8EFE8] text-[#2D5A39]'
                        : idx === activeIdx
                        ? 'bg-[#FFB7B2] text-[#292524]'
                        : 'bg-[#F3F0EA] text-[#78716C]'
                    }`}
                  >
                    {idx < activeIdx ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.step}
                  </span>
                  {s.title}
                </span>
                <span className="text-[11px] text-[#78716C]">{s.route}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FDFCF8] border-t border-[#EAE7E1] flex items-center justify-between">
          <button
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            disabled={activeIdx === 0}
            className="px-4 py-2 text-xs font-medium text-[#78716C] hover:text-[#292524] disabled:opacity-40"
          >
            Previous
          </button>
          <div className="flex items-center gap-2.5">
            {activeIdx < DEMO_STEPS.length - 1 && (
              <button
                onClick={() => setActiveIdx((i) => Math.min(DEMO_STEPS.length - 1, i + 1))}
                className="px-4 py-2 text-xs font-medium rounded-full border border-[#EAE7E1] bg-white text-[#292524] hover:bg-[#F6F4EF]"
              >
                Next Step
              </button>
            )}
            <button
              onClick={handleGo}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-full bg-[#FFB7B2] text-[#292524] hover:bg-[#FFA49E] transition-colors"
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
