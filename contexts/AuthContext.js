// contexts/AuthContext.js - Final
"use client";
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error("Error parsing user from localStorage:", error);
        setUser(null);
      }
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && isInitialized) {
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      } else {
        localStorage.removeItem("user");
      }
    }
  }, [user, isInitialized]);

  const login = (email, password) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const fakeUser = { email, name: email.split('@')[0] };
        setUser(fakeUser);
        resolve(fakeUser);
      }, 1000);
    });
  };

  const register = (email, phone, name) => {
    const fakeUser = { email, phone, name };
    setUser(fakeUser);
    return Promise.resolve(fakeUser);
  };

  const logout = () => {
    setUser(null);
    return Promise.resolve();
  };

  return (
    <AuthContext.Provider value={{ 
      user: isInitialized ? user : null, 
      login, 
      register, 
      logout,
      isInitialized 
    }}>
      {children}
    </AuthContext.Provider>
  );
}