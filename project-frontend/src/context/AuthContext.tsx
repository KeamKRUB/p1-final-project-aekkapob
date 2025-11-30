"use client";

import React, { createContext, useState, useEffect, useContext, ReactNode, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getUserRole, isTokenExpired } from "@/utils/jwt";

interface AuthContextType {
  token: string | null;
  role: string;
  login: (newToken: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (requiredRole: string) => boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<string>("NORMAL");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);
  const [hasInitialized, setHasInitialized] = useState<boolean>(false);
  const router = useRouter();
  

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated || hasInitialized) return; // Wait for hydration and only run once

    console.log("AuthContext: Initializing auth state after hydration");
    // On component mount, try to load the token from localStorage
    const storedToken = localStorage.getItem("authToken");
    console.log("AuthContext: Stored token exists:", !!storedToken);
    
    if (storedToken && !isTokenExpired(storedToken)) {
      console.log("AuthContext: Token valid, setting auth state");
      setToken(storedToken);
      setRole(getUserRole(storedToken));
    } else if (storedToken) {
      console.log("AuthContext: Token expired, removing");
      // Token is expired, remove it
      localStorage.removeItem("authToken");
    } else {
      console.log("AuthContext: No token found");
    }
    setIsLoading(false);
    setHasInitialized(true);
  }, [isHydrated, hasInitialized]);

  const login = useCallback((newToken: string) => {
    setToken(newToken);
    setRole(getUserRole(newToken));
    localStorage.setItem("authToken", newToken);
    // router.push("/admin/management/project-management"); // Redirect after login
  }, []);

  const logout = useCallback(() => {
    console.log("Logging out");
    setToken(null);
    setRole("NORMAL");
    localStorage.removeItem("authToken");
    router.push("/"); // Redirect to home on logout
  }, [router]);

  const isAuthenticated = useMemo(() => {
    if (isLoading || !isHydrated) {
      console.log("AuthContext: Still loading or not hydrated, not authenticated");
      return false;
    }
    const authenticated = !!token && !isTokenExpired(token);
    console.log("AuthContext: Authentication check - token exists:", !!token, "authenticated:", authenticated);
    return authenticated;
  }, [token, isLoading, isHydrated]);

  const hasRole = useCallback((requiredRole: string) => {
    if (requiredRole === "NORMAL") return true; // Everyone has NORMAL access
    return role === requiredRole;
  }, [role]);

  return (
    <AuthContext.Provider value={{ token, role, login, logout, isAuthenticated, hasRole,isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};