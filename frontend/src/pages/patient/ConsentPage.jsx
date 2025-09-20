import React, { useEffect, useState } from 'react';
import ConsentToggle from '../../components/ConsentToggle.jsx';

export default function ConsentPage() {
  const [consents, setConsents] = useState([]);

  useEffect(() => {
    fetch('/api/v1/patient/consents')
      .then(res => res.json())
      .then(data => setConsents(data))
      .catch(err => console.error(err));
  }, []);

  const toggleConsent = (index) => {
    const updated = [...consents];
    updated[index].consent = !updated[index].consent;
    setConsents(updated);

    // API call to update backend
    fetch(`/api/v1/patient/consent/${updated[index].id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ consent: updated[index].consent })
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Manage Your Data Sharing Consent</h1>
      {consents.length === 0 ? (
        <p>No consent records found.</p>
      ) : (
        <div className="space-y-4">
          {consents.map((item, i) => (
            <div key={i} className="border p-4 rounded-md flex justify-between items-center shadow hover:bg-gray-50 transition">
              <div>
                <p><strong>Record Date:</strong> {new Date(item.date).toLocaleDateString()}</p>
                <p><strong>Doctor:</strong> {item.doctorName}</p>
              </div>
              <ConsentToggle consent={item.consent} setConsent={() => toggleConsent(i)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
