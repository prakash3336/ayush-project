import React from "react";
import LogoutButton from "../../components/LogoutButton.jsx";

export default function AdminDashboard() {
  // Fake stats → replace with API calls
  const stats = {
    patients: 1234,
    doctors: 45,
    diagnoses: 890,
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <LogoutButton />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="p-6 bg-blue-50 rounded text-center">
          <h3 className="text-lg font-semibold">Total Patients</h3>
          <p className="text-2xl">{stats.patients}</p>
        </div>
        <div className="p-6 bg-green-50 rounded text-center">
          <h3 className="text-lg font-semibold">Active Doctors</h3>
          <p className="text-2xl">{stats.doctors}</p>
        </div>
        <div className="p-6 bg-yellow-50 rounded text-center">
          <h3 className="text-lg font-semibold">Total Diagnoses</h3>
          <p className="text-2xl">{stats.diagnoses}</p>
        </div>
      </div>
    </div>
  );
}
