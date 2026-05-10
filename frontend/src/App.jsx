import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from './pages/auth/LoginPage.jsx';
import SignUpPage from './pages/auth/SignUpPage.jsx';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage.jsx';

import WelcomePage from './pages/onboard/WelcomePage.jsx';
import SkillSelectionPage from './pages/onboard/SkillSelectionPage.jsx';
import AvatarRevealPage from './pages/onboard/AvatarRevealPage.jsx';

import DashboardPage from './pages/main/DashboardPage.jsx';
import DiscoverPage from './pages/main/DiscoverPage.jsx';
import ImpactPage from './pages/main/ImpactPage.jsx';
import ProfilePage from './pages/main/ProfilePage.jsx';

import OpportunityDetailPage from './pages/secondary/OpportunityDetailPage.jsx';
import OrgProfilePage from './pages/secondary/OrgProfilePage.jsx';
import LevelUpPage from './pages/secondary/LevelUpPage.jsx';
import SchedulePage from './pages/secondary/SchedulePage.jsx';

import AICoachChat from './pages/overlays/AICoachChat.jsx';
import SettingsPage from './pages/overlays/SettingsPage.jsx';
import NotificationsPage from './pages/overlays/NotificationsPage.jsx';

import OrgHomePage from './pages/org/OrgHomePage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/skills" element={<SkillSelectionPage />} />
        <Route path="/avatar" element={<AvatarRevealPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/opportunity/:id" element={<OpportunityDetailPage />} />
        <Route path="/org/:id" element={<OrgProfilePage />} />
        <Route path="/level-up" element={<LevelUpPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/ai-coach" element={<AICoachChat />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/org/home" element={<OrgHomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
