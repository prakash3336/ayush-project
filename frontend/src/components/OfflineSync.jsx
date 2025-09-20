import React, { useState } from "react";

export default function OfflineSync() {
  const [status, setStatus] = useState("offline");
  const handleSync = () => {
    setStatus("syncing");
    // demo simulation; replace with real sync logic
    setTimeout(() => setStatus("synced"), 1500);
    setTimeout(() => setStatus("offline"), 3500);
  };
  return (
    <div className="mt-4 flex items-center gap-4">
      <div className="text-sm">Status: <strong>{status}</strong></div>
      <button onClick={handleSync} className="px-3 py-1 bg-indigo-600 text-white rounded">Sync Now</button>
    </div>
  );
}
