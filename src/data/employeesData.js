// 60 Realistic Synthetic Employee Profiles for Nimbus Retail
// Strictly excludes protected characteristics (gender, age, religion, caste, disability, or proxies).

const skill = (name, proficiency, evidenceType, evidenceText, verified = true, date = '2026-08-15') => ({
  name,
  proficiency,
  evidenceType,
  evidenceText,
  verified,
  date,
});

const FLAGSHIP_EMPLOYEES = [
  {
    id: 'EMP-001',
    name: 'Priya Sharma',
    title: 'Finance Analyst',
    department: 'Finance',
    experienceYears: 5,
    currentAllocation: 'FP&A Quarterly Reporting (20%)',
    availabilityPct: 80,
    location: 'Bengaluru Hub',
    projectHistory: [
      { project: 'Q2 Seasonal Demand Forecasting Pilot', role: 'Quantitative Contributor', duration: '3 months', outcome: 'Reduced SKU forecast error by 14% across regional stores' },
      { project: 'Finance Reporting Automation', role: 'Analyst Lead', duration: '4 months', outcome: 'Automated monthly P&L variance consolidation in Python & SQL' },
    ],
    skills: [
      skill('Excel', 'Expert', 'Manager review', 'Built automated multi-region financial sensitivity workbooks.', true, '2026-09-10'),
      skill('Python', 'Advanced', 'Work summary', 'Automated monthly financial reporting.', true, '2026-10-02'),
      skill('SQL', 'Intermediate', 'Work summary', 'Built reporting queries for finance operations.', true, '2026-08-22'),
      skill('Time-Series Forecasting', 'Advanced', 'Previous project', 'Participated in a previous quarterly demand forecasting project.', true, '2026-07-18'),
      skill('Financial Modeling', 'Expert', 'Previous project', 'Owned store-level unit economics and margin models.', true, '2026-06-11'),
    ],
  },
  {
    id: 'EMP-002',
    name: 'Rohan Kulkarni',
    title: 'Senior Data Engineer',
    department: 'Data Analytics',
    experienceYears: 6,
    currentAllocation: 'Core Warehouse Maintenance (15%)',
    availabilityPct: 85,
    location: 'Bengaluru Hub',
    projectHistory: [
      { project: 'POS Ingestion Pipeline v2', role: 'Lead Data Engineer', duration: '6 months', outcome: 'Processed 18M daily store transactions with 99.95% SLA' },
      { project: 'Supplier Data Lakehouse', role: 'Data Engineer', duration: '5 months', outcome: 'Unified 14 vendor feeds into PostgreSQL & Spark layers' },
    ],
    skills: [
      skill('Data Engineering', 'Expert', 'Previous project', 'Architected end-to-end POS warehouse and ingestion layers.', true, '2026-10-14'),
      skill('Python', 'Expert', 'Previous project', 'Built modular Airflow and PySpark transformation jobs.', true, '2026-09-29'),
      skill('SQL', 'Expert', 'Previous project', 'Optimized multi-terabyte analytical joins and materialized views.', true, '2026-09-05'),
      skill('ETL Pipelines', 'Advanced', 'Previous project', 'Maintained daily batch & incremental CDC pipelines.', true, '2026-08-19'),
      skill('Apache Spark', 'Advanced', 'Certificate', 'Completed Databricks Distributed Processing certification.', true, '2026-05-12'),
      skill('PostgreSQL', 'Advanced', 'Work summary', 'Tuned partitioning and indexing for operational analytics DB.', true, '2026-08-03'),
    ],
  },
  {
    id: 'EMP-003',
    name: 'Ananya Iyer',
    title: 'Frontend Engineer',
    department: 'Engineering',
    experienceYears: 4,
    currentAllocation: 'Design System Maintenance (10%)',
    availabilityPct: 90,
    location: 'Hyderabad Hub',
    projectHistory: [
      { project: 'Store Operations Command Portal', role: 'Frontend Lead', duration: '5 months', outcome: 'Delivered responsive React analytics UI for 240 store managers' },
      { project: 'Nimbus Component Library', role: 'UI Engineer', duration: '3 months', outcome: 'Standardized Tailwind CSS & accessible chart patterns' },
    ],
    skills: [
      skill('React', 'Expert', 'Previous project', 'Led React architecture for Store Operations Command Portal.', true, '2026-10-10'),
      skill('Frontend Development', 'Expert', 'Previous project', 'Built high-density enterprise web applications end to end.', true, '2026-10-10'),
      skill('TypeScript', 'Advanced', 'Previous project', 'Maintained strict typed UI kits and API client schemas.', true, '2026-09-14'),
      skill('Data Visualization', 'Advanced', 'Work summary', 'Implemented interactive Recharts and KPI drill-down dashboards.', true, '2026-08-30'),
      skill('Tailwind CSS', 'Expert', 'Work summary', 'Authored utility tokens and responsive layout primitives.', true, '2026-07-21'),
      skill('REST API Development', 'Advanced', 'Previous project', 'Integrated paginated BFF and telemetry endpoints.', true, '2026-08-11'),
    ],
  },
  {
    id: 'EMP-004',
    name: 'Vikram Nair',
    title: 'Merchandising Operations Lead',
    department: 'Operations',
    experienceYears: 7,
    currentAllocation: 'Q4 Assortment Review (25%)',
    availabilityPct: 75,
    location: 'Mumbai HQ',
    projectHistory: [
      { project: 'Regional Markdown Optimization', role: 'Domain Lead', duration: '4 months', outcome: 'Improved gross margin by 3.2% across apparel SKUs' },
      { project: 'Omnichannel Safety Stock Rollout', role: 'Operations SME', duration: '6 months', outcome: 'Cut stockout incidents by 21% across top 80 stores' },
    ],
    skills: [
      skill('Retail Analytics', 'Expert', 'Previous project', 'Defined SKU velocity, sell-through, and margin KPIs.', true, '2026-09-18'),
      skill('Inventory Optimization', 'Expert', 'Manager review', 'Recognized for reducing stockouts across 80 flagship stores.', true, '2026-09-02'),
      skill('Demand Planning', 'Advanced', 'Work summary', 'Coordinated seasonal replenishment calendars with regional buyers.', true, '2026-08-14'),
      skill('Supply Chain Management', 'Advanced', 'Previous project', 'Redesigned DC-to-store allocation cadences.', true, '2026-07-04'),
      skill('SQL', 'Intermediate', 'Work summary', 'Queried weekly sell-through tables directly in warehouse.', true, '2026-06-22'),
    ],
  },
  {
    id: 'EMP-005',
    name: 'Meera Deshmukh',
    title: 'Senior ML Engineer',
    department: 'Data Analytics',
    experienceYears: 6,
    currentAllocation: 'Checkout Fraud Prevention (90%)',
    availabilityPct: 10,
    location: 'Bengaluru Hub',
    projectHistory: [
      { project: 'Checkout Fraud Prevention', role: 'Lead ML Engineer', duration: 'Ongoing', outcome: 'Real-time scoring pipeline blocking anomalous payments' },
      { project: 'Promo Elasticity Modeling', role: 'Data Scientist', duration: '5 months', outcome: 'Built multi-horizon gradient boosted demand models' },
    ],
    skills: [
      skill('Time-Series Forecasting', 'Expert', 'Previous project', 'Productionized hierarchical Prophet & LightGBM forecasters.', true, '2026-09-25'),
      skill('Machine Learning', 'Expert', 'Previous project', 'Deployed low-latency fraud & elasticity models.', true, '2026-10-19'),
      skill('Python', 'Expert', 'Previous project', 'Core contributor to internal ML feature store.', true, '2026-10-01'),
      skill('Data Engineering', 'Advanced', 'Work summary', 'Built streaming feature pipelines for real-time inference.', true, '2026-08-12'),
    ],
  },
  {
    id: 'EMP-006',
    name: 'Kabir Malhotra',
    title: 'Supply Chain Analyst',
    department: 'Operations',
    experienceYears: 4,
    currentAllocation: 'DC Replenishment Tracking (30%)',
    availabilityPct: 70,
    location: 'Delhi NCR',
    projectHistory: [
      { project: 'Warehouse Lead-Time Audit', role: 'Analyst', duration: '4 months', outcome: 'Mapped vendor SLA variances across 6 fulfillment centers' },
    ],
    skills: [
      skill('Retail Analytics', 'Advanced', 'Work summary', 'Built weekly store-level replenishment health scorecards.', true, '2026-09-12'),
      skill('Excel', 'Expert', 'Manager review', 'Maintains automated Power Query safety-stock calculators.', true, '2026-08-08'),
      skill('Time-Series Forecasting', 'Intermediate', 'Employee self-report', 'Self-studied ARIMA and exponential smoothing notebooks.', false, '2026-10-05'),
      skill('SQL', 'Intermediate', 'Certificate', 'Completed Analytical SQL enterprise badge.', true, '2026-07-19'),
      skill('Demand Planning', 'Intermediate', 'Work summary', 'Supported regional allocation forecasting reviews.', true, '2026-08-29'),
      skill('Statistical Modeling', 'Intermediate', 'Inferred (Requires confirmation)', 'Inferred from safety-stock variance spreadsheets; pending employee confirmation.', false, '2026-10-12'),
    ],
  },
  {
    id: 'EMP-007',
    name: 'Neha Verma',
    title: 'Backend Engineer',
    department: 'Engineering',
    experienceYears: 5,
    currentAllocation: 'Order API Modernization (35%)',
    availabilityPct: 65,
    location: 'Bengaluru Hub',
    projectHistory: [
      { project: 'Order Event Broker', role: 'Backend Engineer', duration: '6 months', outcome: 'Streamed order lifecycle events into analytical storage' },
    ],
    skills: [
      skill('Python', 'Advanced', 'Previous project', 'Built FastAPI microservices and async ingestion workers.', true, '2026-09-11'),
      skill('PostgreSQL', 'Expert', 'Previous project', 'Designed partitioned schemas and read-replica routing.', true, '2026-10-03'),
      skill('REST API Development', 'Expert', 'Previous project', 'Owned public and internal order fulfillment APIs.', true, '2026-09-20'),
      skill('ETL Pipelines', 'Intermediate', 'Work summary', 'Wrote nightly CDC sync scripts to analytical DB.', true, '2026-08-17'),
      skill('Data Engineering', 'Intermediate', 'Work summary', 'Collaborated on warehouse schema contracts.', true, '2026-07-28'),
    ],
  },
  {
    id: 'EMP-008',
    name: 'Arjun Menon',
    title: 'Regional Merchandising Manager',
    department: 'Sales',
    experienceYears: 8,
    currentAllocation: 'South Zone Retail Ops (40%)',
    availabilityPct: 60,
    location: 'Chennai Hub',
    projectHistory: [
      { project: 'Festive Season Assortment Plan', role: 'Category Lead', duration: '4 months', outcome: 'Grew festive category sell-through by 11%' },
    ],
    skills: [
      skill('Retail Analytics', 'Advanced', 'Manager review', 'Consistently used POS cohorts to optimize store planograms.', true, '2026-09-09'),
      skill('Merchandising Strategy', 'Expert', 'Previous project', 'Led regional pricing and promotional elasticity pilots.', true, '2026-08-25'),
      skill('Demand Planning', 'Intermediate', 'Work summary', 'Managed monthly store category demand overrides.', true, '2026-07-14'),
      skill('Customer Segmentation', 'Intermediate', 'Work summary', 'Analyzed loyalty basket tiers for regional promos.', true, '2026-06-30'),
    ],
  },
  {
    id: 'EMP-009',
    name: 'Sanya Kapoor',
    title: 'Product Analyst',
    department: 'Product',
    experienceYears: 3,
    currentAllocation: 'Mobile Checkout Funnel (20%)',
    availabilityPct: 80,
    location: 'Mumbai HQ',
    projectHistory: [
      { project: 'Loyalty Tier Redesign', role: 'Product Analyst', duration: '3 months', outcome: 'Increased repeat purchase rate by 6.4%' },
    ],
    skills: [
      skill('SQL', 'Advanced', 'Previous project', 'Built funnel cohort queries across 4M monthly sessions.', true, '2026-09-28'),
      skill('Data Visualization', 'Advanced', 'Previous project', 'Created executive Looker & Recharts KPI views.', true, '2026-09-04'),
      skill('Product Analytics', 'Advanced', 'Previous project', 'Led A/B experiment readouts for checkout redesign.', true, '2026-10-08'),
      skill('Retail Analytics', 'Intermediate', 'Work summary', 'Mapped digital basket conversion to store pickup.', true, '2026-08-12'),
      skill('React', 'Beginner', 'Employee self-report', 'Built small internal prototype widgets in React.', false, '2026-10-01'),
      skill('Customer Segmentation', 'Intermediate', 'Inferred (Requires confirmation)', 'Inferred from loyalty tier cohort work; pending employee confirmation.', false, '2026-10-11'),
    ],
  },
  {
    id: 'EMP-010',
    name: 'Siddharth Rao',
    title: 'Customer Support Operations Lead',
    department: 'Customer Support',
    experienceYears: 5,
    currentAllocation: 'Ticket Routing Automation (25%)',
    availabilityPct: 75,
    location: 'Hyderabad Hub',
    projectHistory: [
      { project: 'Support Volume Forecasting', role: 'Ops Analyst', duration: '3 months', outcome: 'Aligned shift staffing with seasonal return spikes' },
    ],
    skills: [
      skill('Customer Experience Operations', 'Expert', 'Previous project', 'Managed omnichannel SLA escalations across 120 agents.', true, '2026-09-15'),
      skill('Python', 'Intermediate', 'Work summary', 'Wrote Python scripts to classify return-reason logs.', true, '2026-08-20'),
      skill('SQL', 'Advanced', 'Previous project', 'Queried ticket backlog and order-defect tables daily.', true, '2026-09-01'),
      skill('Time-Series Forecasting', 'Intermediate', 'Work summary', 'Built weekly contact-volume forecasts for staffing.', true, '2026-07-22'),
    ],
  },
  {
    id: 'EMP-011',
    name: 'Ishita Banerjee',
    title: 'Marketing Analytics Specialist',
    department: 'Marketing',
    experienceYears: 4,
    currentAllocation: 'Campaign Attribution Model (20%)',
    availabilityPct: 80,
    location: 'Mumbai HQ',
    projectHistory: [
      { project: 'Seasonal Promo Lift Study', role: 'Marketing Analyst', duration: '4 months', outcome: 'Quantified incremental revenue across paid & CRM channels' },
    ],
    skills: [
      skill('Statistical Modeling', 'Advanced', 'Previous project', 'Ran geo-lift and Bayesian attribution tests.', true, '2026-09-21'),
      skill('Time-Series Forecasting', 'Intermediate', 'Previous project', 'Forecasted weekly campaign traffic and ROAS curves.', true, '2026-08-18'),
      skill('SQL', 'Advanced', 'Work summary', 'Joined CRM touchpoints with POS transaction logs.', true, '2026-09-03'),
      skill('Customer Segmentation', 'Expert', 'Previous project', 'Built RFM churn cohorts for 1.8M loyalty members.', true, '2026-10-02'),
      skill('Data Visualization', 'Intermediate', 'Work summary', 'Published weekly campaign performance decks.', true, '2026-07-16'),
    ],
  },
  {
    id: 'EMP-012',
    name: 'Devansh Patel',
    title: 'Full-Stack Software Engineer',
    department: 'Engineering',
    experienceYears: 5,
    currentAllocation: 'Store Inventory Microservice (85%)',
    availabilityPct: 15,
    location: 'Bengaluru Hub',
    projectHistory: [
      { project: 'Real-Time Stock Ledger', role: 'Lead Engineer', duration: 'Ongoing', outcome: 'Sub-second SKU availability updates across web & app' },
    ],
    skills: [
      skill('React', 'Advanced', 'Previous project', 'Built internal inventory reconciliation console.', true, '2026-09-14'),
      skill('Frontend Development', 'Advanced', 'Previous project', 'Delivered React + TypeScript dashboards.', true, '2026-09-14'),
      skill('Node.js', 'Expert', 'Previous project', 'Owned high-throughput inventory API services.', true, '2026-10-07'),
      skill('PostgreSQL', 'Advanced', 'Previous project', 'Tuned transactional stock reservation queries.', true, '2026-08-29'),
      skill('TypeScript', 'Advanced', 'Work summary', 'Standardized shared DTO packages across services.', true, '2026-08-11'),
    ],
  },
];

// Additional 48 deterministic synthetic employees (EMP-013 through EMP-060)
const GENERATED_SPECS = [
  // Engineering (7 more -> total 10)
  ['EMP-013', 'Aditya Joshi', 'UI Developer', 'Engineering', 3, 75, 'Platform UI Refresh (25%)', 'Bengaluru Hub', [
    ['React', 'Advanced', 'Previous project', 'Built modular search & filter components for catalog portal.'],
    ['Frontend Development', 'Advanced', 'Previous project', 'Shipped responsive React views with WCAG AA compliance.'],
    ['JavaScript', 'Expert', 'Work summary', 'Maintained core storefront state utilities.'],
    ['Tailwind CSS', 'Advanced', 'Work summary', 'Implemented responsive grid & card tokens.'],
  ]],
  ['EMP-014', 'Karan Mehta', 'Platform Engineer', 'Engineering', 6, 40, 'Cloud Cost Governance (60%)', 'Bengaluru Hub', [
    ['Cloud Infrastructure', 'Expert', 'Previous project', 'Managed GKE clusters and Terraform modules across regions.'],
    ['DevOps & CI/CD', 'Expert', 'Previous project', 'Automated zero-downtime deployment pipelines.'],
    ['Python', 'Intermediate', 'Work summary', 'Wrote infrastructure compliance & tagging scripts.'],
    ['Data Engineering', 'Intermediate', 'Work summary', 'Provisioned managed warehouse storage & IAM roles.'],
  ]],
  ['EMP-015', 'Tanvi Kulkarni', 'Software Engineer', 'Engineering', 2, 85, 'Internal Tools (15%)', 'Hyderabad Hub', [
    ['JavaScript', 'Advanced', 'Previous project', 'Built internal admin workflows in Node & React.'],
    ['React', 'Intermediate', 'Work summary', 'Developed audit log viewer and export tables.'],
    ['REST API Development', 'Intermediate', 'Work summary', 'Integrated internal HR directory APIs.'],
    ['Frontend Development', 'Intermediate', 'Work summary', 'Maintained component documentation and Storybook demos.'],
  ]],
  ['EMP-016', 'Nikhil Bansal', 'Staff Backend Engineer', 'Engineering', 9, 10, 'Payment Gateway Migration (90%)', 'Bengaluru Hub', [
    ['Backend Architecture', 'Expert', 'Previous project', 'Designed multi-region payment orchestration ledger.'],
    ['PostgreSQL', 'Expert', 'Previous project', 'Led zero-downtime database sharding migration.'],
    ['Node.js', 'Expert', 'Previous project', 'Owned core checkout services at peak traffic.'],
    ['REST API Development', 'Expert', 'Manager review', 'Defined enterprise API versioning standards.'],
  ]],
  ['EMP-017', 'Riya Chatterjee', 'QA Automation Engineer', 'Engineering', 4, 70, 'Release Regression Suite (30%)', 'Mumbai HQ', [
    ['JavaScript', 'Intermediate', 'Previous project', 'Built Playwright end-to-end checkout test suites.'],
    ['Python', 'Intermediate', 'Work summary', 'Created synthetic test data generators for staging DBs.'],
    ['DevOps & CI/CD', 'Intermediate', 'Work summary', 'Integrated automated smoke tests into GitHub Actions.'],
    ['SQL', 'Beginner', 'Employee self-report', 'Verified test fixture records in staging PostgreSQL.'],
  ]],
  ['EMP-018', 'Harsh Vardhan', 'Frontend Engineer', 'Engineering', 3, 60, 'Vendor Portal UI (40%)', 'Delhi NCR', [
    ['React', 'Advanced', 'Previous project', 'Delivered vendor invoice upload & status tracker in React.'],
    ['Frontend Development', 'Advanced', 'Previous project', 'Built interactive table virtualization for large catalogs.'],
    ['TypeScript', 'Intermediate', 'Work summary', 'Migrated legacy JS modules to TypeScript.'],
    ['Data Visualization', 'Intermediate', 'Certificate', 'Completed Interactive Data Viz with Recharts workshop.'],
  ]],
  ['EMP-019', 'Sneha Krishnan', 'Backend Data Integration Engineer', 'Engineering', 5, 55, 'ERP Sync Bridge (45%)', 'Chennai Hub', [
    ['Python', 'Advanced', 'Previous project', 'Built resilient ERP-to-warehouse sync connectors.'],
    ['ETL Pipelines', 'Advanced', 'Previous project', 'Orchestrated hourly stock and price ingestion DAGs.'],
    ['PostgreSQL', 'Advanced', 'Work summary', 'Designed idempotent upsert pipelines.'],
    ['Data Engineering', 'Intermediate', 'Manager review', 'Strong foundation in schema evolution and backfill jobs.'],
  ]],

  // Data Analytics (5 more -> total 7)
  ['EMP-020', 'Aarav Gupta', 'Analytics Engineer', 'Data Analytics', 4, 75, 'Metric Layer Standardization (25%)', 'Bengaluru Hub', [
    ['Data Engineering', 'Advanced', 'Previous project', 'Built canonical dbt models for revenue and margin KPIs.'],
    ['SQL', 'Expert', 'Previous project', 'Authored tested warehouse transformation layers.'],
    ['ETL Pipelines', 'Advanced', 'Work summary', 'Maintained nightly Airflow orchestration for POS data.'],
    ['Python', 'Intermediate', 'Work summary', 'Wrote custom data-quality validation hooks.'],
  ]],
  ['EMP-021', 'Divya Nair', 'BI & Data Visualization Lead', 'Data Analytics', 6, 50, 'Executive Reporting Suite (50%)', 'Mumbai HQ', [
    ['Data Visualization', 'Expert', 'Previous project', 'Designed Nimbus Retail executive margin & sell-through suites.'],
    ['SQL', 'Expert', 'Previous project', 'Built high-performance analytical datasets.'],
    ['Retail Analytics', 'Advanced', 'Work summary', 'Partnered with merchandising VPs on weekly KPI reviews.'],
    ['Excel', 'Advanced', 'Work summary', 'Automated executive board packs.'],
  ]],
  ['EMP-022', 'Pranav Sharma', 'Data Scientist', 'Data Analytics', 4, 20, 'Dynamic Pricing Engine (80%)', 'Bengaluru Hub', [
    ['Machine Learning', 'Advanced', 'Previous project', 'Trained price elasticity and markdown optimization models.'],
    ['Time-Series Forecasting', 'Advanced', 'Previous project', 'Built baseline seasonal SKU demand curves.'],
    ['Python', 'Expert', 'Previous project', 'Developed reusable feature engineering packages.'],
    ['Statistical Modeling', 'Expert', 'Previous project', 'Led controlled pricing A/B tests across 40 stores.'],
  ]],
  ['EMP-023', 'Shruti Agarwal', 'Junior Data Analyst', 'Data Analytics', 2, 90, 'Ad-hoc Reporting Pool (10%)', 'Delhi NCR', [
    ['SQL', 'Intermediate', 'Work summary', 'Writes daily sales and return breakdown queries.'],
    ['Excel', 'Advanced', 'Work summary', 'Maintains regional store performance trackers.'],
    ['Data Visualization', 'Intermediate', 'Certificate', 'Certified in BI Dashboarding & Storytelling.'],
    ['Python', 'Beginner', 'Employee self-report', 'Practicing pandas notebooks for exploratory analysis.'],
  ]],
  ['EMP-024', 'Varun Sengupta', 'Data Platform Architect', 'Data Analytics', 8, 30, 'Lakehouse Governance (70%)', 'Bengaluru Hub', [
    ['Data Engineering', 'Expert', 'Previous project', 'Designed Nimbus multi-layer analytical lakehouse.'],
    ['Apache Spark', 'Expert', 'Previous project', 'Optimized large-scale daily inventory snapshots.'],
    ['Cloud Infrastructure', 'Advanced', 'Previous project', 'Configured scalable data compute clusters.'],
    ['PostgreSQL', 'Advanced', 'Manager review', 'Advises engineering teams on analytical DB design.'],
  ]],

  // Finance (6 more -> total 7)
  ['EMP-025', 'Raghavendra Rao', 'Senior Financial Controller', 'Finance', 9, 40, 'Audit & Compliance Close (60%)', 'Mumbai HQ', [
    ['Financial Modeling', 'Expert', 'Previous project', 'Managed multi-year capital allocation models.'],
    ['Excel', 'Expert', 'Manager review', 'Built consolidated statutory variance models.'],
    ['SQL', 'Beginner', 'Work summary', 'Runs basic ledger reconciliation extracts.'],
  ]],
  ['EMP-026', 'Meenakshi Sundaram', 'Finance Systems Specialist', 'Finance', 5, 70, 'ERP Reconciliation (30%)', 'Chennai Hub', [
    ['ETL Pipelines', 'Intermediate', 'Previous project', 'Automated daily settlement ingestion from payment gateways.'],
    ['SQL', 'Advanced', 'Previous project', 'Built automated revenue-recognition reconciliation queries.'],
    ['Python', 'Intermediate', 'Work summary', 'Created Python scripts for tax & invoice anomaly checks.'],
    ['Excel', 'Expert', 'Work summary', 'Maintains treasury cashflow models.'],
  ]],
  ['EMP-027', 'Kunal Deshpande', 'FP&A Associate', 'Finance', 3, 80, 'Store Budgeting (20%)', 'Mumbai HQ', [
    ['Financial Modeling', 'Advanced', 'Work summary', 'Owns store-level OPEX and capex variance trackers.'],
    ['Excel', 'Expert', 'Previous project', 'Automated rolling 12-month budget templates.'],
    ['Time-Series Forecasting', 'Intermediate', 'Work summary', 'Built seasonal store revenue baselines for annual plan.'],
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Analyzes store profitability by category mix.'],
  ]],
  ['EMP-028', 'Pooja Bhatt', 'Treasury Analyst', 'Finance', 4, 65, 'Working Capital Ops (35%)', 'Mumbai HQ', [
    ['Excel', 'Advanced', 'Work summary', 'Manages daily liquidity and vendor payout forecasts.'],
    ['Financial Modeling', 'Advanced', 'Previous project', 'Modeled working capital impact of inventory turns.'],
    ['SQL', 'Intermediate', 'Certificate', 'Completed SQL for Finance Professionals course.'],
  ]],
  ['EMP-029', 'Vivek Choudhary', 'Commercial Finance Manager', 'Finance', 7, 50, 'Margin Governance (50%)', 'Delhi NCR', [
    ['Financial Modeling', 'Expert', 'Previous project', 'Evaluated promotional ROI across top 15 suppliers.'],
    ['Retail Analytics', 'Advanced', 'Work summary', 'Tracks gross margin return on inventory investment.'],
    ['Excel', 'Expert', 'Manager review', 'Leads quarterly category margin reviews.'],
    ['Demand Planning', 'Intermediate', 'Work summary', 'Collaborates with merchandising on annual buy budgets.'],
  ]],
  ['EMP-030', 'Anjali Tiwari', 'Accounts Analytics Specialist', 'Finance', 2, 85, 'AP Automation (15%)', 'Bengaluru Hub', [
    ['Excel', 'Advanced', 'Work summary', 'Automates vendor aging and rebate reconciliations.'],
    ['SQL', 'Intermediate', 'Work summary', 'Extracts invoice discrepancy reports from ERP DB.'],
    ['Python', 'Beginner', 'Employee self-report', 'Learning pandas to replace manual CSV merges.'],
  ]],

  // Operations (7 more -> total 9)
  ['EMP-031', 'Suresh Babu', 'Supply Chain Planner', 'Operations', 6, 75, 'Central DC Scheduling (25%)', 'Chennai Hub', [
    ['Supply Chain Management', 'Expert', 'Previous project', 'Managed inbound vendor scheduling across 5 DCs.'],
    ['Inventory Optimization', 'Advanced', 'Previous project', 'Cut safety-stock overages by 16% in electronics.'],
    ['Demand Planning', 'Advanced', 'Work summary', 'Owns weekly replenishment order proposals.'],
    ['Excel', 'Advanced', 'Work summary', 'Maintains DC capacity simulation workbooks.'],
  ]],
  ['EMP-032', 'Nandini Reddy', 'Inventory Control Analyst', 'Operations', 3, 85, 'Cycle Count Audits (15%)', 'Hyderabad Hub', [
    ['Inventory Optimization', 'Intermediate', 'Work summary', 'Monitors shrinkage and stockout alerts by store cluster.'],
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Builds weekly out-of-stock root-cause reports.'],
    ['SQL', 'Intermediate', 'Certificate', 'Earned internal SQL Foundations verification.'],
    ['Excel', 'Advanced', 'Manager review', 'High accuracy in multi-warehouse reconciliation models.'],
  ]],
  ['EMP-033', 'Rajeshwar Singh', 'Logistics Operations Manager', 'Operations', 8, 25, 'Last-Mile Fleet Overhaul (75%)', 'Delhi NCR', [
    ['Supply Chain Management', 'Expert', 'Previous project', 'Reduced average store-to-customer delivery lead time by 18%.'],
    ['Project Management', 'Advanced', 'Previous project', 'Led 3PL carrier onboarding across 12 cities.'],
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Tracks fulfillment SLA and split-shipment rates.'],
  ]],
  ['EMP-034', 'Swati Hegde', 'Demand Planning Specialist', 'Operations', 5, 65, 'Core Replenishment (35%)', 'Bengaluru Hub', [
    ['Demand Planning', 'Expert', 'Previous project', 'Led seasonal SKU allocation for home & lifestyle categories.'],
    ['Retail Analytics', 'Advanced', 'Previous project', 'Built store-cluster sell-through velocity benchmarks.'],
    ['Time-Series Forecasting', 'Intermediate', 'Work summary', 'Uses moving-average & seasonal index models weekly.'],
    ['Excel', 'Expert', 'Work summary', 'Automated allocation split macros.'],
  ]],
  ['EMP-035', 'Deepak Verma', 'Fulfillment Systems Coordinator', 'Operations', 4, 80, 'WMS Maintenance (20%)', 'Mumbai HQ', [
    ['Supply Chain Management', 'Intermediate', 'Work summary', 'Coordinates warehouse picking wave optimizations.'],
    ['SQL', 'Intermediate', 'Work summary', 'Queries WMS order throughput and dock utilization logs.'],
    ['Data Visualization', 'Intermediate', 'Work summary', 'Built daily fulfillment bottleneck dashboards.'],
    ['Python', 'Beginner', 'Employee self-report', 'Wrote small automation scripts for CSV manifest checks.'],
  ]],
  ['EMP-036', 'Gauri Kulkarni', 'Procurement Analytics Lead', 'Operations', 6, 55, 'Vendor SLA Program (45%)', 'Mumbai HQ', [
    ['Supply Chain Management', 'Advanced', 'Previous project', 'Negotiated lead-time reductions with top 30 suppliers.'],
    ['Retail Analytics', 'Advanced', 'Work summary', 'Scorecards supplier fill-rate and landed cost variance.'],
    ['Statistical Modeling', 'Intermediate', 'Work summary', 'Evaluated supplier lead-time variability distributions.'],
    ['Excel', 'Expert', 'Manager review', 'Built supplier cost-inflation scenario models.'],
  ]],
  ['EMP-037', 'Manish Tiwari', 'Store Replenishment Analyst', 'Operations', 3, 90, 'Bench Rotation (10%)', 'Delhi NCR', [
    ['Inventory Optimization', 'Intermediate', 'Work summary', 'Supports weekly store transfer recommendations.'],
    ['Demand Planning', 'Intermediate', 'Work summary', 'Tracks promotional stock build compliance.'],
    ['Retail Analytics', 'Intermediate', 'Certificate', 'Completed Nimbus Retail Analytics track.'],
  ]],

  // Product (5 more -> total 6)
  ['EMP-038', 'Rhea Dsouza', 'Senior Product Manager', 'Product', 7, 35, 'Omnichannel Cart Roadmap (65%)', 'Mumbai HQ', [
    ['Project Management', 'Expert', 'Previous project', 'Delivered Buy-Online-Pickup-In-Store across 180 stores.'],
    ['Product Analytics', 'Advanced', 'Previous project', 'Defined north-star conversion and retention metrics.'],
    ['Retail Analytics', 'Advanced', 'Work summary', 'Translates merchandising pain points into platform specs.'],
    ['UX Design', 'Intermediate', 'Work summary', 'Partners closely on merchant workflow wireframes.'],
  ]],
  ['EMP-039', 'Zainab Khan', 'Product Designer', 'Product', 5, 70, 'Design System Evolution (30%)', 'Bengaluru Hub', [
    ['UX Design', 'Expert', 'Previous project', 'Designed executive analytics and store operator workflows.'],
    ['Data Visualization', 'Advanced', 'Previous project', 'Created accessible chart interaction patterns in Figma.'],
    ['Tailwind CSS', 'Intermediate', 'Work summary', 'Collaborates with frontend engineers on token parity.'],
    ['Frontend Development', 'Beginner', 'Employee self-report', 'Prototypes interactive layouts in HTML/React.'],
  ]],
  ['EMP-040', 'Tushar Jain', 'Technical Product Manager', 'Product', 6, 50, 'Data Platform Roadmap (50%)', 'Bengaluru Hub', [
    ['Project Management', 'Expert', 'Previous project', 'Managed warehouse modernization & ML feature store delivery.'],
    ['Data Engineering', 'Intermediate', 'Work summary', 'Writes technical data contract PRDs with engineers.'],
    ['SQL', 'Intermediate', 'Work summary', 'Validates KPI definitions directly in analytical views.'],
    ['Retail Analytics', 'Advanced', 'Previous project', 'Scoped store forecasting MVP requirements.'],
  ]],
  ['EMP-041', 'Kavya Menon', 'UX Researcher', 'Product', 4, 80, 'Merchant Discovery Interviews (20%)', 'Hyderabad Hub', [
    ['UX Design', 'Advanced', 'Previous project', 'Conducted field studies with 45 store & merch managers.'],
    ['Product Analytics', 'Intermediate', 'Work summary', 'Triangulates qualitative interviews with funnel drop-offs.'],
    ['Customer Segmentation', 'Intermediate', 'Work summary', 'Defined buyer & store operator personas.'],
  ]],
  ['EMP-042', 'Omkar Sawant', 'Associate Product Manager', 'Product', 2, 85, 'Catalog Search Improvements (15%)', 'Mumbai HQ', [
    ['Product Analytics', 'Intermediate', 'Work summary', 'Monitors zero-result search queries and CTR.'],
    ['SQL', 'Intermediate', 'Certificate', 'Completed Product SQL & Funnel Analysis certification.'],
    ['Project Management', 'Intermediate', 'Work summary', 'Runs bi-weekly engineering sprint ceremonies.'],
    ['React', 'Beginner', 'Employee self-report', 'Completed introductory React bootcamp on weekends.'],
  ]],

  // Sales (7 more -> total 8)
  ['EMP-043', 'Ritika Sharma', 'Category Sales Lead', 'Sales', 6, 60, 'West Zone Apparel (40%)', 'Mumbai HQ', [
    ['Merchandising Strategy', 'Expert', 'Previous project', 'Grew private-label apparel sell-through by 15%.'],
    ['Retail Analytics', 'Advanced', 'Work summary', 'Analyzes weekly store tier performance and size curves.'],
    ['Demand Planning', 'Intermediate', 'Work summary', 'Provides field intelligence for seasonal pre-orders.'],
  ]],
  ['EMP-044', 'Amitabh Roy', 'Enterprise B2B Sales Manager', 'Sales', 7, 45, 'Corporate Gifting Accounts (55%)', 'Delhi NCR', [
    ['Project Management', 'Advanced', 'Previous project', 'Managed bulk fulfillment SLAs for enterprise clients.'],
    ['Customer Segmentation', 'Intermediate', 'Work summary', 'Segmented B2B accounts by seasonal order cadence.'],
    ['Excel', 'Advanced', 'Work summary', 'Builds multi-tier volume discount proposals.'],
  ]],
  ['EMP-045', 'Pallavi Joshi', 'Commercial Pricing Analyst', 'Sales', 4, 75, 'Promo Calendar Tracking (25%)', 'Bengaluru Hub', [
    ['Retail Analytics', 'Advanced', 'Previous project', 'Evaluated discount depth vs margin impact across 500 SKUs.'],
    ['Statistical Modeling', 'Intermediate', 'Work summary', 'Measured promo cannibalization across adjacent SKUs.'],
    ['SQL', 'Intermediate', 'Work summary', 'Pulls daily POS basket level pricing extracts.'],
    ['Excel', 'Expert', 'Manager review', 'Maintains promo margin simulation sheets.'],
  ]],
  ['EMP-046', 'Saurabh Mishra', 'Store Network Operations Lead', 'Sales', 8, 50, 'New Store Launches (50%)', 'Delhi NCR', [
    ['Retail Analytics', 'Advanced', 'Previous project', 'Built new-store ramp-up benchmarks across tier-2 cities.'],
    ['Merchandising Strategy', 'Advanced', 'Manager review', 'Tailors launch assortments to regional demographics.'],
    ['Supply Chain Management', 'Intermediate', 'Work summary', 'Coordinates opening inventory waves with DCs.'],
  ]],
  ['EMP-047', 'Nisha Varghese', 'Omnichannel Sales Specialist', 'Sales', 3, 80, 'Ship-from-Store Pilot (20%)', 'Chennai Hub', [
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Tracks store fulfillment acceptance rates and cancellations.'],
    ['Customer Experience Operations', 'Intermediate', 'Work summary', 'Resolves omnichannel pickup SLA delays.'],
    ['Excel', 'Advanced', 'Work summary', 'Builds weekly store scorecard decks.'],
  ]],
  ['EMP-048', 'Gautam Khanna', 'Key Account Strategist', 'Sales', 5, 65, 'Marketplace Partnerships (35%)', 'Mumbai HQ', [
    ['Merchandising Strategy', 'Advanced', 'Previous project', 'Expanded marketplace SKU assortment by 22%.'],
    ['Demand Planning', 'Intermediate', 'Work summary', 'Aligns marketplace promotional spikes with DC stock.'],
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Monitors marketplace buy-box and return rates.'],
  ]],
  ['EMP-049', 'Charu Malhotra', 'Sales Enablement Analyst', 'Sales', 3, 85, 'Field Reporting (15%)', 'Delhi NCR', [
    ['Data Visualization', 'Intermediate', 'Work summary', 'Builds store manager mobile KPI summaries.'],
    ['Excel', 'Advanced', 'Work summary', 'Automates weekly regional commission trackers.'],
    ['SQL', 'Beginner', 'Employee self-report', 'Learning SQL joins for self-serve sales extracts.'],
  ]],

  // Marketing (6 more -> total 7)
  ['EMP-050', 'Vikrant Bhatia', 'CRM & Loyalty Manager', 'Marketing', 6, 55, 'Loyalty Tier Campaigns (45%)', 'Mumbai HQ', [
    ['Customer Segmentation', 'Expert', 'Previous project', 'Segmented 2M+ shoppers into predictive lifecycle cohorts.'],
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Tracks repeat basket size across loyalty tiers.'],
    ['Statistical Modeling', 'Intermediate', 'Work summary', 'Runs holdout uplift tests on SMS/email offers.'],
  ]],
  ['EMP-051', 'Esha Sengupta', 'Growth Marketing Engineer', 'Marketing', 4, 70, 'Tracking & Attribution SDK (30%)', 'Bengaluru Hub', [
    ['JavaScript', 'Advanced', 'Previous project', 'Implemented client-side event schemas and tag governance.'],
    ['React', 'Intermediate', 'Work summary', 'Built custom landing-page experimentation templates.'],
    ['Frontend Development', 'Intermediate', 'Work summary', 'Maintains promo microsites and A/B test variants.'],
    ['Product Analytics', 'Advanced', 'Previous project', 'Connected attribution events to warehouse tables.'],
  ]],
  ['EMP-052', 'Rohan Kapoor', 'Performance Marketing Analyst', 'Marketing', 3, 80, 'Paid Media Pacing (20%)', 'Delhi NCR', [
    ['Excel', 'Advanced', 'Work summary', 'Manages daily ROAS and budget pacing trackers.'],
    ['Statistical Modeling', 'Intermediate', 'Certificate', 'Completed Marketing Mix Modeling certification.'],
    ['Data Visualization', 'Intermediate', 'Work summary', 'Maintains channel spend vs revenue dashboards.'],
    ['SQL', 'Intermediate', 'Work summary', 'Queries conversion attribution tables.'],
  ]],
  ['EMP-053', 'Maya Krishnan', 'Brand & Category Strategist', 'Marketing', 7, 50, 'Festive Campaign Planning (50%)', 'Mumbai HQ', [
    ['Merchandising Strategy', 'Advanced', 'Previous project', 'Aligned seasonal brand campaigns with hero SKU inventory.'],
    ['Customer Segmentation', 'Advanced', 'Work summary', 'Identifies high-affinity category audiences.'],
    ['Project Management', 'Advanced', 'Manager review', 'Leads cross-functional campaign launches.'],
  ]],
  ['EMP-054', 'Yashwant Rao', 'Web Analytics Specialist', 'Marketing', 4, 75, 'GA4 Migration (25%)', 'Hyderabad Hub', [
    ['Product Analytics', 'Advanced', 'Previous project', 'Configured e-commerce funnel tracking across web & app.'],
    ['SQL', 'Advanced', 'Previous project', 'Built BigQuery session-stitching analytical queries.'],
    ['JavaScript', 'Intermediate', 'Work summary', 'Maintains dataLayer event instrumentation.'],
  ]],
  ['EMP-055', 'Aditi Deshpande', 'Content & Lifecycle Specialist', 'Marketing', 3, 85, 'Retention Flows (15%)', 'Mumbai HQ', [
    ['Customer Segmentation', 'Intermediate', 'Work summary', 'Targets dormant shopper win-back segments.'],
    ['Excel', 'Intermediate', 'Work summary', 'Tracks campaign open/conversion cohorts.'],
    ['Data Visualization', 'Beginner', 'Employee self-report', 'Creating basic Looker Studio campaign views.'],
  ]],

  // Customer Support (5 more -> total 6)
  ['EMP-056', 'Farhan Shaikh', 'Support Quality Analyst', 'Customer Support', 4, 80, 'QA Calibration (20%)', 'Hyderabad Hub', [
    ['Customer Experience Operations', 'Advanced', 'Previous project', 'Built QA scoring rubrics across 15 support queues.'],
    ['Excel', 'Advanced', 'Work summary', 'Tracks weekly CSAT and first-contact resolution trends.'],
    ['SQL', 'Intermediate', 'Work summary', 'Extracts defect-tagged order logs for product feedback.'],
  ]],
  ['EMP-057', 'Lakshmi Narayanan', 'Workforce Management Analyst', 'Customer Support', 5, 75, 'Shift Rostering (25%)', 'Chennai Hub', [
    ['Customer Experience Operations', 'Advanced', 'Previous project', 'Aligned omni-queue staffing with order volume spikes.'],
    ['Time-Series Forecasting', 'Intermediate', 'Work summary', 'Produces 14-day rolling contact arrival forecasts.'],
    ['Excel', 'Expert', 'Manager review', 'Built Erlang-C staffing simulation models.'],
    ['Demand Planning', 'Intermediate', 'Work summary', 'Translates promo calendars into support capacity plans.'],
  ]],
  ['EMP-058', 'Nitin Gadkari', 'Escalations Specialist', 'Customer Support', 3, 90, 'VIP Resolution Desk (10%)', 'Mumbai HQ', [
    ['Customer Experience Operations', 'Advanced', 'Work summary', 'Handles high-value order fulfillment escalations.'],
    ['Supply Chain Management', 'Beginner', 'Work summary', 'Coordinates directly with DC leads on stuck shipments.'],
  ]],
  ['EMP-059', 'Shreya Bose', 'Voice of Customer Analyst', 'Customer Support', 4, 70, 'Return Reason Mining (30%)', 'Bengaluru Hub', [
    ['Customer Experience Operations', 'Advanced', 'Previous project', 'Categorized top SKU sizing & quality return drivers.'],
    ['Retail Analytics', 'Intermediate', 'Work summary', 'Correlates high-return SKUs with product page copy.'],
    ['Python', 'Intermediate', 'Work summary', 'Uses Python NLP scripts to cluster support transcripts.'],
    ['SQL', 'Intermediate', 'Work summary', 'Joins return tickets with SKU master metadata.'],
  ]],
  ['EMP-060', 'Aakash Sinha', 'Support Systems Administrator', 'Customer Support', 5, 65, 'CRM Workflow Admin (35%)', 'Hyderabad Hub', [
    ['Customer Experience Operations', 'Expert', 'Previous project', 'Administers omnichannel ticketing & routing workflows.'],
    ['REST API Development', 'Intermediate', 'Work summary', 'Built webhook integrations between order DB and helpdesk.'],
    ['JavaScript', 'Intermediate', 'Work summary', 'Maintains custom agent sidebar widgets.'],
    ['React', 'Beginner', 'Employee self-report', 'Prototyped an internal agent lookup widget in React.'],
  ]],
];

const BUILT_GENERATED = GENERATED_SPECS.map(
  ([id, name, title, department, experienceYears, availabilityPct, currentAllocation, location, skillRows]) => ({
    id,
    name,
    title,
    department,
    experienceYears,
    availabilityPct,
    currentAllocation,
    location,
    projectHistory: [
      {
        project: `${department} Operational Excellence Initiative`,
        role: title,
        duration: '4 months',
        outcome: `Delivered verified ${skillRows[0][0]} outcomes for Nimbus Retail.`,
      },
    ],
    skills: skillRows.map(([sName, prof, evType, evText], idx) =>
      skill(
        sName,
        prof,
        evType,
        evText,
        evType !== 'Employee self-report',
        `2026-0${Math.min(9, 5 + (idx % 5))}-${10 + ((Number(id.slice(-2)) + idx) % 18)}`
      )
    ),
  })
);

export const INITIAL_EMPLOYEES = [...FLAGSHIP_EMPLOYEES, ...BUILT_GENERATED];
