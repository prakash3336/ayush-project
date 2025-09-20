import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { searchCodes, saveDiagnosis } from "../../services/api.js";

export default function DoctorDiagnose() {
  const { patientId } = useParams();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState([]);
  const [saved, setSaved] = useState(false);

  // 🔍 Search codes
  const handleSearch = async () => {
    if (!query) return;
    const res = await searchCodes(query);
    setResults(res);
  };

  // ➕ Add code to selection
  const addCode = (code) => {
    if (!selected.some((s) => s.icd11Code === code.icd11Code)) {
      setSelected([...selected, code]);
    }
  };

  // ❌ Remove code
  const removeCode = (icd11Code) => {
    setSelected(selected.filter((s) => s.icd11Code !== icd11Code));
  };

  // 💾 Save to patient history
  const handleSave = async () => {
    if (selected.length === 0) return;

    const codes = selected.map((c) => ({
      icd11: c.icd11Code,
      namaste: c.namasteCode,
      term: `${c.term} / ${c.namasteTerm}`,
    }));

    await saveDiagnosis(patientId, "Dr. Meera", codes);
    setSelected([]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Diagnose Patient #{patientId}</h2>

      {/* 🔍 Search */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search disease (English / Hindi / Ayurveda)..."
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Search
        </button>
      </div>

      {/* 📋 Search Results */}
      {results.length > 0 && (
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Search Results:</h3>
          <ul className="space-y-2">
            {results.map((r) => (
              <li
                key={r.id}
                className="flex justify-between items-center p-2 border rounded"
              >
                <span>
                  <b>{r.term}</b> → ICD: {r.icd11Code}, AYUSH: {r.namasteCode} (
                  {r.namasteTerm})
                </span>
                <button
                  onClick={() => addCode(r)}
                  className="px-2 py-1 bg-green-500 text-white rounded"
                >
                  Add
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 📝 Selected Codes */}
      {selected.length > 0 && (
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Selected Codes:</h3>
          <ul className="space-y-2">
            {selected.map((s) => (
              <li
                key={s.icd11Code}
                className="flex justify-between items-center p-2 bg-gray-100 rounded"
              >
                <span>
                  <b>{s.term}</b> → ICD: {s.icd11Code}, AYUSH: {s.namasteCode} (
                  {s.namasteTerm})
                </span>
                <button
                  onClick={() => removeCode(s.icd11Code)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 💾 Save Button */}
      <button
        onClick={handleSave}
        disabled={selected.length === 0}
        className="px-4 py-2 bg-blue-700 text-white rounded disabled:opacity-50"
      >
        Save Diagnosis
      </button>

      {saved && (
        <p className="mt-2 text-green-600">✅ Diagnosis saved to patient history!</p>
      )}
    </div>
  );
}
