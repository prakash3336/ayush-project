import React, { useEffect, useState } from 'react';
import AlertCard from '../../components/AlertCard.jsx';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch('/api/v1/patient/alerts')
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      {alerts.length === 0 ? (
        <p>No new alerts.</p>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert, i) => (
            <AlertCard key={i} alert={alert} />
          ))}
        </div>
      )}
    </div>
  );
}
