import React, { useEffect, useState } from "react";
import { getAnalytics } from "../../services/api.js";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar
} from "recharts";

export default function AdminAnalytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getAnalytics().then(setData);
  }, []);

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">📊 Disease Analytics</h2>

      {/* 📈 Time Trends (Line Chart) */}
      <div className="mb-8">
        <h3 className="font-semibold mb-2">Disease Cases Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="cases" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 📊 Distribution (Bar Chart) */}
      <div>
        <h3 className="font-semibold mb-2">Top Diseases Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="cases" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
