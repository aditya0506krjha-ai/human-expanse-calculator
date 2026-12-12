import { SKILL_TAXONOMY } from '../data/skillTaxonomy.js';
import { extractSkillsLocally } from './skillExtraction.js';

const ROLE_BLUEPRINTS = [
  {
    triggerSkills: ['Data Engineering', 'ETL Pipelines', 'Apache Spark', 'PostgreSQL'],
    triggerKeywords: ['data engineer', 'data engineering', 'pipeline', 'warehouse'],
    title: 'Data Engineer',
    defaultSkills: [
      { name: 'Data Engineering', minProficiency: 'Advanced', required: true },
      { name: 'Python', minProficiency: 'Advanced', required: true },
      { name: 'SQL', minProficiency: 'Advanced', required: true },
      { name: 'ETL Pipelines', minProficiency: 'Intermediate', required: false },
    ],
  },
  {
    triggerSkills: ['Time-Series Forecasting', 'Statistical Modeling', 'Machine Learning'],
    triggerKeywords: ['forecasting', 'time-series', 'time series', 'ml engineer', 'predictive'],
    title: 'Time-Series Forecasting Specialist',
    defaultSkills: [
      { name: 'Time-Series Forecasting', minProficiency: 'Advanced', required: true },
      { name: 'Python', minProficiency: 'Intermediate', required: true },
      { name: 'SQL', minProficiency: 'Intermediate', required: false },
    ],
  },
  {
    triggerSkills: ['Frontend Development', 'React', 'TypeScript', 'Data Visualization'],
    triggerKeywords: ['frontend', 'front-end', 'dashboard', 'ui', 'react'],
    title: 'Frontend Developer',
    defaultSkills: [
      { name: 'React', minProficiency: 'Advanced', required: true },
      { name: 'Frontend Development', minProficiency: 'Advanced', required: true },
      { name: 'Data Visualization', minProficiency: 'Intermediate', required: false },
      { name: 'REST API Development', minProficiency: 'Intermediate', required: false },
    ],
  },
  {
    triggerSkills: ['Retail Analytics', 'Demand Planning', 'Inventory Optimization', 'Merchandising Strategy'],
    triggerKeywords: ['retail', 'merchandising', 'store', 'inventory', 'supply chain'],
    title: 'Retail Domain Specialist',
    defaultSkills: [
      { name: 'Retail Analytics', minProficiency: 'Advanced', required: true },
      { name: 'Demand Planning', minProficiency: 'Intermediate', required: true },
      { name: 'Inventory Optimization', minProficiency: 'Intermediate', required: false },
    ],
  },
  {
    triggerSkills: ['Backend Architecture', 'REST API Development', 'Node.js', 'PostgreSQL'],
    triggerKeywords: ['backend', 'api', 'microservice'],
    title: 'Backend Engineer',
    defaultSkills: [
      { name: 'Backend Architecture', minProficiency: 'Advanced', required: true },
      { name: 'PostgreSQL', minProficiency: 'Advanced', required: true },
      { name: 'REST API Development', minProficiency: 'Advanced', required: true },
    ],
  },
  {
    triggerSkills: ['Cloud Infrastructure', 'DevOps & CI/CD'],
    triggerKeywords: ['cloud', 'devops', 'kubernetes', 'terraform', 'infrastructure'],
    title: 'Cloud & Platform Engineer',
    defaultSkills: [
      { name: 'Cloud Infrastructure', minProficiency: 'Advanced', required: true },
      { name: 'DevOps & CI/CD', minProficiency: 'Advanced', required: true },
    ],
  },
];

function inferProjectName(text) {
  const buildMatch = text.match(/\b(?:build|create|launch|develop)\s+(?:an?|the)\s+([a-z0-9\s-]{4,48}?)(?:\s+for|\s+that|\s+to|\.|,|$)/i);
  if (buildMatch && buildMatch[1]) {
    return buildMatch[1]
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
  return 'New Strategic Initiative';
}

function inferStartDays(text) {
  if (/within\s+(?:the\s+)?next\s+two\s+weeks|2\s+weeks|14\s+days/i.test(text)) return 14;
  if (/within\s+(?:a|one|the\s+next)\s+week|7\s+days|immediately/i.test(text)) return 7;
  if (/next\s+month|30\s+days|4\s+weeks/i.test(text)) return 30;
  return 14;
}

function inferDurationWeeks(text) {
  const weekMatch = text.match(/(\d+)\s+weeks?/i);
  if (weekMatch) return Number(weekMatch[1]);
  const monthMatch = text.match(/(\d+)\s+months?/i);
  if (monthMatch) return Number(monthMatch[1]) * 4;
  return 12;
}

function inferPriority(text) {
  if (/\b(urgent|critical|high priority|immediately|asap)\b/i.test(text)) return 'High';
  if (/\b(low priority|exploratory|nice to have)\b/i.test(text)) return 'Low';
  return 'High';
}

export function extractProjectRequirementsLocally(briefText, taxonomy = SKILL_TAXONOMY) {
  const text = (briefText || '').trim();
  if (!text) return null;

  const extractedSkills = extractSkillsLocally(text, 'Project brief', taxonomy);
  const extractedSkillNames = new Set(extractedSkills.map((s) => s.normalizedSkill));
  const lower = text.toLowerCase();

  const roles = [];
  for (const bp of ROLE_BLUEPRINTS) {
    const skillHit = bp.triggerSkills.some((s) => extractedSkillNames.has(s));
    const kwHit = bp.triggerKeywords.some((kw) => lower.includes(kw));

    if (skillHit || kwHit) {
      roles.push({
        id: `ROLE-${Date.now().toString().slice(-4)}-${roles.length + 1}`,
        title: bp.title,
        headcount: 1,
        minAvailability: 50,
        requiredSkills: bp.defaultSkills.map((rs) => ({ ...rs })),
        approvedCandidateIds: [],
      });
    }
  }

  // Fallback generic role if nothing matched specific blueprints
  if (roles.length === 0) {
    roles.push({
      id: `ROLE-${Date.now().toString().slice(-4)}-1`,
      title: 'Cross-Functional Specialist',
      headcount: 1,
      minAvailability: 50,
      requiredSkills:
        extractedSkills.length > 0
          ? extractedSkills.map((s) => ({ name: s.normalizedSkill, minProficiency: 'Intermediate', required: true }))
          : [{ name: 'Retail Analytics', minProficiency: 'Intermediate', required: true }],
      approvedCandidateIds: [],
    });
  }

  return {
    name: inferProjectName(text),
    description: text,
    status: 'Planned',
    priority: inferPriority(text),
    durationWeeks: inferDurationWeeks(text),
    startWithinDays: inferStartDays(text),
    initialExternalPlan: Math.max(1, Math.floor(roles.length / 2)),
    roles,
    extractedSkillCount: extractedSkills.length,
    engine: 'Deterministic Requirement Extractor (Local)',
  };
}
