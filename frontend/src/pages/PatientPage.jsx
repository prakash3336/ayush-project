import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./HomePage.jsx";
import PatientHistory from "./patient/PatientHistory.jsx";
import ConsentPage from "./patient/ConsentPage.jsx";
import DownloadPage from "./patient/DownloadPage.jsx";
import AlertsPage from "./patient/AlertsPage.jsx";
import AnalyticsPage from "./patient/AnalyticsPage.jsx";

export default function PatientPage() {
  return (
    <Routes>
      <Route path="home" element={<HomePage />} />
      <Route path="history" element={<PatientHistory />} />
      <Route path="consent" element={<ConsentPage />} />
      <Route path="download" element={<DownloadPage />} />
      <Route path="alerts" element={<AlertsPage />} />
      <Route path="analytics" element={<AnalyticsPage />} />
      <Route path="*" element={<Navigate to="home" replace />} />
    </Routes>
  );
}
