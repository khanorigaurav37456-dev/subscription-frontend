import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Plans from './pages/Plans';
import Invoices from './pages/Invoices';
import PaymentHistory from './pages/PaymentHistory';
import ActivityLogs from './pages/ActivityLogs';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (!token) return <Navigate to="/login" />;
  if (requiredRole && role !== requiredRole) return <Navigate to="/login" />;
  return children;
};
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (token) {
    return <Navigate to={role === 'ADMIN' ? '/admin' : '/dashboard'} />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
  path="/login"
  element={
    <PublicRoute>
      <Login />
    </PublicRoute>
  }
/>

<Route
  path="/register"
  element={
    <PublicRoute>
      <Register />
    </PublicRoute>
  }
/>

<Route
  path="/forgot-password"
  element={
    <PublicRoute>
      <ForgotPassword />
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
       
        <Route path="/dashboard" element={
          <ProtectedRoute requiredRole="USER"><UserDashboard /></ProtectedRoute>
        } />
        <Route path="/plans" element={
          <ProtectedRoute requiredRole="USER"><Plans /></ProtectedRoute>
        } />
        <Route path="/invoices" element={
          <ProtectedRoute requiredRole="USER"><Invoices /></ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="ADMIN"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route
  path="/payments"
  element={
    <ProtectedRoute requiredRole="USER">
      <PaymentHistory />
    </ProtectedRoute>
  }
/>

<Route
  path="/activity-logs"
  element={
    <ProtectedRoute requiredRole="ADMIN">
      <ActivityLogs />
    </ProtectedRoute>
  }
/>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;