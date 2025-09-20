import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function AnalyticsPage() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetch('/api/v1/patient/analytics')
      .then(res => res.json())
      .then(data => setChartData(data))
      .catch(err => console.error(err));
  }, []);

  if (!chartData) return <p>Loading...</p>;

  const data = {
    labels: chartData.dates,
    datasets: [
      {
        label: 'Symptoms Frequency',
        data: chartData.values,
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.3)',
      },
    ],
  };

  const options = { responsive: true, plugins: { legend: { position: 'top' } } };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Health Analytics</h1>
      <Line data={data} options={options} />
    </div>
  );
}
