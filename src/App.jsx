import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppDataProvider } from './contexts/AppDataContext';
import { ToastProvider } from './contexts/ToastContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AppLayout from './components/layout/AppLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import KasPage from './pages/KasPage';
import HPPPage from './pages/HPPPage';
import PiutangPage from './pages/PiutangPage';
import BagiHasilPage from './pages/BagiHasilPage';
import StokPage from './pages/StokPage';
import MenuPage from './pages/MenuPage';
import PengirimanPage from './pages/PengirimanPage';
import BuktiPage from './pages/BuktiPage';

function ProtectedRoute({ routeKey, children }) {
  const { user, hasAccess } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!hasAccess(routeKey)) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <AppLayout>
      <Routes>
        <Route path="/"            element={<ProtectedRoute routeKey="dashboard"><DashboardPage /></ProtectedRoute>} />
        <Route path="/kas"         element={<ProtectedRoute routeKey="kas"><KasPage /></ProtectedRoute>} />
        <Route path="/hpp"         element={<ProtectedRoute routeKey="hpp"><HPPPage /></ProtectedRoute>} />
        <Route path="/piutang"     element={<ProtectedRoute routeKey="piutang"><PiutangPage /></ProtectedRoute>} />
        <Route path="/bagi-hasil"  element={<ProtectedRoute routeKey="bagi-hasil"><BagiHasilPage /></ProtectedRoute>} />
        <Route path="/stok"        element={<ProtectedRoute routeKey="stok"><StokPage /></ProtectedRoute>} />
        <Route path="/menu"        element={<ProtectedRoute routeKey="menu"><MenuPage /></ProtectedRoute>} />
        <Route path="/pengiriman"  element={<ProtectedRoute routeKey="pengiriman"><PengirimanPage /></ProtectedRoute>} />
        <Route path="/bukti"       element={<ProtectedRoute routeKey="bukti"><BuktiPage /></ProtectedRoute>} />
        <Route path="/login"       element={<Navigate to="/" replace />} />
        <Route path="*"            element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppDataProvider>
            <ToastProvider>
              <AppRoutes />
            </ToastProvider>
          </AppDataProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
