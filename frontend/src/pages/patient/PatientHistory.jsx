import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { getPatientHistory } from "../../services/api.js";

export default function PatientHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (user) {
      getPatientHistory(user.id || 1).then(setHistory);
    }
  }, [user]);

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">My Medical History</h2>
      {history.length === 0 ? (
        <p className="text-gray-500">No records found</p>
      ) : (
        <ul className="space-y-4">
          {history.map((h) => (
            <li key={h.id} className="p-4 border rounded bg-gray-50">
              <div className="flex justify-between">
                <span className="font-semibold">{h.date}</span>
                <span className="text-sm text-gray-600">Doctor: {h.doctor}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {h.codes.map((c, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-mono">ICD: {c.icd11}</span> •{" "}
                    <span className="font-mono">AYUSH: {c.namaste}</span> •{" "}
                    {c.term}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
