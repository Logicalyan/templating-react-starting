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
      </Routes>
    </BrowserRouter>
  );
};