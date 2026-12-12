import { PROFICIENCY_SCORE, SKILL_TAXONOMY } from '../data/skillTaxonomy.js';
import { SYNTHETIC_VALIDATION_SET } from '../data/projectsData.js';
import { getAdjacentSkills, getLearningRecommendation } from './skillNormalization.js';
import { DEFAULT_SCORING_WEIGHTS, rankCandidatesForRole } from './matchingEngine.js';

export function computeSkillGaps(employees, projects, taxonomy = SKILL_TAXONOMY) {
  const demandMap = new Map();

  for (const project of projects) {
    for (const role of project.roles || []) {
      for (const req of role.requiredSkills || []) {
        const key = req.name;
        if (!demandMap.has(key)) {
          demandMap.set(key, {
            skill: key,
            demandRoles: 0,
            highestRequiredProficiency: req.minProficiency,
            projects: new Set(),
            roleRefs: [],
          });
        }
        const entry = demandMap.get(key);
        entry.demandRoles += role.headcount || 1;
        entry.projects.add(project.name);
        entry.roleRefs.push({ projectName: project.name, roleTitle: role.title, minProficiency: req.minProficiency });
        if ((PROFICIENCY_SCORE[req.minProficiency] || 1) > (PROFICIENCY_SCORE[entry.highestRequiredProficiency] || 1)) {
          entry.highestRequiredProficiency = req.minProficiency;
        }
      }
    }
  }

  const gaps = [];
  for (const [skillName, demand] of demandMap.entries()) {
    const minScore = PROFICIENCY_SCORE[demand.highestRequiredProficiency] || 2;
    const adjNames = getAdjacentSkills(skillName, taxonomy);

    const employeesWithSkill = employees.filter((e) =>
      e.skills.some((s) => s.name.toLowerCase() === skillName.toLowerCase())
    );
    const qualifiedEmployees = employees.filter((e) =>
      e.skills.some(
        (s) =>
          s.name.toLowerCase() === skillName.toLowerCase() &&
          (PROFICIENCY_SCORE[s.proficiency] || 1) >= minScore
      )
    );
    const availableQualified = qualifiedEmployees.filter((e) => e.availabilityPct >= 50);
    const adjacentEmployees = employees.filter(
      (e) =>
        !employeesWithSkill.some((ew) => ew.id === e.id) &&
        e.skills.some((s) => adjNames.includes(s.name) && (PROFICIENCY_SCORE[s.proficiency] || 1) >= 2)
    );

    const deficit = Math.max(0, demand.demandRoles - availableQualified.length);
    let status = 'Covered';
    let severity = 'Low';

    if (availableQualified.length === 0 && qualifiedEmployees.length === 0) {
      status = 'Missing';
      severity = 'Critical';
    } else if (availableQualified.length === 0) {
      status = 'Partially Covered';
      severity = 'High';
    } else if (deficit > 0) {
      status = 'Partially Covered';
      severity = 'Moderate';
    }

    gaps.push({
      skill: skillName,
      demandCount: demand.demandRoles,
      highestRequiredProficiency: demand.highestRequiredProficiency,
      projectsCount: demand.projects.size,
      projects: Array.from(demand.projects),
      roleRefs: demand.roleRefs,
      totalWithSkill: employeesWithSkill.length,
      qualifiedCount: qualifiedEmployees.length,
      availableQualifiedCount: availableQualified.length,
      adjacentCount: adjacentEmployees.length,
      deficit,
      status,
      severity,
      employeesWithSkill,
      availableQualified,
      adjacentEmployees,
      learning: getLearningRecommendation(skillName, taxonomy),
      externalHireLikely: availableQualified.length === 0 && adjacentEmployees.length < 2,
    });
  }

  const sevRank = { Critical: 4, High: 3, Moderate: 2, Low: 1 };
  return gaps.sort((a, b) => sevRank[b.severity] - sevRank[a.severity] || b.demandCount - a.demandCount);
}

export function generateRecommendations(
  employees,
  projects,
  weights = DEFAULT_SCORING_WEIGHTS,
  taxonomy = SKILL_TAXONOMY
) {
  const recommendations = [];

  for (const project of projects) {
    for (const role of project.roles || []) {
      const ranked = rankCandidatesForRole(employees, role, weights, { taxonomy });
      const eligible = ranked.filter((c) => c.passesHardConstraints);
      const approvedIds = role.approvedCandidateIds || [];
      const primarySkill = role.requiredSkills[0]?.name || role.title;
      const learningInfo = getLearningRecommendation(primarySkill, taxonomy);

      // If role already has enough approved candidates, mark covered / internal move confirmed
      if (approvedIds.length >= (role.headcount || 1)) {
        const assignedNames = approvedIds
          .map((id) => employees.find((e) => e.id === id)?.name)
          .filter(Boolean);
        recommendations.push({
          id: `REC-${project.id}-${role.id}`,
          projectId: project.id,
          projectName: project.name,
          roleId: role.id,
          roleTitle: role.title,
          type: 'MOVE',
          status: 'Approved Internally',
          reason: `Role staffed internally via approved candidate (${assignedNames.join(', ')}).`,
          employeesConsidered: eligible.slice(0, 3),
          estimatedTime: 'Immediate (0–1 week)',
          estimatedCost: 0,
          expectedOutcome: `Avoids external contractor/hire for ${role.title}.`,
          confidence: 'High (Verified project evidence & availability)',
          isIllustrativeAssumption: true,
        });
        continue;
      }

      if (eligible.length > 0) {
        const top = eligible[0];
        const isCrossDept = top.isHiddenTalent;
        recommendations.push({
          id: `REC-${project.id}-${role.id}`,
          projectId: project.id,
          projectName: project.name,
          roleId: role.id,
          roleTitle: role.title,
          type: 'MOVE',
          status: 'Pending Human Approval',
          reason: isCrossDept
            ? `${top.employee.name} (${top.employee.title}, ${top.employee.department}) is an internal hidden-talent match at ${top.matchScore}% with ${top.employee.availabilityPct}% availability.`
            : `${top.employee.name} (${top.employee.title}) meets all mandatory skills at ${top.matchScore}% match with ${top.employee.availabilityPct}% availability.`,
          employeesConsidered: eligible.slice(0, 3),
          estimatedTime: '1–2 weeks onboarding',
          estimatedCost: 500,
          expectedOutcome: `Fills ${role.title} internally; saves ~5–7 weeks external recruitment cycle.`,
          confidence: top.matchedSkills.some((m) => !m.verified)
            ? 'Medium (Includes self-reported skill)'
            : 'High (Evidence-backed match)',
          isIllustrativeAssumption: true,
        });
      } else {
        // Check if there are strong near-miss / adjacent-skill candidates who can be TRAINed
        const trainable = ranked.filter(
          (c) =>
            c.availabilityOk &&
            c.failedMandatoryConstraints.length <= 2 &&
            (c.matchedSkills.length > 0 || c.adjacentMatches.length > 0)
        );

        const maxMissingWeeks = Math.max(
          learningInfo.weeks,
          ...(role.requiredSkills || []).map((rs) => getLearningRecommendation(rs.name, taxonomy).weeks)
        );
        const canFitTimeline =
          (project.startWithinDays || 14) >= 21 || maxMissingWeeks <= 4;

        if (trainable.length > 0 && canFitTimeline) {
          recommendations.push({
            id: `REC-${project.id}-${role.id}`,
            projectId: project.id,
            projectName: project.name,
            roleId: role.id,
            roleTitle: role.title,
            type: 'TRAIN',
            status: 'Recommended Action',
            reason: `No employee currently meets all mandatory ${role.title} levels with >=${role.minAvailability}% availability, but ${trainable[0].employee.name} holds adjacent/foundational skills (${trainable[0].failedMandatoryConstraints.join('; ')}).`,
            employeesConsidered: trainable.slice(0, 3),
            estimatedTime: `${learningInfo.weeks} weeks (${learningInfo.course})`,
            estimatedCost: learningInfo.cost,
            expectedOutcome: `Upskills internal employee to close ${primarySkill} gap without external recruiting fees.`,
            confidence: 'Medium (Contingent on training completion & mentor review)',
            isIllustrativeAssumption: true,
          });
        } else {
          // Check if blocked only by availability vs missing capability
          const unavailableExperts = ranked.filter((c) => !c.availabilityOk && c.matchScore >= 65);
          recommendations.push({
            id: `REC-${project.id}-${role.id}`,
            projectId: project.id,
            projectName: project.name,
            roleId: role.id,
            roleTitle: role.title,
            type: 'HIRE',
            status: 'External Sourcing Needed',
            reason:
              unavailableExperts.length > 0
                ? `Qualified internal specialists (${unavailableExperts.map((u) => `${u.employee.name} at ${u.employee.availabilityPct}% avail`).join(', ')}) are over-allocated on critical work, and start window (${project.startWithinDays} days) is too short for upskilling.`
                : `Required ${primarySkill} proficiency (${role.requiredSkills[0]?.minProficiency}) is unavailable internally within the ${project.startWithinDays}-day start window.`,
            employeesConsidered: ranked.slice(0, 2),
            estimatedTime: '6–8 weeks external hiring (illustrative)',
            estimatedCost: 18000,
            expectedOutcome: `Secures dedicated ${role.title} capacity without disrupting active projects.`,
            confidence: 'High (Verified capacity/skill shortage)',
            isIllustrativeAssumption: true,
          });
        }
      }
    }
  }

  return recommendations;
}

export function evaluateSuccessMetrics(
  employees,
  projects,
  weights = DEFAULT_SCORING_WEIGHTS,
  taxonomy = SKILL_TAXONOMY
) {
  let totalRoles = 0;
  let internallyFillableRoles = 0;
  let totalRecommendedCandidates = 0;
  let hiddenTalentRecommended = 0;

  for (const project of projects) {
    for (const role of project.roles || []) {
      totalRoles += role.headcount || 1;
      const ranked = rankCandidatesForRole(employees, role, weights, { taxonomy });
      const eligible = ranked.filter((c) => c.passesHardConstraints);
      if (eligible.length > 0) {
        internallyFillableRoles += Math.min(role.headcount || 1, eligible.length);
        const topSlice = eligible.slice(0, 2);
        totalRecommendedCandidates += topSlice.length;
        hiddenTalentRecommended += topSlice.filter((c) => c.isHiddenTalent).length;
      }
    }
  }

  const internalFillRate = totalRoles ? Math.round((internallyFillableRoles / totalRoles) * 100) : 0;
  const hiddenTalentRate = totalRecommendedCandidates
    ? Math.round((hiddenTalentRecommended / totalRecommendedCandidates) * 100)
    : 0;

  // Compute Top-3 Match Quality against the clearly disclosed synthetic validation set
  const validationResults = SYNTHETIC_VALIDATION_SET.map((benchmark) => {
    const proj = projects.find((p) => p.id === benchmark.projectId) || projects[0];
    const role = proj?.roles?.find((r) => r.id === benchmark.roleId);
    if (!role) {
      return {
        ...benchmark,
        passed: false,
        actualTopId: null,
        actualTopName: 'N/A',
        actualTop3: [],
        expectedNames: [],
      };
    }

    const rankedBenchmark = rankCandidatesForRole(employees, role, weights, { taxonomy });
    const eligible = rankedBenchmark.filter((c) => c.passesHardConstraints);
    const top1 = eligible[0];
    const top3 = eligible.slice(0, 3);
    const top3Ids = top3.map((c) => c.employee.id);

    const hitExpected = benchmark.expectedTopIds.some((id) => top3Ids.includes(id));
    const excludedCorrectly = (benchmark.mustExcludeFromEligibleTop || []).every(
      (badId) => !eligible.some((e) => e.employee.id === badId)
    );

    const expectedNames = benchmark.expectedTopIds.map(
      (id) => employees.find((e) => e.id === id)?.name || id
    );

    return {
      ...benchmark,
      passed: hitExpected && excludedCorrectly,
      actualTopId: top1?.employee?.id || null,
      actualTopName: top1?.employee?.name || 'None',
      actualTopScore: top1?.matchScore || 0,
      eligibleTop2: eligible.slice(0, 2).map((e) => `${e.employee.name} (${e.matchScore}%)`),
      actualTop3: top3.map((e) => `${e.employee.name} (${e.matchScore}%)`),
      expectedNames,
    };
  });

  const passedCount = validationResults.filter((v) => v.passed).length;
  const matchQuality = validationResults.length
    ? Math.round((passedCount / validationResults.length) * 100)
    : 0;

  return {
    totalRoles,
    internallyFillableRoles,
    internalFillRate,
    totalRecommendedCandidates,
    hiddenTalentRecommended,
    hiddenTalentRate,
    matchQuality,
    top3HitCount: passedCount,
    totalTestCases: validationResults.length,
    validationResults,
  };
}
