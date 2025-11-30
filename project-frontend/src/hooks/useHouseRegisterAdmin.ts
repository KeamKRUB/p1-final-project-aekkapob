
import { useEffect, useState, useCallback } from "react";
import {
  fetchUserHouseRegister,
  approveHouseRegister,
} from "@/services/api/admin/house-register/api";
import { HouseRegisterRespondDto } from "@/models/dto/houseRegister";

export const useAllVisitRequests = () => {
  const [requests, setRequests] = useState<HouseRegisterRespondDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null); 
    try {
      const data = await fetchUserHouseRegister();
      setRequests(data);
    } catch (err) {
      let errorMessage = "An unknown error occurred";
      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === "string") {
        errorMessage = err;
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]); 

  return { requests, loading, error, refetch: fetchData };
};

interface ApproveOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

export const useApproveVisitRequest = () => {
  const [isApproving, setIsApproving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (requestId: string, options?: ApproveOptions) => {
    setIsApproving(true);
    setError(null);
    try {
      const result = await approveHouseRegister(requestId);
      setIsApproving(false);
      
      options?.onSuccess?.(result);
      
      return result;
    } catch (err: any) {
      const errorObj = err instanceof Error ? err : new Error(err.message || "Failed to approve");
      setError(errorObj.message);
      setIsApproving(false);
      
      options?.onError?.(errorObj);

    }
  };

  return {
    mutate: mutate,
    isLoading: isApproving,
    error: error,
  };
};