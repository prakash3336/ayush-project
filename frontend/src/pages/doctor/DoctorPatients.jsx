import React, { useState } from "react";
import { Link } from "react-router-dom";

// Mock assigned patients
const mockPatients = [
  { id: 1, name: "Ravi Kumar", age: 30 },
  { id: 2, name: "Anita Sharma", age: 45 },
];

export default function DoctorPatients() {
  const [patients] = useState(mockPatients);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Patients</h2>
      <ul className="space-y-3">
        {patients.map((p) => (
          <li
            key={p.id}
            className="p-3 border rounded flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-600">Age: {p.age}</div>
            </div>
            <Link
              to={`/doctor/diagnose/${p.id}`}
              className="px-3 py-1 bg-indigo-600 text-white rounded"
            >
              Diagnose
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
