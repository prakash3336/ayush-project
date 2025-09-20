import React, { useState } from "react";

export default function AdminLogs() {
  const [logs] = useState([
    { id: 1, message: "Offline sync completed", time: "2025-09-19 10:12" },
    { id: 2, message: "Doctor Arjun added new diagnosis", time: "2025-09-18 16:05" },
  ]);

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">System Logs</h2>
      <ul className="space-y-2">
        {logs.map((log) => (
          <li key={log.id} className="p-2 border rounded bg-gray-50">
            <div className="text-sm text-gray-800">{log.message}</div>
            <div className="text-xs text-gray-500">{log.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
