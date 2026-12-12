# Human Capital Exchange (HCX) — Nimbus Retail

**HackNova 2026 | Track 2 | AI-Powered Workforce Intelligence Platform**

Human Capital Exchange (HCX) helps enterprises discover verified internal skills, surface hidden talent outside traditional job titles, enforce mandatory availability & proficiency gates, quantify portfolio skill gaps, and decide whether to **Train**, **Move**, or **Hire**.

## Quick Start (Zero-Config Local Demo)

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

> **Note:** No API keys are required to run the full application. HCX runs out-of-the-box with 60 synthetic Nimbus Retail employee profiles, deterministic skill normalization/extraction, explainable matching, and `localStorage` persistence.

## Architecture & Modules

- **Overview Dashboard (`/`)**: Live workforce metrics calculated from the underlying 60-employee dataset, skill distribution, department coverage, project staffing readiness, and hidden-talent highlights.
- **Employee Skill Profiles (`/employees`, `/employees/:id`)**: Searchable directory of 60 Nimbus Retail employees across 8 departments with evidence-backed skill inventories (`Previous project`, `Manager review`, `Work summary`, `Certificate`, `Employee self-report`).
- **Project Requirement Intake (`/projects`)**: Plain-English project brief parser (including the Nimbus Retail *Demand Forecasting Dashboard* preset) with editable roles, canonical skills, proficiency floors, and availability gates.
- **Explainable Talent Matching Engine (`/matching`)**: Configurable weighted scoring (`35%` Proficiency, `30%` Evidence, `20%` Availability, `15%` Experience) with separate mandatory hard-constraint gates, hidden-talent detection (e.g. Priya Sharma, Finance Analyst → Time-Series Forecasting Specialist at 91%), and human sign-off.
- **Skill Intelligence & Validation (`/skill-intelligence`)**: Evidence-grounded skill extraction workbench, canonical taxonomy & synonym normalization engine (`ReactJS` → `React`, `Postgre SQL` → `PostgreSQL`), and dynamic Match Quality evaluation against a disclosed synthetic validation benchmark.
- **Gap Analysis (`/gap-analysis`)**: Demand vs. available qualified supply charts, department bottlenecks, and interactive gap drill-downs with adjacent-skill upskilling candidates.
- **Recommendations & ROI (`/recommendations`)**: Actionable `TRAIN` / `MOVE` / `HIRE` plans, interactive ROI calculator (with clearly labeled illustrative assumptions), and authorized work-data integration roadmap.
- **Employee Portal (`/portal`)**: Employee self-service profile review, proficiency correction, evidence submission, learning paths, and internal project interest submission.
- **Settings & Governance (`/settings`)**: Scoring weight sliders, fairness & privacy guardrails, backend status, and 1-click Demo Reset.

## Optional Cloud Deployment (Firebase + Server-Side Gemini)

1. Copy `.env.example` to `.env.local` and configure `VITE_FIREBASE_*` variables if deploying with Firestore persistence.
2. Deploy `functions/index.js` (`hcxAiProxy`) with `GEMINI_API_KEY` set strictly as a server-side secret (never expose `GEMINI_API_KEY` in frontend `VITE_*` variables).
3. Deploy with `firebase deploy`.
