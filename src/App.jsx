import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HCXProvider } from './context/HCXContext';
import AppLayout from './components/layout/AppLayout';
import OverviewPage from './pages/OverviewPage';
import EmployeesPage from './pages/EmployeesPage';
import EmployeeDetailPage from './pages/EmployeeDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import TalentMatchingPage from './pages/TalentMatchingPage';
import SkillIntelligencePage from './pages/SkillIntelligencePage';
import GapAnalysisPage from './pages/GapAnalysisPage';
import RecommendationsPage from './pages/RecommendationsPage';
import EmployeePortalPage from './pages/EmployeePortalPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <HCXProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/:id" element={<EmployeeDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/matching" element={<TalentMatchingPage />} />
            <Route path="/skill-intelligence" element={<SkillIntelligencePage />} />
            <Route path="/gap-analysis" element={<GapAnalysisPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/portal" element={<EmployeePortalPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HCXProvider>
  );
}
