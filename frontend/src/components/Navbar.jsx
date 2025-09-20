import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

const menus = {
  admin: [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/analytics", label: "Analytics" },
    { to: "/admin/heatmap", label: "Heatmap" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/codes", label: "Codes" },
    { to: "/admin/logs", label: "Logs" },
  ],
  doctor: [
    { to: "/doctor/patients", label: "My Patients" },
    { to: "/about", label: "About" },
  ],
  patient: [
    { to: "/patient/home", label: "Symptom Checker" },
    { to: "/patient/history", label: "My History" },
    { to: "/patient/consent", label: "Consent" },
    { to: "/patient/download", label: "Download Records" },
    { to: "/patient/alerts", label: "Alerts" },
    // { to: "/patient/analytics", label: "Analytics" },
    { to: "/about", label: "About" },
  ],
};



  if (!user) return null;
  const userMenus = menus[user.role] || [];

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <nav className="container mx-auto flex justify-between items-center p-4">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-bold text-blue-700">AYUSH EHR Bridge</h1>
          <ul className="flex gap-4">
            {userMenus.map((m) => (
              <li key={m.to}>
                <NavLink to={m.to} className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}>
                  {m.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-700">Hi, {user.username}</span>
          <button onClick={handleLogout} className="bg-red-600 text-white px-3 py-1 rounded">Logout</button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
