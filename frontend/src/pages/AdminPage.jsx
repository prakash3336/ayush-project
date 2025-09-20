import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import AdminAnalytics from "./admin/AdminAnalytics.jsx";
import AdminUsers from "./admin/AdminUsers.jsx";
import AdminCodes from "./admin/AdminCodes.jsx";
import AdminLogs from "./admin/AdminLogs.jsx";

export default function AdminPage() {
  return (
    <Routes>
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="analytics" element={<AdminAnalytics />} />
      <Route path="users" element={<AdminUsers />} />
      <Route path="codes" element={<AdminCodes />} />
      <Route path="logs" element={<AdminLogs />} />
      <Route path="*" element={<Navigate to="dashboard" />} />
    </Routes>
  );
}
