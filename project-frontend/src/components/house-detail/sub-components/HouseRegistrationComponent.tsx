"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { registerHouseVisit } from "@/services/api/user/houses/house-detail/api";
import Button from "@/components/button";

interface HouseRegistrationComponentProps {
  data: {
    houseId: number;
    registeredForVisit?: boolean;
  };
}

/**
 * HouseRegistrationComponent - Handles house visit registration functionality
 *
 * Features:
 * - Authentication check with redirect to login
 * - Registration state management (loading, success, error)
 * - Dynamic button states based on registration status
 * - Integration with existing auth context and API
 */
const HouseRegistrationComponent: React.FC<HouseRegistrationComponentProps> = ({
  data
}) => {
  const { houseId, registeredForVisit = false } = data;
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [isRegistering, setIsRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(registeredForVisit);

  const handleRegisterVisit = async () => {
    // Check authentication first
    if (!isAuthenticated) {
      alert("Please log in to register for a visit.");
      router.push(`/auth/login?callbackUrl=${pathname}`);
      return;
    }

    setIsRegistering(true);
    try {
      await registerHouseVisit(houseId);
      setIsRegistered(true);
      alert("Successfully registered for house visit!");
    } catch (err) {
      console.error("Registration error:", err);
      alert("Failed to register for visit. Please try again.");
    } finally {
      setIsRegistering(false);
    }
  };

  // Show loading state while checking authentication
  if (isAuthLoading) {
    return (
      <div className="flex justify-center p-4">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-red-800"></div>
      </div>
    );
  }

  // Don't render if already registered
  if (isRegistered) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
        <div className="text-green-800 font-medium mb-2">✓ Registered for Visit</div>
        <div className="text-green-600 text-sm">You have successfully registered to visit this property.</div>
      </div>
    );
  }

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-red-800 mb-2">
          Register for House Visit
        </h3>
        <p className="text-red-600 text-sm mb-4">
          Schedule a visit to see this property in person
        </p>
        <Button
          onClick={handleRegisterVisit}
          isBackgroundWhite={true}
        >
          {isRegistering ? "Registering..." : "Register Now"}
        </Button>
      </div>
    </div>
  );
};

export default HouseRegistrationComponent;