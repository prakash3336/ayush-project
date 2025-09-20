// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username, role) => {
    setUser({ username, role });
    // optionally persist in localStorage if needed
    // localStorage.setItem("ehr_user", JSON.stringify({ username, role }));
  };

  const logout = () => {
    setUser(null);
    // localStorage.removeItem("ehr_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
