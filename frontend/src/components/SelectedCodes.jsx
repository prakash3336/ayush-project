import React from "react";

export default function SelectedCodes({ items = [] }) {
  if (!items.length) return <div className="p-6 bg-white rounded border-dashed border-2 border-gray-300 text-center">No codes added yet.</div>;
  return (
    <div className="bg-white rounded shadow p-4">
      {items.map((it) => (
        <div key={it.id} className="flex justify-between items-center p-2 border-b last:border-b-0">
          <div>
            <div className="font-semibold">{it.term} <span className="text-sm text-gray-500">({it.namasteTerm})</span></div>
            <div className="text-xs text-gray-600">ICD-11: {it.icd11Code} • NAMASTE: {it.namasteCode}</div>
          </div>
          <div className="text-green-600 font-bold">Added</div>
        </div>
      ))}
    </div>
  );
}
