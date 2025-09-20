// src/App.jsx
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AdminPage from "./pages/AdminPage";
import DoctorPage from "./pages/DoctorPage";
import PatientPage from "./pages/PatientPage";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import AdminHeatmap from "./pages/admin/AdminHeatmap";
import { useAuth } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";

export default function App() {
  const { user } = useAuth();
  const location = useLocation();
  const hideLayout = ["/login", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar />}
      <main className="container mx-auto p-4 min-h-[70vh]">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Admin */}
          <Route
            path="/admin/*"
            element={
              <PrivateRoute allowedRoles={["admin"]}>
                <AdminPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/heatmap"
            element={
              <PrivateRoute allowedRoles={["admin"]}>
                <AdminHeatmap />
              </PrivateRoute>
            }
          />

          {/* Doctor */}
          <Route
            path="/doctor/*"
            element={
              <PrivateRoute allowedRoles={["doctor"]}>
                <DoctorPage />
              </PrivateRoute>
            }
          />

          {/* Patient */}
          <Route
            path="/patient/*"
            element={
              <PrivateRoute allowedRoles={["patient"]}>
                <PatientPage />
              </PrivateRoute>
            }
          />

          {/* Shared home */}
          <Route
            path="/home"
            element={
              <PrivateRoute allowedRoles={["doctor", "patient", "admin"]}>
                <HomePage />
              </PrivateRoute>
            }
          />

          {/* Root redirect */}
          <Route
            path="/"
            element={
              user ? <Navigate to={`/${user.role}`} /> : <Navigate to="/login" />
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!hideLayout && <Footer />}
    </>
  );
}
