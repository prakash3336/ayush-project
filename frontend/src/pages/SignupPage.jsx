import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    name: "",
    age: "",
    gender: "Male",
    contact: "",
    healthId: "",
  });
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();

    if (!form.username || form.password.length < 3) {
      setError("Username & password required (min 3 chars).");
      return;
    }
    if (!form.name || !form.age || !form.contact) {
      setError("Please fill all required fields.");
      return;
    }

    // In real app → send to backend API to store patient profile
    // For now → log them in as patient
    login(form.username, "patient");

    navigate("/patient");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 mt-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Patient Signup</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Username *</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Choose a username"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Password *</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter password"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Full Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Patient full name"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Age *</label>
          <input
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Age"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Gender *</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Contact (Mobile/Email) *</label>
          <input
            name="contact"
            value={form.contact}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Enter mobile or email"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">ABDM Health ID (optional)</label>
          <input
            name="healthId"
            value={form.healthId}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Optional Health ID"
          />
        </div>

        {error && <div className="text-red-600 text-sm">{error}</div>}

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Signup
        </button>
      </form>
    </div>
  );
}
