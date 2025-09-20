import React from "react";

export default function SearchResultItem({ item, onSelect }) {
  return (
    <div className="p-3 border-b flex justify-between items-center">
      <div>
        <div className="font-semibold">{item.term} <span className="text-sm text-gray-500">({item.lang})</span></div>
        <div className="text-sm text-gray-600">{item.namasteTerm}</div>
      </div>
      <div className="flex gap-2 items-center">
        <div className="text-xs font-mono p-1 bg-blue-50 rounded">ICD-11: {item.icd11Code}</div>
        <div className="text-xs font-mono p-1 bg-green-50 rounded">NAMASTE: {item.namasteCode}</div>
        <button onClick={() => onSelect(item)} className="bg-blue-600 text-white px-3 py-1 rounded">Add</button>
      </div>
    </div>
  );
}
