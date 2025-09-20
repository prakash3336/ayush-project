import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  // Bypass authentication check for public static files
  if (window.location.pathname.startsWith("/data/")) {
    return children;
  }

  if (!user) {
    // Not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in but wrong role → safe fallback
    return <Navigate to="/home" replace />;
  }

  return children;
}
