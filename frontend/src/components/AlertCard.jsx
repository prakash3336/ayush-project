import React from 'react';

export default function AlertCard({ alert }) {
  return (
    <div className="border p-4 rounded-md shadow hover:bg-gray-50 transition">
      <p className="font-medium">{alert.title}</p>
      <p>{alert.message}</p>
      <p className="text-sm text-gray-500">{new Date(alert.date).toLocaleString()}</p>
    </div>
  );
}
