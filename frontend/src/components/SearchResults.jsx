import React from "react";
import SearchResultItem from "./SearchResultItem.jsx";

export default function SearchResults({ results = [], onSelect, isLoading }) {
  if (isLoading) return <div className="p-4">Loading...</div>;
  if (!results || results.length === 0) return <div className="p-4 text-gray-500">No results</div>;
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      {results.map((r) => <SearchResultItem key={r.id} item={r} onSelect={onSelect} />)}
    </div>
  );
}
