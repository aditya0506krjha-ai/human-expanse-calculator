import { SKILL_TAXONOMY } from '../data/skillTaxonomy.js';

const cleanToken = (str) =>
  String(str || '')
    .toLowerCase()
    .replace(/[._/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function buildTaxonomyIndex(taxonomy = SKILL_TAXONOMY) {
  const aliasMap = new Map();
  const skillMap = new Map();

  for (const item of taxonomy) {
    skillMap.set(item.name.toLowerCase(), item);
    aliasMap.set(cleanToken(item.name), item.name);
    for (const syn of item.synonyms || []) {
      aliasMap.set(cleanToken(syn), item.name);
    }
  }

  return { aliasMap, skillMap };
}

export function normalizeSkillName(rawInput, taxonomy = SKILL_TAXONOMY) {
  if (!rawInput || typeof rawInput !== 'string') {
    return { canonical: '', matched: false, category: 'Uncategorized', matchedAlias: null };
  }

  const { aliasMap, skillMap } = buildTaxonomyIndex(taxonomy);
  const cleaned = cleanToken(rawInput);

  if (aliasMap.has(cleaned)) {
    const canonical = aliasMap.get(cleaned);
    const entry = skillMap.get(canonical.toLowerCase());
    return {
      canonical,
      matched: true,
      category: entry?.category || 'General',
      matchedAlias: rawInput.trim(),
    };
  }

  // Try stripping common suffixes like "programming", "development", "skills"
  const stripped = cleaned
    .replace(/\b(programming|skills|language|framework|library|experience)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (stripped && aliasMap.has(stripped)) {
    const canonical = aliasMap.get(stripped);
    const entry = skillMap.get(canonical.toLowerCase());
    return {
      canonical,
      matched: true,
      category: entry?.category || 'General',
      matchedAlias: rawInput.trim(),
    };
  }

  // Title-case fallback for unmapped custom skill
  const titleCased = rawInput
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    canonical: titleCased,
    matched: false,
    category: 'Custom / Unmapped',
    matchedAlias: null,
  };
}

export function getAdjacentSkills(skillName, taxonomy = SKILL_TAXONOMY) {
  const norm = normalizeSkillName(skillName, taxonomy).canonical;
  const entry = taxonomy.find((s) => s.name.toLowerCase() === norm.toLowerCase());
  return entry?.adjacent || [];
}

export function getLearningRecommendation(skillName, taxonomy = SKILL_TAXONOMY) {
  const norm = normalizeSkillName(skillName, taxonomy).canonical;
  const entry = taxonomy.find((s) => s.name.toLowerCase() === norm.toLowerCase());
  return (
    entry?.learning || {
      course: `Applied ${norm} Workshop`,
      weeks: 4,
      cost: 1200,
      provider: 'Nimbus Academy (Illustrative)',
    }
  );
}
