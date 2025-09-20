import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

const ROLES = [
  { value: "patient", label: "Patient" },
  { value: "doctor", label: "Doctor" },
  { value: "admin", label: "Admin" },
];

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "", role: "patient" });
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.username || form.password.length < 3) {
      setError("Invalid credentials (min 3 chars password)");
      return;
    }

    // In real app → check credentials via backend
    login(form.username, form.role);

    if (form.role === "admin") navigate("/admin/dashboard");
    else if (form.role === "doctor") navigate("/doctor");
    else navigate("/patient");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        {/* Role heading at the top */}
        <h2 className="text-2xl font-bold text-center mb-2">
          {ROLES.find((r) => r.value === form.role)?.label} Login
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Please enter your credentials
        </p>

        <form onSubmit={submit} className="space-y-4">
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-2 rounded"
          >
            Login
          </button>
        </form>

        {/* Show signup link ONLY for patient role */}
        {form.role === "patient" && (
          <div className="text-center mt-4">
            <p className="text-sm">
              New patient?{" "}
              <Link
                to="/signup"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Signup here
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
