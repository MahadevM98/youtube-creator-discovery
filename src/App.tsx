import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import MobileWarning from './components/MobileWarning';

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
        <MobileWarning />
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/pricing" element={<PricingPage />} />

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
            <Route path="settings" element={<SettingsPage />} />
            <Route path="history" element={<HistoryPage />} />
          </Route>

          {/* Redirect / to /dashboard if logged in is handled by LandingPage or we can do it here. 
              Actually, usually Landing Page is public. Let's make sure if user is logged in, 
              Landing Page shows "Go to Dashboard" button instead of Login. 
              I'll update LandingPage navigation for that logic in a moment if needed, 
              but typically SaaS apps have a dedicated landing at / and app at /dashboard.
          */}
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
