<<<<<<< HEAD
import React, { type JSX } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { Register } from './pages/Register';
import { ResetPasswordRequest } from './pages/ResetPasswordRequest';
import { VerifyOTP } from './pages/VerifyOtp';
import { ResetPassword } from './pages/ResetPassword';
import { MainLayout } from './layouts/MainLayout'; // Import MainLayout
import DashboardPage from './pages/dashboard';
import DashboardIndex from './pages/dashboard/index';
import PaymentPage from './pages/payments';

// PrivateRoute untuk halaman yang butuh autentikasi
const PrivateRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
=======
// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { routesConfig } from './routesConfig';
import NotFound from './pages/NotFound';

interface RouteGuardProps {
  children: React.ReactNode;
  access?: 'public' | 'private';
  roles?: string[];
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children, access = 'public', roles: requiredRoles }) => {
  const { token, roles: userRoles, isLoading } = useAuth();

  console.log('%c[RouteGuard Debug]', 'color: orange; font-weight: bold;');
  console.log('→ required roles:', requiredRoles);
  console.log('→ user roles:', userRoles);

  // 🚀 Wait until loading finishes to avoid false negatives
  if (isLoading || (access === 'private' && token && userRoles.length === 0)) {
    return <div>Loading...</div>;
  }

  if (access === 'private' && !token) {
    return <Navigate to="/login" replace />;
  }
  if (access === 'public' && token) {
    return <Navigate to="/" replace />;
  }

  if (requiredRoles?.length) {
    const hasAccess = userRoles?.some(role => requiredRoles.includes(role));
    console.log('→ has role access?', hasAccess);
    if (!hasAccess) return <Navigate to="/" replace />;
  }

  return <>{children}</>;
>>>>>>> ec08592b689b3bd5df46302db539207e98654430
};

// PublicRoute untuk halaman yang hanya bisa diakses kalau belum login
const PublicRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return user ? <Navigate to="/" replace /> : children;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
<<<<<<< HEAD
        {/* Public routes */}
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/reset-password-request"
          element={
            <PublicRoute>
              <ResetPasswordRequest />
            </PublicRoute>
          }
        />
        <Route
          path="/verify-otp"
          element={
            <PublicRoute>
              <VerifyOTP />
            </PublicRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        />
        {/* Private routes with MainLayout */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <MainLayout>
                <DashboardPage />
              </MainLayout>
            </PrivateRoute>
          }
        />
        {/* Tambah route lain yang butuh layout di sini */}
        <Route
          path="/payments"
          element={
            <PrivateRoute>
              <MainLayout>
                <PaymentPage />
              </MainLayout>
            </PrivateRoute>
          }
        />
        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
=======
        {routesConfig.map(({ path, component: Component, access, roles }) => (
          <Route
            key={path}
            path={path}
            element={
              <RouteGuard access={access} roles={roles}>
                <Component />
              </RouteGuard>
            }
          />
        ))}
        <Route path="*" element={<NotFound/>} />
>>>>>>> ec08592b689b3bd5df46302db539207e98654430
      </Routes>
    </BrowserRouter>
  );
};