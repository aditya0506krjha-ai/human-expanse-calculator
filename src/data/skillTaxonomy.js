// Canonical Skill Taxonomy, Normalization Rules, Adjacency Graph, and Learning Catalog

export const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export const PROFICIENCY_SCORE = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Expert: 4,
};

export const EVIDENCE_TYPES = [
  'Previous project',
  'Manager review',
  'Work summary',
  'Certificate',
  'Employee self-report',
  'Inferred (Requires confirmation)',
];

// Evidence reliability weights: self-reported & unconfirmed inferred skills are explicitly weighted lower
export const EVIDENCE_WEIGHTS = {
  'Previous project': 1.0,
  'Manager review': 0.9,
  'Work summary': 0.85,
  Certificate: 0.75,
  'Employee self-report': 0.45,
  'Inferred (Requires confirmation)': 0.35,
};

export const DEPARTMENTS = [
  'Engineering',
  'Data Analytics',
  'Finance',
  'Operations',
  'Product',
  'Sales',
  'Marketing',
  'Customer Support',
];

// Canonical skills with categories, synonyms, adjacent skills, and training paths
export const SKILL_TAXONOMY = [
  {
    name: 'Python',
    category: 'Engineering & Data',
    synonyms: ['python', 'python programming', 'python3', 'py', 'pandas', 'numpy'],
    adjacent: ['Data Engineering', 'Time-Series Forecasting', 'Machine Learning', 'SQL', 'ETL Pipelines'],
    learning: { course: 'Applied Python for Production Data Systems', weeks: 4, cost: 1200, provider: 'Internal Data Guild' },
  },
  {
    name: 'SQL',
    category: 'Engineering & Data',
    synonyms: ['sql', 'structured query language', 't-sql', 'pl/sql', 'mysql', 'sql queries', 'bigquery sql'],
    adjacent: ['PostgreSQL', 'Data Engineering', 'Retail Analytics', 'Data Visualization', 'ETL Pipelines'],
    learning: { course: 'Analytical SQL & Query Optimization', weeks: 3, cost: 800, provider: 'Nimbus Academy' },
  },
  {
    name: 'PostgreSQL',
    category: 'Engineering & Data',
    synonyms: ['postgresql', 'postgre sql', 'postgres', 'psql', 'pg'],
    adjacent: ['SQL', 'Data Engineering', 'Backend Architecture', 'ETL Pipelines'],
    learning: { course: 'PostgreSQL Data Modeling & Performance', weeks: 3, cost: 950, provider: 'Nimbus Academy' },
  },
  {
    name: 'Data Engineering',
    category: 'Engineering & Data',
    synonyms: ['data engineering', 'data engineer', 'data pipelines', 'data warehouse', 'data warehousing', 'snowflake', 'dbt'],
    adjacent: ['ETL Pipelines', 'Apache Spark', 'Python', 'SQL', 'PostgreSQL', 'Cloud Infrastructure'],
    learning: { course: 'Modern Data Engineering & Warehousing Bootcamp', weeks: 6, cost: 2400, provider: 'Coursera Enterprise' },
  },
  {
    name: 'ETL Pipelines',
    category: 'Engineering & Data',
    synonyms: ['etl', 'etl pipelines', 'elt', 'airflow', 'data ingestion', 'batch processing'],
    adjacent: ['Data Engineering', 'Python', 'SQL', 'Apache Spark'],
    learning: { course: 'Production ETL & Workflow Orchestration', weeks: 4, cost: 1500, provider: 'Internal Data Guild' },
  },
  {
    name: 'Apache Spark',
    category: 'Engineering & Data',
    synonyms: ['spark', 'apache spark', 'pyspark', 'distributed data processing'],
    adjacent: ['Data Engineering', 'ETL Pipelines', 'Python'],
    learning: { course: 'Distributed Processing with PySpark', weeks: 4, cost: 1800, provider: 'Databricks Learning' },
  },
  {
    name: 'Time-Series Forecasting',
    category: 'Analytics & AI',
    synonyms: [
      'time-series forecasting',
      'time series forecasting',
      'time series',
      'time-series',
      'forecasting',
      'demand forecasting',
      'arima',
      'prophet',
      'seasonal forecasting',
    ],
    adjacent: ['Statistical Modeling', 'Python', 'Machine Learning', 'Retail Analytics', 'Demand Planning', 'Excel'],
    learning: { course: 'Applied Time-Series & Demand Forecasting', weeks: 5, cost: 1900, provider: 'Coursera Enterprise' },
  },
  {
    name: 'Machine Learning',
    category: 'Analytics & AI',
    synonyms: ['machine learning', 'ml', 'scikit-learn', 'sklearn', 'predictive modeling', 'xgboost'],
    adjacent: ['Python', 'Time-Series Forecasting', 'Statistical Modeling', 'Data Engineering'],
    learning: { course: 'Applied Machine Learning for Retail', weeks: 8, cost: 2800, provider: 'Nimbus AI Lab' },
  },
  {
    name: 'Statistical Modeling',
    category: 'Analytics & AI',
    synonyms: ['statistical modeling', 'statistics', 'hypothesis testing', 'regression', 'econometrics', 'a/b testing'],
    adjacent: ['Time-Series Forecasting', 'Machine Learning', 'Retail Analytics', 'Python', 'Excel'],
    learning: { course: 'Applied Statistical Inference & Experimentation', weeks: 4, cost: 1100, provider: 'Nimbus Academy' },
  },
  {
    name: 'React',
    category: 'Frontend & Product',
    synonyms: ['react', 'reactjs', 'react.js', 'react js', 'next.js', 'nextjs'],
    adjacent: ['Frontend Development', 'TypeScript', 'JavaScript', 'Data Visualization', 'Tailwind CSS'],
    learning: { course: 'Enterprise React & State Architecture', weeks: 4, cost: 1400, provider: 'Frontend Masters' },
  },
  {
    name: 'Frontend Development',
    category: 'Frontend & Product',
    synonyms: ['frontend development', 'front-end development', 'frontend', 'front end', 'ui engineering', 'web ui'],
    adjacent: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Data Visualization', 'UX Design'],
    learning: { course: 'Modern Frontend Engineering Track', weeks: 5, cost: 1600, provider: 'Frontend Masters' },
  },
  {
    name: 'TypeScript',
    category: 'Frontend & Product',
    synonyms: ['typescript', 'ts'],
    adjacent: ['JavaScript', 'React', 'Frontend Development', 'Node.js'],
    learning: { course: 'Type-Safe Applications with TypeScript', weeks: 3, cost: 900, provider: 'Frontend Masters' },
  },
  {
    name: 'JavaScript',
    category: 'Frontend & Product',
    synonyms: ['javascript', 'js', 'es6', 'ecmascript'],
    adjacent: ['TypeScript', 'React', 'Frontend Development', 'Node.js', 'REST API Development'],
    learning: { course: 'Modern JavaScript Engineering', weeks: 3, cost: 850, provider: 'Nimbus Academy' },
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend & Product',
    synonyms: ['tailwind', 'tailwind css', 'tailwindcss', 'css', 'design systems'],
    adjacent: ['Frontend Development', 'React', 'UX Design'],
    learning: { course: 'Design Systems & Utility-First CSS', weeks: 2, cost: 600, provider: 'Nimbus Academy' },
  },
  {
    name: 'REST API Development',
    category: 'Engineering & Data',
    synonyms: ['rest api', 'rest apis', 'rest api development', 'restful apis', 'api integration', 'fastapi', 'express'],
    adjacent: ['Node.js', 'Python', 'Backend Architecture', 'Frontend Development'],
    learning: { course: 'Designing Resilient REST & GraphQL APIs', weeks: 3, cost: 1100, provider: 'Internal Engineering Guild' },
  },
  {
    name: 'Node.js',
    category: 'Engineering & Data',
    synonyms: ['node', 'nodejs', 'node.js', 'express.js'],
    adjacent: ['JavaScript', 'TypeScript', 'REST API Development', 'Backend Architecture'],
    learning: { course: 'Scalable Services with Node.js', weeks: 4, cost: 1300, provider: 'Internal Engineering Guild' },
  },
  {
    name: 'Backend Architecture',
    category: 'Engineering & Data',
    synonyms: ['backend architecture', 'backend development', 'microservices', 'distributed systems', 'system design'],
    adjacent: ['Node.js', 'REST API Development', 'PostgreSQL', 'Cloud Infrastructure'],
    learning: { course: 'Distributed Backend Architecture', weeks: 6, cost: 2200, provider: 'Internal Engineering Guild' },
  },
  {
    name: 'Cloud Infrastructure',
    category: 'Engineering & Data',
    synonyms: ['cloud infrastructure', 'aws', 'gcp', 'google cloud', 'azure', 'terraform', 'kubernetes', 'docker'],
    adjacent: ['Data Engineering', 'Backend Architecture', 'DevOps & CI/CD'],
    learning: { course: 'Cloud Architecture & Kubernetes Fundamentals', weeks: 5, cost: 2100, provider: 'Cloud Certification Track' },
  },
  {
    name: 'DevOps & CI/CD',
    category: 'Engineering & Data',
    synonyms: ['devops', 'ci/cd', 'github actions', 'jenkins', 'observability', 'site reliability'],
    adjacent: ['Cloud Infrastructure', 'Backend Architecture'],
    learning: { course: 'Automated CI/CD & Production Reliability', weeks: 4, cost: 1400, provider: 'Internal Engineering Guild' },
  },
  {
    name: 'Data Visualization',
    category: 'Analytics & AI',
    synonyms: ['data visualization', 'bi dashboards', 'tableau', 'power bi', 'looker', 'recharts', 'd3.js', 'dashboarding'],
    adjacent: ['SQL', 'Retail Analytics', 'Frontend Development', 'Excel', 'Product Analytics'],
    learning: { course: 'Executive Data Storytelling & BI Dashboards', weeks: 3, cost: 950, provider: 'Nimbus Academy' },
  },
  {
    name: 'Retail Analytics',
    category: 'Retail & Domain',
    synonyms: ['retail analytics', 'merchandising analytics', 'store analytics', 'omnichannel analytics', 'pos analytics', 'sku analytics'],
    adjacent: ['Demand Planning', 'Inventory Optimization', 'SQL', 'Data Visualization', 'Time-Series Forecasting', 'Excel'],
    learning: { course: 'Retail KPI & Omnichannel Analytics', weeks: 3, cost: 1000, provider: 'Nimbus Retail Institute' },
  },
  {
    name: 'Demand Planning',
    category: 'Retail & Domain',
    synonyms: ['demand planning', 'sales forecasting', 'replenishment planning', 'assortment planning'],
    adjacent: ['Time-Series Forecasting', 'Retail Analytics', 'Inventory Optimization', 'Supply Chain Management'],
    learning: { course: 'Enterprise Demand & Replenishment Planning', weeks: 4, cost: 1300, provider: 'Nimbus Retail Institute' },
  },
  {
    name: 'Inventory Optimization',
    category: 'Retail & Domain',
    synonyms: ['inventory optimization', 'inventory management', 'safety stock', 'stock allocation', 'sku replenishment'],
    adjacent: ['Supply Chain Management', 'Demand Planning', 'Retail Analytics', 'Excel'],
    learning: { course: 'Multi-Echelon Inventory Optimization', weeks: 4, cost: 1400, provider: 'Nimbus Retail Institute' },
  },
  {
    name: 'Supply Chain Management',
    category: 'Retail & Domain',
    synonyms: ['supply chain', 'supply chain management', 'logistics', 'fulfillment operations', 'vendor management'],
    adjacent: ['Inventory Optimization', 'Demand Planning', 'Operations Research'],
    learning: { course: 'Agile Retail Supply Chain Operations', weeks: 4, cost: 1250, provider: 'Nimbus Retail Institute' },
  },
  {
    name: 'Merchandising Strategy',
    category: 'Retail & Domain',
    synonyms: ['merchandising', 'merchandising strategy', 'category management', 'pricing strategy', 'markdown optimization'],
    adjacent: ['Retail Analytics', 'Demand Planning', 'Customer Segmentation'],
    learning: { course: 'Data-Driven Retail Merchandising', weeks: 3, cost: 1100, provider: 'Nimbus Retail Institute' },
  },
  {
    name: 'Excel',
    category: 'Finance & Operations',
    synonyms: ['excel', 'microsoft excel', 'spreadsheets', 'vba', 'pivot tables', 'power query'],
    adjacent: ['Financial Modeling', 'SQL', 'Retail Analytics', 'Data Visualization'],
    learning: { course: 'Advanced Excel & Power Query Modeling', weeks: 2, cost: 500, provider: 'Nimbus Academy' },
  },
  {
    name: 'Financial Modeling',
    category: 'Finance & Operations',
    synonyms: ['financial modeling', 'fp&a', 'budget forecasting', 'variance analysis', 'unit economics'],
    adjacent: ['Excel', 'Time-Series Forecasting', 'Statistical Modeling', 'SQL'],
    learning: { course: 'Quantitative Financial & Scenario Modeling', weeks: 4, cost: 1300, provider: 'Finance Guild' },
  },
  {
    name: 'Customer Segmentation',
    category: 'Analytics & AI',
    synonyms: ['customer segmentation', 'cohort analysis', 'crm analytics', 'rfm analysis', 'loyalty analytics'],
    adjacent: ['Retail Analytics', 'Statistical Modeling', 'SQL', 'Product Analytics'],
    learning: { course: 'Customer Lifecycle & Cohort Modeling', weeks: 3, cost: 1050, provider: 'Nimbus Academy' },
  },
  {
    name: 'Product Analytics',
    category: 'Frontend & Product',
    synonyms: ['product analytics', 'funnel analysis', 'mixpanel', 'amplitude', 'ga4', 'conversion optimization'],
    adjacent: ['SQL', 'Statistical Modeling', 'Data Visualization', 'UX Design'],
    learning: { course: 'Product Metrics & Experimentation', weeks: 3, cost: 1100, provider: 'Product Guild' },
  },
  {
    name: 'UX Design',
    category: 'Frontend & Product',
    synonyms: ['ux design', 'ui/ux', 'figma', 'user research', 'prototyping', 'interaction design'],
    adjacent: ['Frontend Development', 'Tailwind CSS', 'Product Analytics'],
    learning: { course: 'Enterprise Product & Dashboard UX', weeks: 4, cost: 1300, provider: 'Design Guild' },
  },
  {
    name: 'Project Management',
    category: 'Finance & Operations',
    synonyms: ['project management', 'agile', 'scrum', 'stakeholder management', 'program management', 'jira'],
    adjacent: ['Product Strategy', 'Supply Chain Management'],
    learning: { course: 'Cross-Functional Delivery Leadership', weeks: 3, cost: 900, provider: 'Nimbus Academy' },
  },
  {
    name: 'Customer Experience Operations',
    category: 'Retail & Domain',
    synonyms: ['customer support', 'cx operations', 'zendesk', 'ticket triage', 'voice of customer'],
    adjacent: ['Customer Segmentation', 'Retail Analytics', 'Excel'],
    learning: { course: 'Quantitative Voice-of-Customer Analytics', weeks: 3, cost: 800, provider: 'Nimbus Academy' },
  },
];

// Domain expectations per department/title used ONLY to detect when a match is "Hidden Talent"
// (i.e. employee's current job title/department does not conventionally suggest the target skill/role)
export const ROLE_EXPECTED_DEPARTMENTS = {
  'Data Engineer': ['Data Analytics', 'Engineering'],
  'Time-Series Forecasting Specialist': ['Data Analytics'],
  'Frontend Developer': ['Engineering', 'Product'],
  'Retail Domain Specialist': ['Operations', 'Sales', 'Product'],
  'ML Engineer': ['Data Analytics', 'Engineering'],
  'Backend Engineer': ['Engineering'],
  'Product Analyst': ['Product', 'Data Analytics'],
  'UX Designer': ['Product', 'Engineering'],
};

export const TITLE_SKILL_SIGNALS = {
  'Time-Series Forecasting': ['data scientist', 'forecast', 'ml ', 'machine learning', 'quant', 'statistician', 'analytics'],
  'Data Engineering': ['data engineer', 'etl', 'platform engineer', 'analytics engineer', 'infrastructure'],
  'Frontend Development': ['frontend', 'front-end', 'ui ', 'react', 'web developer', 'full stack', 'full-stack'],
  React: ['frontend', 'front-end', 'ui ', 'react', 'web developer', 'full stack', 'full-stack'],
  'Retail Analytics': ['retail', 'merchandising', 'category', 'store', 'inventory', 'supply chain'],
  'Machine Learning': ['ml ', 'machine learning', 'data scientist', 'ai '],
  Python: ['engineer', 'developer', 'data scientist', 'ml ', 'quant'],
  SQL: ['data', 'analyst', 'engineer', 'bi ', 'database'],
};
