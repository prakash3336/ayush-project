import React, { useState } from "react";

export default function AdminCodes() {
  const [mappings, setMappings] = useState([
    { id: 1, icd: "MG20", namaste: "AY.0101", term: "Fever / Jwara" },
  ]);
  const [newMap, setNewMap] = useState({ icd: "", namaste: "", term: "" });

  const addMapping = () => {
    if (!newMap.icd || !newMap.namaste) return;
    setMappings([...mappings, { id: Date.now(), ...newMap }]);
    setNewMap({ icd: "", namaste: "", term: "" });
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Code Management</h2>

      <div className="flex gap-2 mb-4">
        <input
          value={newMap.icd}
          onChange={(e) => setNewMap({ ...newMap, icd: e.target.value })}
          placeholder="ICD-11 Code"
          className="p-2 border rounded"
        />
        <input
          value={newMap.namaste}
          onChange={(e) => setNewMap({ ...newMap, namaste: e.target.value })}
          placeholder="NAMASTE Code"
          className="p-2 border rounded"
        />
        <input
          value={newMap.term}
          onChange={(e) => setNewMap({ ...newMap, term: e.target.value })}
          placeholder="Term"
          className="p-2 border rounded flex-1"
        />
        <button onClick={addMapping} className="bg-blue-600 text-white px-3 rounded">Add</button>
      </div>

      <ul className="space-y-2">
        {mappings.map((m) => (
          <li key={m.id} className="p-2 border rounded">
            <strong>{m.term}</strong> – ICD: {m.icd}, NAMASTE: {m.namaste}
          </li>
        ))}
      </ul>
    </div>
  );
}
