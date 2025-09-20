import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar.jsx";
import VoiceInput from "../components/VoiceInput.jsx";
import SearchResults from "../components/SearchResults.jsx";
import SelectedCodes from "../components/SelectedCodes.jsx";
import OfflineSync from "../components/OfflineSync.jsx";
import useDebounce from "../hooks/useDebounce.jsx";
import { searchCodes } from "../services/api.js";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 350);
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (!debounced) { setResults([]); return; }
    setLoading(true);
    searchCodes(debounced).then((res) => {
      if (mounted) {
        setResults(res);
        setLoading(false);
      }
    });
    return () => { mounted = false; };
  }, [debounced]);

  const handleSelect = (item) => {
    if (!selected.find((s) => s.id === item.id)) setSelected((s) => [...s, item]);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <SearchBar value={query} onChange={setQuery} />
        <VoiceInput onResult={(t) => setQuery(t)} />
      </div>

      <SearchResults results={results} isLoading={loading} onSelect={handleSelect} />
      <SelectedCodes items={selected} />
      <OfflineSync />
    </div>
  );
}
