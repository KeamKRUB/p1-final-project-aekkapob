"use client";

import { useEffect, ReactNode, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface AuthGuardProps {
  children: ReactNode;
  role?: string;
  fallback?: ReactNode;
}

export default function AuthGuard({ children, role = "NORMAL", fallback }: AuthGuardProps) {
  const { isAuthenticated, hasRole } = useAuth();
  const router = useRouter();
  const hasRedirected = useRef(false);
  const [authCheckDelay, setAuthCheckDelay] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout>(0 as unknown as NodeJS.Timeout);

  // Add a small delay before checking authentication to prevent flicker redirects
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setAuthCheckDelay(false);
    }, 100); // 100ms delay to allow auth state to stabilize

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isAuthenticated, hasRole, role]);

  useEffect(() => {
    if (hasRedirected.current || authCheckDelay) return;

    if (!isAuthenticated) {
      console.log("AuthGuard: Not authenticated after delay, redirecting to login");
      hasRedirected.current = true;
      router.push("/auth/login");
    } else if (!hasRole(role)) {
      console.log("AuthGuard: Insufficient role after delay, redirecting to home");
      hasRedirected.current = true;
      router.push("/"); // Redirect to home or unauthorized page
    }
  }, [isAuthenticated, hasRole, role, router, authCheckDelay]);

  // Reset redirect flag when authentication state changes
  useEffect(() => {
    if (isAuthenticated && hasRole(role)) {
      hasRedirected.current = false;
    }
  }, [isAuthenticated, hasRole, role]);

  // Show loading or fallback while checking authentication (including delay period)
  if (!isAuthenticated || authCheckDelay) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8c0016] mx-auto"></div>
            <p className="mt-2 text-gray-600">Checking authentication...</p>
          </div>
        </div>
      )
    );
  }

  // Show unauthorized message if user doesn't have required role
  if (!hasRole(role)) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="text-red-600 text-6xl mb-4">🚫</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Unauthorized</h1>
            <p className="text-gray-600">You don't have permission to access this page.</p>
            <button 
              onClick={() => router.push("/")}
              className="mt-4 px-4 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227]"
            >
              Go Home
            </button>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
}