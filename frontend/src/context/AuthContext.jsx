import React, { createContext, useContext, useState, useEffect } from "react";

// Create Auth Context
const AuthContext = createContext();

// Hook to use Auth context
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Persist user in localStorage
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  // Login (mock API)
  const login = (email, password) => {
    // Replace with real API call
    const mockUser = { name: "John Doe", email, isAdmin: email === "admin@example.com" };
    setUser(mockUser);
    return true;
  };

  // Register (mock API)
  const register = (name, email, password) => {
    // Replace with real API call
    const mockUser = { name, email, isAdmin: false };
    setUser(mockUser);
    return true;
  };

  // Logout
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};