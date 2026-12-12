import {
  EVIDENCE_WEIGHTS,
  PROFICIENCY_SCORE,
  ROLE_EXPECTED_DEPARTMENTS,
  SKILL_TAXONOMY,
  TITLE_SKILL_SIGNALS,
} from '../data/skillTaxonomy.js';
import { getAdjacentSkills } from './skillNormalization.js';

export const DEFAULT_SCORING_WEIGHTS = {
  proficiency: 35,
  evidence: 30,
  availability: 20,
  experience: 15,
};

export function detectHiddenTalent(employee, role) {
  const titleLower = (employee.title || '').toLowerCase();
  const expectedDepts = ROLE_EXPECTED_DEPARTMENTS[role.title] || [];
  const primarySkills = (role.requiredSkills || []).filter((s) => s.required).map((s) => s.name);

  let titleSuggestsSkill = false;
  for (const skillName of primarySkills) {
    const signals = TITLE_SKILL_SIGNALS[skillName] || [skillName.toLowerCase()];
    if (signals.some((sig) => titleLower.includes(sig))) {
      titleSuggestsSkill = true;
      break;
    }
  }

  const deptMatchesRole = expectedDepts.length === 0 || expectedDepts.includes(employee.department);

  // Hidden talent: title does not suggest the required skill AND either department differs or title is non-obvious
  const isHidden = !titleSuggestsSkill && (!deptMatchesRole || !titleLower.includes(role.title.toLowerCase().split(' ')[0]));
  const reason = isHidden
    ? `Current role "${employee.title}" (${employee.department}) does not conventionally signal ${primarySkills[0] || role.title}, yet verified skill evidence qualifies them.`
    : null;

  return { isHidden, reason };
}

export function evaluateCandidateForRole(employee, role, weights = DEFAULT_SCORING_WEIGHTS, taxonomy = SKILL_TAXONOMY) {
  const reqSkills = role.requiredSkills || [];
  const minAvail = role.minAvailability ?? 50;

  // Normalize weights to sum to 100
  const weightSum =
    (weights.proficiency || 0) +
    (weights.evidence || 0) +
    (weights.availability || 0) +
    (weights.experience || 0) || 100;

  const wProf = (weights.proficiency || 0) / weightSum;
  const wEvid = (weights.evidence || 0) / weightSum;
  const wAvail = (weights.availability || 0) / weightSum;
  const wExp = (weights.experience || 0) / weightSum;

  const empSkillMap = new Map((employee.skills || []).map((s) => [s.name.toLowerCase(), s]));

  const matchedSkills = [];
  const missingSkills = [];
  const adjacentMatches = [];
  const failedMandatoryConstraints = [];

  let profPointsTotal = 0;
  let evidPointsTotal = 0;

  for (const req of reqSkills) {
    const empSkill = empSkillMap.get(req.name.toLowerCase());
    const reqLevel = PROFICIENCY_SCORE[req.minProficiency] || 2;

    if (empSkill) {
      const empLevel = PROFICIENCY_SCORE[empSkill.proficiency] || 1;
      const diff = empLevel - reqLevel;

      let skillProfScore = 0;
      if (diff >= 1) skillProfScore = 100;
      else if (diff === 0) skillProfScore = 96;
      else if (diff === -1) skillProfScore = 62;
      else skillProfScore = 35;

      const evWeight = EVIDENCE_WEIGHTS[empSkill.evidenceType] ?? 0.45;
      const skillEvScore = Math.round(evWeight * 100);

      profPointsTotal += skillProfScore;
      evidPointsTotal += skillEvScore;

      const isUnconfirmedInference = empSkill.evidenceType === 'Inferred (Requires confirmation)';
      const meetsProficiency = empLevel >= reqLevel && !isUnconfirmedInference;
      if (req.required && isUnconfirmedInference) {
        failedMandatoryConstraints.push(
          `${req.name}: inferred skill requires employee confirmation before project staffing`
        );
      } else if (req.required && !meetsProficiency) {
        failedMandatoryConstraints.push(
          `${req.name}: holds ${empSkill.proficiency}, requires ${req.minProficiency}`
        );
      }

      matchedSkills.push({
        name: empSkill.name,
        proficiency: empSkill.proficiency,
        requiredProficiency: req.minProficiency,
        required: req.required,
        meetsProficiency,
        evidenceType: empSkill.evidenceType,
        evidenceText: empSkill.evidenceText,
        verified: empSkill.verified,
        evidenceScore: skillEvScore,
      });
    } else {
      // Check adjacent skills
      const adjList = getAdjacentSkills(req.name, taxonomy);
      const heldAdjacent = (employee.skills || []).filter((s) => adjList.includes(s.name));

      if (heldAdjacent.length > 0) {
        profPointsTotal += 40;
        const bestAdj = heldAdjacent[0];
        evidPointsTotal += Math.round((EVIDENCE_WEIGHTS[bestAdj.evidenceType] ?? 0.45) * 65);
        adjacentMatches.push({
          missingSkill: req.name,
          required: req.required,
          viaSkills: heldAdjacent.map((a) => `${a.name} (${a.proficiency})`),
        });
      }

      missingSkills.push({
        name: req.name,
        minProficiency: req.minProficiency,
        required: req.required,
        hasAdjacent: heldAdjacent.length > 0,
      });

      if (req.required) {
        failedMandatoryConstraints.push(`Missing mandatory skill: ${req.name} (${req.minProficiency}+)`);
      }
    }
  }

  // Hard constraint: availability
  const availabilityOk = employee.availabilityPct >= minAvail;
  if (!availabilityOk) {
    failedMandatoryConstraints.push(
      `Availability ${employee.availabilityPct}% is below minimum ${minAvail}% required`
    );
  }

  const skillCount = Math.max(1, reqSkills.length);
  const proficiencyComponent = Math.round(profPointsTotal / skillCount);
  const evidenceComponent = Math.round(evidPointsTotal / skillCount);
  const availabilityComponent = Math.min(100, Math.max(0, employee.availabilityPct));

  // Relevant project experience (strictly from work history & years, zero protected traits)
  const reqSkillKeywords = reqSkills.flatMap((s) =>
    s.name
      .toLowerCase()
      .split(/[\s-]+/)
      .filter((tok) => tok.length >= 3)
  );
  const relevantProjects = (employee.projectHistory || []).filter((ph) => {
    const blob = `${ph.project} ${ph.outcome} ${ph.role}`.toLowerCase();
    return reqSkillKeywords.some((kw) => blob.includes(kw));
  });
  const experienceComponent = Math.min(
    100,
    Math.round(Math.min(60, (employee.experienceYears || 1) * 10) + Math.min(40, relevantProjects.length * 20))
  );

  const matchScore = Math.round(
    proficiencyComponent * wProf +
      evidenceComponent * wEvid +
      availabilityComponent * wAvail +
      experienceComponent * wExp
  );

  const passesHardConstraints = failedMandatoryConstraints.length === 0;
  const { isHidden, reason: hiddenReason } = detectHiddenTalent(employee, role);

  // Build explainable reasons list traceable to employee data
  const reasons = [];
  for (const ms of matchedSkills.filter((m) => m.meetsProficiency).slice(0, 3)) {
    reasons.push(
      `${ms.proficiency} ${ms.name} backed by ${ms.evidenceType.toLowerCase()} ("${ms.evidenceText}")`
    );
  }
  if (availabilityOk) {
    reasons.push(`${employee.availabilityPct}% availability meets the >=${minAvail}% requirement.`);
  }
  if (relevantProjects.length > 0) {
    reasons.push(`Relevant past project: ${relevantProjects[0].project}.`);
  }
  if (matchedSkills.some((m) => !m.verified)) {
    reasons.push('Note: Includes self-reported skill(s) weighted lower than verified project evidence.');
  }

  return {
    employee,
    roleId: role.id,
    roleTitle: role.title,
    matchScore,
    passesHardConstraints,
    availabilityOk,
    failedMandatoryConstraints,
    scoreBreakdown: {
      proficiency: proficiencyComponent,
      evidence: evidenceComponent,
      availability: availabilityComponent,
      experience: experienceComponent,
    },
    matchedSkills,
    missingSkills,
    adjacentMatches,
    isHiddenTalent: isHidden && matchedSkills.some((m) => m.meetsProficiency && m.verified),
    hiddenReason,
    reasons,
    relevantProjects,
  };
}

export function rankCandidatesForRole(employees, role, weights = DEFAULT_SCORING_WEIGHTS, options = {}) {
  const { includeZeroMatches = false, taxonomy = SKILL_TAXONOMY } = options;
  const evaluated = employees.map((emp) => evaluateCandidateForRole(emp, role, weights, taxonomy));

  const filtered = includeZeroMatches
    ? evaluated
    : evaluated.filter((c) => c.matchedSkills.length > 0 || c.adjacentMatches.length > 0);

  // Sort: hard-constraint passing candidates always rank above failed candidates, then by matchScore desc
  return filtered.sort((a, b) => {
    if (a.passesHardConstraints !== b.passesHardConstraints) {
      return a.passesHardConstraints ? -1 : 1;
    }
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return b.scoreBreakdown.evidence - a.scoreBreakdown.evidence;
  });
}
