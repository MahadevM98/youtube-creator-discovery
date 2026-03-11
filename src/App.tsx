import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import ChannelAnalysisPage from './pages/ChannelAnalysisPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import CompliancePage from './pages/CompliancePage';
import ProgrammaticSEOPage from './pages/ProgrammaticSEOPage';
import YouTubeKeyGuidePage from './pages/YouTubeKeyGuidePage';

function PrivateRoute({ children }: { children: React.ReactElement }) {
  const { session, loading } = useAuth();

  if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  if (!session) return <Navigate to="/login" />;

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          {/* Legal Pages */}
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/compliance" element={<CompliancePage />} />

          {/* Programmatic SEO Pages */}
          <Route path="/creators/location/:slug" element={<ProgrammaticSEOPage type="country" />} />
          <Route path="/creators/niche/:slug" element={<ProgrammaticSEOPage type="niche" />} />
          <Route path="/creators/language/:slug" element={<ProgrammaticSEOPage type="language" />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="analysis" element={<ChannelAnalysisPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="settings/youtube-api-guide" element={<YouTubeKeyGuidePage />} />
            <Route path="history" element={<HistoryPage />} />
          </Route>

          <Route path="/test-analysis" element={<ChannelAnalysisPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
