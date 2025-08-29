import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; 
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProfilePage from '../pages/ProfilePage';
import DashboardPage from '../pages/DashboardPage';
import AuthPage from '../pages/AuthPage';

const RoutesComponent = () => {
  return (
    <Routes>
      
      <Route path="/" element={<Navigate to="/auth" replace />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* Fallback si no coincide ninguna ruta */}
      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  );
};

export default RoutesComponent;
