import React from "react";

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Search disease (Fever, Jwara, बुखार) ..."}
      className="w-full p-3 border rounded"
    />
  );
}
