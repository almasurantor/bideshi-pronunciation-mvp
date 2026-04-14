import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProgressProvider } from "./context/ProgressContext";
import { AppShell } from "./components/layout/AppShell";
import { WelcomePage } from "./pages/WelcomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { UnitPage } from "./pages/UnitPage";
import { LessonPage } from "./pages/LessonPage";
import { ProfilePage } from "./pages/ProfilePage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { AssessmentsPage } from "./pages/AssessmentsPage";
import { PreferencesPage } from "./pages/PreferencesPage";

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/assessments" element={<AssessmentsPage />} />
            <Route path="/preferences" element={<PreferencesPage />} />
            <Route path="/unit/:unitId" element={<UnitPage />} />
          </Route>
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ProgressProvider>
    </BrowserRouter>
  );
}
