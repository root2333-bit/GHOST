import React, { createContext, useContext, useState, useEffect } from "react";
import { initStore } from "../utils/staticStore";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(true);
  const [currentUser, setCurrentUser] = useState({ id: 1, username: "operative", role: "admin" });
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    initStore();
  }, []);

  const handleLogin = () => {};
  const handleLogout = () => {};

  return (
    <AuthContext.Provider
      value={{
        authenticated,
        currentUser,
        authLoading,
        handleLogin,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
