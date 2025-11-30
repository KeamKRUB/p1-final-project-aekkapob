import { useEffect, useState, useCallback } from "react";
import {
  fetchAllVerifications,
  approveUserVerification,
  rejectUserVerification, 
  fetchVerificationById
} from "@/services/api/admin/verification/api"; 
import { VerificationRequestDto } from "@/models/dto/verification"; 


export const useAllVerificationRequests = () => {
  const [requests, setRequests] = useState<VerificationRequestDto[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllVerifications(); 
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


interface MutateOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

export const useApproveVerification = () => {
  const [isApproving, setIsApproving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (verificationId: string, options?: MutateOptions) => { 
    setIsApproving(true);
    setError(null);
    try {
      const result = await approveUserVerification(verificationId); 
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


interface RejectPayload {
  verificationId: string;
  reason?: string;
}

export const useRejectVerification = () => {
  const [isRejecting, setIsRejecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (payload: RejectPayload, options?: MutateOptions) => {
    setIsRejecting(true);
    setError(null);
    try {
      // const result = await rejectUserVerification(payload.verificationId, payload.reason); 
      // const result = await rejectUserVerification(payload.verificationId); 
      const result = await rejectUserVerification(payload.verificationId, payload.reason);
      setIsRejecting(false);
      
      options?.onSuccess?.(result);
      
      return result;
    } catch (err: any) {
      const errorObj = err instanceof Error ? err : new Error(err.message || "Failed to reject");
      setError(errorObj.message);
      setIsRejecting(false);
      
      options?.onError?.(errorObj);
    }
  };

  return {
    mutate: mutate,
    isLoading: isRejecting, 
    error: error,
  };
};

export const useVerificationById = (requestId: string | null) => {
  const [verification, setVerification] = useState<VerificationRequestDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    console.log("djasdasndaas2")
    if (!requestId) {
      setLoading(false);
      return; 
    }
    
    setLoading(true);
    setError(null);
    try {
      const data = await fetchVerificationById(requestId); 
      console.log("djasdasndaas",data)
      setVerification(data); // 5. เก็บข้อมูลลง state
    } catch (err: any) {
      const errorMessage = err.message || "Failed to fetch verification details";
      setError(errorMessage);
    } finally {
      setLoading(false); 
    }
  }, [requestId]); 

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { verification, loading, error, refetch: fetchData };
};