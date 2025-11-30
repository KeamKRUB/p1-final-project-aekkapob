import type {
    VerificationRequestDto
} from "@/models/dto/verification"

// import { authenticatedFetch } from "@/services/api/apiClient"
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import API from "@/services/api/handler/api";

export async function fetchAllVerifications(): Promise<VerificationRequestDto[]> {
    const endpoint = "/admin/investor-management/get-verification";

    const response: ApiResponse<VerificationRequestDto[]> = await API.get(endpoint, {
        cache: "no-store",
    });

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to fetch Verifications: ${response.error}`
        );
    }

    return response.data!;
}


export async function fetchVerificationById(requestId:string): Promise<VerificationRequestDto> {
    const endpoint = `/admin/investor-management/get-verification/${requestId}`;

    const response: ApiResponse<VerificationRequestDto> = await API.get(endpoint, {
        cache: "no-store",
        
    });

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to fetch Verifications: ${response.error}`
        );
    }

    return response.data!;
}

export async function approveUserVerification(requestId: string): Promise<string> {
    const endpoint = "/admin/investor-management/approve";
    console.log("LOGGG",requestId)
    const response: ApiResponse<string> = await API.post(
        endpoint,
        { requestId }
    );

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Approve failed: ${response.error}`
        );
    }

    return response.data!;
}

export async function rejectUserVerification(requestId: string,reason?: string): Promise<String> {
    const endpoint = "/admin/investor-management/reject";
    const response: ApiResponse<string> = await API.post(
        endpoint,
        { requestId, reason }
    );

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Reject failed: ${response.error}`
        );
    }

    return response.data!;
}