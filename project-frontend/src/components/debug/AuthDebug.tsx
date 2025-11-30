"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthDebug() {
  const { isAuthenticated, role, token } = useAuth();
  const router = useRouter();
  const [currentPath, setCurrentPath] = useState<string>('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setCurrentPath(window.location.pathname);
  }, []);

  useEffect(() => {
    if (isClient) {
      console.log("AuthDebug: Route changed, auth state:", {
        isAuthenticated,
        role,
        hasToken: !!token,
        path: window.location.pathname
      });
      setCurrentPath(window.location.pathname);
    }
  }, [isAuthenticated, role, token, isClient]);

  if (process.env.NODE_ENV === 'production' || !isClient) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded text-xs max-w-xs">
      <div>Auth: {isAuthenticated ? '✅' : '❌'}</div>
      <div>Role: {role}</div>
      <div>Token: {token ? token.substring(0, 20) + '...' : 'None'}</div>
      <div>Path: {currentPath}</div>
    </div>
  );
}