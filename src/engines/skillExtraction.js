import { SKILL_TAXONOMY } from '../data/skillTaxonomy.js';
import { normalizeSkillName } from './skillNormalization.js';

// Evidence-grounded proficiency cues: never invent proficiency when cues are absent
const PROFICIENCY_CUES = [
  { level: 'Expert', patterns: [/\b(architected|led|spearheaded|owned|productionized|principal|mastered|expert)\b/i] },
  { level: 'Advanced', patterns: [/\b(automated|designed|optimized|implemented|developed|integrated|built|advanced|extensive)\b/i] },
  { level: 'Intermediate', patterns: [/\b(used|worked with|participated|queried|maintained|created|intermediate|supported)\b/i] },
  { level: 'Beginner', patterns: [/\b(learning|practicing|assisted|familiar|introductory|basic|beginner|studied)\b/i] },
];

function inferProficiencyFromClause(clause) {
  for (const cue of PROFICIENCY_CUES) {
    if (cue.patterns.some((rx) => rx.test(clause))) {
      return cue.level;
    }
  }
  return null; // Explicitly return null when evidence doesn't support estimating proficiency
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Deterministic local skill extraction engine.
 * Extracts only skills explicitly present in text, maps to canonical taxonomy,
 * preserves original phrase, and estimates proficiency only when evidence supports it.
 */
export function extractSkillsLocally(text, sourceType = 'Work summary', taxonomy = SKILL_TAXONOMY) {
  if (!text || !text.trim()) return [];

  const clauses = text
    .split(/(?<=[.!?;\n])\s+/)
    .map((c) => c.trim())
    .filter(Boolean);

  const foundMap = new Map();

  for (const entry of taxonomy) {
    const candidates = [entry.name, ...(entry.synonyms || [])].sort((a, b) => b.length - a.length);

    for (const alias of candidates) {
      // Match whole token/phrase safely
      const rx = new RegExp(`(^|[^a-z0-9])${escapeRegex(alias)}([^a-z0-9]|$)`, 'i');
      for (const clause of clauses) {
        const match = clause.match(rx);
        if (match) {
          const matchedText = clause.slice(
            match.index + match[1].length,
            match.index + match[0].length - match[2].length
          );
          const norm = normalizeSkillName(entry.name, taxonomy);
          const estimatedProficiency = inferProficiencyFromClause(clause);

          // Confidence is grounded in exactness of alias match & presence of concrete action verbs
          const baseConfidence = alias.toLowerCase() === entry.name.toLowerCase() ? 0.92 : 0.86;
          const evidenceBonus = estimatedProficiency ? 0.05 : -0.08;
          const confidence = Math.min(0.98, Math.max(0.55, Number((baseConfidence + evidenceBonus).toFixed(2))));

          if (!foundMap.has(norm.canonical)) {
            foundMap.set(norm.canonical, {
              id: `ext-${norm.canonical.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
              rawSkill: matchedText,
              normalizedSkill: norm.canonical,
              category: norm.category,
              estimatedProficiency,
              evidenceSource: sourceType,
              confidence,
              originalPhrase: clause,
              approved: true,
            });
          }
          break;
        }
      }
      if (foundMap.has(entry.name)) break;
    }
  }

  return Array.from(foundMap.values());
}

/**
 * Attempts server-side Gemini extraction when configured, otherwise falls back
 * seamlessly to deterministic local extraction.
 */
export async function extractSkills(text, sourceType = 'Work summary', taxonomy = SKILL_TAXONOMY) {
  const endpoint = import.meta.env.VITE_AI_ENDPOINT;
  if (endpoint && import.meta.env.VITE_USE_REMOTE_AI === 'true') {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'skills',
          text,
          canonicalSkills: taxonomy.map((t) => t.name),
        }),
      });
      if (res.ok) {
        const payload = await res.json();
        if (!payload.fallback && Array.isArray(payload.result)) {
          return {
            engine: 'Gemini AI (Server Proxy)',
            skills: payload.result.map((item, i) => ({
              id: `ai-${i}-${Date.now()}`,
              rawSkill: item.rawSkill,
              normalizedSkill: normalizeSkillName(item.normalizedSkill || item.rawSkill, taxonomy).canonical,
              category: normalizeSkillName(item.normalizedSkill || item.rawSkill, taxonomy).category,
              estimatedProficiency: item.estimatedProficiency || null,
              evidenceSource: item.evidenceSource || sourceType,
              confidence: item.confidence || 0.85,
              originalPhrase: item.originalPhrase || text.slice(0, 120),
              approved: true,
            })),
          };
        }
      }
    } catch {
      // Automatic fallback below
    }
  }

  return {
    engine: 'Deterministic Taxonomy Engine (Local)',
    skills: extractSkillsLocally(text, sourceType, taxonomy),
  };
}
