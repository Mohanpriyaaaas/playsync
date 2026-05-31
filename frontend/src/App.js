import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import TurfsPage from './pages/TurfsPage';
import TurfDetailPage from './pages/TurfDetailPage';
import OpenToPlayPage from './pages/OpenToPlayPage';
import MyBookingsPage from './pages/MyBookingsPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';

function ProtectedRoute({ children, adminOnly = false, playerOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'ADMIN') return <Navigate to="/" />;
  if (playerOnly && user.role !== 'PLAYER') return <Navigate to="/" />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" />} />
        <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/turfs" element={<ProtectedRoute><TurfsPage /></ProtectedRoute>} />
        <Route path="/turfs/:id" element={<ProtectedRoute><TurfDetailPage /></ProtectedRoute>} />
        <Route path="/open-to-play" element={<ProtectedRoute><OpenToPlayPage /></ProtectedRoute>} />
        <Route path="/bookings" element={<ProtectedRoute playerOnly><MyBookingsPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute playerOnly><ProfilePage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
