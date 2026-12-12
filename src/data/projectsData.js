// Initial Active & Planned Projects for Nimbus Retail + Synthetic Validation Benchmark

export const NIMBUS_DEMO_BRIEF =
  'We need to build a demand forecasting dashboard for Nimbus Retail. The project requires someone experienced in data engineering, time-series forecasting, frontend development, and retail analytics. The team should be available within the next two weeks.';

export const INITIAL_PROJECTS = [
  {
    id: 'PRJ-001',
    name: 'Demand Forecasting Dashboard',
    description:
      'Build an enterprise SKU-level demand forecasting dashboard for Nimbus Retail combining automated POS data pipelines, multi-horizon time-series forecasting models, interactive React visualizations, and merchandising domain KPIs.',
    status: 'Planned',
    priority: 'High',
    durationWeeks: 12,
    startWithinDays: 14,
    initialExternalPlan: 2,
    createdBy: 'Project Lead (Operations & Analytics)',
    isFlagshipDemo: true,
    roles: [
      {
        id: 'ROLE-001',
        title: 'Data Engineer',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'Data Engineering', minProficiency: 'Advanced', required: true },
          { name: 'Python', minProficiency: 'Advanced', required: true },
          { name: 'SQL', minProficiency: 'Advanced', required: true },
          { name: 'ETL Pipelines', minProficiency: 'Intermediate', required: false },
        ],
        approvedCandidateIds: [],
      },
      {
        id: 'ROLE-002',
        title: 'Time-Series Forecasting Specialist',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'Time-Series Forecasting', minProficiency: 'Advanced', required: true },
          { name: 'Python', minProficiency: 'Intermediate', required: true },
          { name: 'SQL', minProficiency: 'Intermediate', required: false },
        ],
        approvedCandidateIds: [],
      },
      {
        id: 'ROLE-003',
        title: 'Frontend Developer',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'React', minProficiency: 'Advanced', required: true },
          { name: 'Frontend Development', minProficiency: 'Advanced', required: true },
          { name: 'Data Visualization', minProficiency: 'Intermediate', required: false },
          { name: 'REST API Development', minProficiency: 'Intermediate', required: false },
        ],
        approvedCandidateIds: [],
      },
      {
        id: 'ROLE-004',
        title: 'Retail Domain Specialist',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'Retail Analytics', minProficiency: 'Advanced', required: true },
          { name: 'Demand Planning', minProficiency: 'Intermediate', required: true },
          { name: 'Inventory Optimization', minProficiency: 'Intermediate', required: false },
        ],
        approvedCandidateIds: [],
      },
    ],
  },
  {
    id: 'PRJ-002',
    name: 'Omnichannel Inventory Sync',
    description:
      'Synchronize store-level POS inventory updates with warehouse allocation APIs and surface real-time stockout alerts to regional operators.',
    status: 'Active',
    priority: 'High',
    durationWeeks: 10,
    startWithinDays: 7,
    initialExternalPlan: 1,
    createdBy: 'VP Supply Chain',
    roles: [
      {
        id: 'ROLE-005',
        title: 'Backend Engineer',
        headcount: 1,
        minAvailability: 60,
        requiredSkills: [
          { name: 'Backend Architecture', minProficiency: 'Advanced', required: true },
          { name: 'PostgreSQL', minProficiency: 'Advanced', required: true },
          { name: 'REST API Development', minProficiency: 'Advanced', required: true },
        ],
        approvedCandidateIds: ['EMP-007'],
      },
      {
        id: 'ROLE-006',
        title: 'Inventory Systems Analyst',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'Inventory Optimization', minProficiency: 'Advanced', required: true },
          { name: 'Supply Chain Management', minProficiency: 'Advanced', required: true },
        ],
        approvedCandidateIds: ['EMP-031'],
      },
    ],
  },
  {
    id: 'PRJ-003',
    name: 'Personalization & Loyalty ML Engine',
    description:
      'Deploy real-time customer cohort scoring and automated promotional offer optimization across mobile app and loyalty touchpoints.',
    status: 'Planned',
    priority: 'Medium',
    durationWeeks: 16,
    startWithinDays: 21,
    initialExternalPlan: 2,
    createdBy: 'Head of CRM & Growth',
    roles: [
      {
        id: 'ROLE-007',
        title: 'ML Engineer',
        headcount: 1,
        minAvailability: 60,
        requiredSkills: [
          { name: 'Machine Learning', minProficiency: 'Expert', required: true },
          { name: 'Python', minProficiency: 'Advanced', required: true },
          { name: 'Cloud Infrastructure', minProficiency: 'Advanced', required: true },
        ],
        approvedCandidateIds: [],
      },
      {
        id: 'ROLE-008',
        title: 'Customer Analytics Lead',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'Customer Segmentation', minProficiency: 'Expert', required: true },
          { name: 'Statistical Modeling', minProficiency: 'Advanced', required: true },
        ],
        approvedCandidateIds: ['EMP-011'],
      },
    ],
  },
  {
    id: 'PRJ-004',
    name: 'Cloud Lakehouse Migration Phase 2',
    description:
      'Migrate legacy regional store data marts onto distributed Spark processing and Kubernetes-backed cloud data infrastructure.',
    status: 'Planned',
    priority: 'High',
    durationWeeks: 14,
    startWithinDays: 14,
    initialExternalPlan: 2,
    createdBy: 'Director of Data Platform',
    roles: [
      {
        id: 'ROLE-009',
        title: 'Distributed Data Architect',
        headcount: 1,
        minAvailability: 60,
        requiredSkills: [
          { name: 'Apache Spark', minProficiency: 'Expert', required: true },
          { name: 'Cloud Infrastructure', minProficiency: 'Expert', required: true },
          { name: 'Data Engineering', minProficiency: 'Expert', required: true },
        ],
        approvedCandidateIds: [],
      },
      {
        id: 'ROLE-010',
        title: 'DevOps Platform Specialist',
        headcount: 1,
        minAvailability: 50,
        requiredSkills: [
          { name: 'DevOps & CI/CD', minProficiency: 'Advanced', required: true },
          { name: 'Cloud Infrastructure', minProficiency: 'Advanced', required: true },
        ],
        approvedCandidateIds: [],
      },
    ],
  },
];

// Clearly disclosed synthetic validation benchmark for Match Quality evaluation.
// Expected ideal top candidates per benchmark role (verifies engine precision & constraint enforcement).
export const SYNTHETIC_VALIDATION_SET = [
  {
    id: 'VAL-1',
    projectId: 'PRJ-001',
    roleId: 'ROLE-001',
    roleTitle: 'Data Engineer',
    expectedTopIds: ['EMP-002', 'EMP-020'],
    notes: 'Rohan Kulkarni (EMP-002) & Aarav Gupta (EMP-020) meet all Advanced Data Eng/Python/SQL requirements with >=75% availability.',
  },
  {
    id: 'VAL-2',
    projectId: 'PRJ-001',
    roleId: 'ROLE-002',
    roleTitle: 'Time-Series Forecasting Specialist (Hidden Talent Check)',
    expectedTopIds: ['EMP-001'],
    mustExcludeFromEligibleTop: ['EMP-005', 'EMP-022'],
    notes: 'Priya Sharma (EMP-001, Finance Analyst) must rank #1 eligible via project evidence & 80% availability; Meera (10%) & Pranav (20%) must fail availability constraint.',
  },
  {
    id: 'VAL-3',
    projectId: 'PRJ-001',
    roleId: 'ROLE-003',
    roleTitle: 'Frontend Developer',
    expectedTopIds: ['EMP-003', 'EMP-013'],
    mustExcludeFromEligibleTop: ['EMP-012'],
    notes: 'Ananya Iyer (EMP-003) & Aditya Joshi (EMP-013) qualify; Devansh Patel (EMP-012, 15% avail) must fail availability constraint.',
  },
  {
    id: 'VAL-4',
    projectId: 'PRJ-001',
    roleId: 'ROLE-004',
    roleTitle: 'Retail Domain Specialist',
    expectedTopIds: ['EMP-004', 'EMP-034'],
    notes: 'Vikram Nair (EMP-004) & Swati Hegde (EMP-034) combine Advanced/Expert Retail Analytics & Demand Planning.',
  },
];
