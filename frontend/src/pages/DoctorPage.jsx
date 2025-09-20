import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import LogoutButton from "../components/LogoutButton.jsx";
import DoctorPatients from "./doctor/DoctorPatients.jsx";
import DoctorDiagnose from "./doctor/DoctorDiagnose.jsx";

export default function DoctorPage() {
  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Doctor Panel</h2>
        <LogoutButton />
      </div>

      <nav className="flex gap-4 mb-6 border-b pb-2">
        <Link to="patients" className="text-blue-600">My Patients</Link>
      </nav>

      <Routes>
        <Route path="patients" element={<DoctorPatients />} />
        <Route path="diagnose/:patientId" element={<DoctorDiagnose />} />
        <Route path="*" element={<Navigate to="patients" />} />
      </Routes>
    </div>
  );
}
