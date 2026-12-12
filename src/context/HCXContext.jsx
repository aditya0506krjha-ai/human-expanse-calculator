import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_EMPLOYEES } from '../data/employeesData';
import { INITIAL_PROJECTS } from '../data/projectsData';
import { SKILL_TAXONOMY } from '../data/skillTaxonomy';
import { DEFAULT_SCORING_WEIGHTS } from '../engines/matchingEngine';
import {
  computeSkillGaps,
  evaluateSuccessMetrics,
  generateRecommendations,
} from '../engines/gapAndRecommendationEngine';
import {
  clearPersistedState,
  isFirestoreSdkActive,
  loadPersistedState,
  savePersistedState,
} from '../services/storageService';

const HCXContext = createContext(null);

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    title: 'Hidden Talent Discovered',
    message:
      'Priya Sharma (Finance Analyst) matched 90% for Time-Series Forecasting Specialist via verified project evidence.',
    type: 'hidden-talent',
    time: 'Just now',
    read: false,
    route: '/matching',
  },
  {
    id: 'NOTIF-2',
    title: 'Human Approval Required',
    message: '4 internal role recommendations for Demand Forecasting Dashboard await project lead sign-off.',
    type: 'approval',
    time: '12m ago',
    read: false,
    route: '/matching',
  },
  {
    id: 'NOTIF-3',
    title: 'Critical Skill Gap Flagged',
    message: 'Cloud Infrastructure (Expert) has 0 available internal candidates across 2 planned projects.',
    type: 'gap',
    time: '1h ago',
    read: false,
    route: '/gap-analysis',
  },
];

export function HCXProvider({ children }) {
  const saved = useMemo(() => loadPersistedState(), []);

  const [employees, setEmployees] = useState(() => saved?.employees || INITIAL_EMPLOYEES);
  const [projects, setProjects] = useState(() => saved?.projects || INITIAL_PROJECTS);
  const [taxonomy, setTaxonomy] = useState(() => saved?.taxonomy || SKILL_TAXONOMY);
  const [scoringWeights, setScoringWeights] = useState(
    () => saved?.scoringWeights || DEFAULT_SCORING_WEIGHTS
  );
  const [projectInterests, setProjectInterests] = useState(() => saved?.projectInterests || []);
  const [notifications, setNotifications] = useState(() => saved?.notifications || DEFAULT_NOTIFICATIONS);
  const [activePortalEmployeeId, setActivePortalEmployeeId] = useState(
    () => saved?.activePortalEmployeeId || 'EMP-001'
  );
  const [currentUserRole, setCurrentUserRole] = useState(
    () => saved?.currentUserRole || 'Head of Talent Intelligence'
  );
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    savePersistedState({
      employees,
      projects,
      taxonomy,
      scoringWeights,
      projectInterests,
      notifications,
      activePortalEmployeeId,
      currentUserRole,
    });
  }, [
    employees,
    projects,
    taxonomy,
    scoringWeights,
    projectInterests,
    notifications,
    activePortalEmployeeId,
    currentUserRole,
  ]);

  const skillGaps = useMemo(
    () => computeSkillGaps(employees, projects, taxonomy),
    [employees, projects, taxonomy]
  );

  const recommendations = useMemo(
    () => generateRecommendations(employees, projects, scoringWeights, taxonomy),
    [employees, projects, scoringWeights, taxonomy]
  );

  const successMetrics = useMemo(
    () => evaluateSuccessMetrics(employees, projects, scoringWeights, taxonomy),
    [employees, projects, scoringWeights, taxonomy]
  );

  const pushNotification = (notif) => {
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        time: 'Just now',
        read: false,
        ...notif,
      },
      ...prev,
    ]);
  };

  const updateEmployee = (employeeId, updater) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === employeeId ? { ...emp, ...(typeof updater === 'function' ? updater(emp) : updater) } : emp))
    );
  };

  const addSkillToEmployee = (employeeId, newSkill) => {
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== employeeId) return emp;
        const existsIdx = emp.skills.findIndex(
          (s) => s.name.toLowerCase() === newSkill.name.toLowerCase()
        );
        const updatedSkills = [...emp.skills];
        const unverifiedTypes = ['Employee self-report', 'Inferred (Requires confirmation)'];
        const entry = {
          name: newSkill.name,
          proficiency: newSkill.proficiency || 'Intermediate',
          evidenceType: newSkill.evidenceType || 'Work summary',
          evidenceText: newSkill.evidenceText || 'Added via HCX Skill Profile.',
          verified: !unverifiedTypes.includes(newSkill.evidenceType) && newSkill.verified !== false,
          date: new Date().toISOString().slice(0, 10),
        };
        if (existsIdx >= 0) {
          updatedSkills[existsIdx] = entry;
        } else {
          updatedSkills.push(entry);
        }
        return { ...emp, skills: updatedSkills };
      })
    );
    pushNotification({
      title: 'Skill Profile Updated',
      message: `Added ${newSkill.name} (${newSkill.proficiency}) to employee ${employeeId}.`,
      type: 'profile',
      route: `/employees/${employeeId}`,
    });
  };

  const removeSkillFromEmployee = (employeeId, skillName) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId
          ? { ...emp, skills: emp.skills.filter((s) => s.name !== skillName) }
          : emp
      )
    );
  };

  const addProject = (projectDraft) => {
    const newProj = {
      ...projectDraft,
      id: projectDraft.id || `PRJ-${String(projects.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProjects((prev) => [newProj, ...prev]);
    pushNotification({
      title: 'New Project Created',
      message: `"${newProj.name}" added with ${newProj.roles?.length || 0} roles ready for internal matching.`,
      type: 'project',
      route: '/matching',
    });
    return newProj;
  };

  const approveCandidateForRole = (projectId, roleId, employeeId) => {
    const emp = employees.find((e) => e.id === employeeId);
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        return {
          ...proj,
          roles: proj.roles.map((r) => {
            if (r.id !== roleId) return r;
            const current = r.approvedCandidateIds || [];
            if (current.includes(employeeId)) return r;
            return { ...r, approvedCandidateIds: [...current, employeeId] };
          }),
        };
      })
    );
    if (emp) {
      pushNotification({
        title: 'Assignment Approved (Human Sign-off)',
        message: `${emp.name} approved for role in project ${projectId}.`,
        type: 'approval',
        route: '/matching',
      });
    }
  };

  const unapproveCandidateForRole = (projectId, roleId, employeeId) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        return {
          ...proj,
          roles: proj.roles.map((r) => {
            if (r.id !== roleId) return r;
            return {
              ...r,
              approvedCandidateIds: (r.approvedCandidateIds || []).filter((id) => id !== employeeId),
            };
          }),
        };
      })
    );
  };

  const submitProjectInterest = (employeeId, projectId, roleId, note) => {
    const emp = employees.find((e) => e.id === employeeId);
    const proj = projects.find((p) => p.id === projectId);
    setProjectInterests((prev) => [
      {
        id: `INT-${Date.now()}`,
        employeeId,
        employeeName: emp?.name || employeeId,
        projectId,
        projectName: proj?.name || projectId,
        roleId,
        note,
        submittedAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    pushNotification({
      title: 'Employee Project Interest',
      message: `${emp?.name || employeeId} expressed interest in ${proj?.name || projectId}.`,
      type: 'interest',
      route: '/matching',
    });
  };

  const addTaxonomyAlias = (canonicalName, newAlias) => {
    setTaxonomy((prev) =>
      prev.map((t) =>
        t.name.toLowerCase() === canonicalName.toLowerCase()
          ? { ...t, synonyms: Array.from(new Set([...(t.synonyms || []), newAlias.toLowerCase().trim()])) }
          : t
      )
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetDemoData = () => {
    clearPersistedState();
    setEmployees(INITIAL_EMPLOYEES);
    setProjects(INITIAL_PROJECTS);
    setTaxonomy(SKILL_TAXONOMY);
    setScoringWeights(DEFAULT_SCORING_WEIGHTS);
    setProjectInterests([]);
    setNotifications(DEFAULT_NOTIFICATIONS);
    setActivePortalEmployeeId('EMP-001');
  };

  const value = {
    organizationName: 'Nimbus Retail',
    storageMode: isFirestoreSdkActive() ? 'Firebase Firestore' : 'Local Demo Store (localStorage)',
    employees,
    projects,
    taxonomy,
    scoringWeights,
    setScoringWeights,
    skillGaps,
    recommendations,
    successMetrics,
    projectInterests,
    notifications,
    activePortalEmployeeId,
    setActivePortalEmployeeId,
    currentUserRole,
    setCurrentUserRole,
    demoModalOpen,
    setDemoModalOpen,
    updateEmployee,
    addSkillToEmployee,
    removeSkillFromEmployee,
    addProject,
    approveCandidateForRole,
    unapproveCandidateForRole,
    submitProjectInterest,
    addTaxonomyAlias,
    markAllNotificationsRead,
    resetDemoData,
  };

  return <HCXContext.Provider value={value}>{children}</HCXContext.Provider>;
}

export function useHCX() {
  const ctx = useContext(HCXContext);
  if (!ctx) throw new Error('useHCX must be used inside HCXProvider');
  return ctx;
}
