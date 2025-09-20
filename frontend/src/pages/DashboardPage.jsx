import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import DoctorDashboard from './DoctorDashboard.jsx';
import PatientDashboard from './PatientDashboard.jsx';

const DashboardPage=() => {
  const { user } = useAuth();
  if (!user) return null;
  switch (user.role) {
    case "admin": return <AdminDashboard />;
    case "doctor": return <DoctorDashboard />;
    case "patient": return <PatientDashboard />;
    default: return null;
  }
}
export default DashboardPage;