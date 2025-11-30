"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getHouseRenderSpec } from "@/services/api/user/houses/house-detail-v2/api";
import type { RenderSpec } from "@/models/dto/render-specification";
import DynamicRenderer from "@/components/house-detail/DynamicRenderer";
import { useAuth } from "@/context/AuthContext";

export default function HouseDetailPage() {
  const params = useParams();
  const { isAuthenticated } = useAuth();
  const houseId = Number(params.houseId);

  const [renderSpec, setRenderSpec] = useState<RenderSpec | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!houseId || isNaN(houseId)) {
      setError("Invalid house ID");
      setIsLoading(false);
      return;
    }

    const fetchHouseDetails = async () => {
      try {
        setIsLoading(true);
        const spec = await getHouseRenderSpec(houseId);

        if (!spec) {
          console.error("Render specification is missing from API response");
          setError("Unable to display house details: Render specification not available");
        } else {
          setRenderSpec(spec);
        }
      } catch (err) {
        console.error("Failed to fetch house render specification:", err);
        setError(err instanceof Error ? err.message : "Failed to load house details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchHouseDetails();
  }, [houseId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-gray-600 text-xl">Loading house details...</div>
        </div>
      </div>
    );
  }

  if (error || !renderSpec) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-2">⚠ Error Loading House Details</div>
          <div className="text-gray-600">{error || "Unable to load house information"}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <DynamicRenderer spec={renderSpec} />
    </>
  );
}