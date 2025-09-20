import React from 'react';

export default function ConsentToggle({ consent, setConsent }) {
  return (
    <div className="flex items-center gap-4">
      <label className="font-medium">Share Health Data:</label>
      <button
        onClick={() => setConsent(!consent)}
        className={`px-4 py-1 rounded-full text-white ${consent ? 'bg-blue-600' : 'bg-gray-400'}`}
      >
        {consent ? 'Allowed' : 'Blocked'}
      </button>
    </div>
  );
}
