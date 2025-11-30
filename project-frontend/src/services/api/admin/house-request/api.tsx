import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import API from "@/services/api/handler/api";
import type { HouseRequestDto } from "@/models/dto/house";

const BASE = "/admin/house-request";

export async function fetchAllHouseRequests(): Promise<HouseRequestDto[]> {
    const response: ApiResponse<HouseRequestDto[]> = await API.get(BASE);

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to fetch house requests: ${response.error}`
        );
    }

    return response.data!;
}

export async function fetchHouseRequestHistory(): Promise<HouseRequestDto[]> {
    const response: ApiResponse<HouseRequestDto[]> = await API.get(`${BASE}/history`);

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to fetch house requests history: ${response.error}`
        );
    }

    return response.data!;
}

export async function approveHouseRequest(
    requestId: string,
    comment?: string
): Promise<void> {
    const body = { requestId, adminComment: comment ?? "" };

    const response: ApiResponse<string> = await API.post(`${BASE}/approve`, body);

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to approve request: ${response.error}`
        );
    }
}

export async function rejectHouseRequest(
    requestId: string,
    comment?: string
): Promise<void> {
    const body = { requestId, adminComment: comment ?? "" };

    const response: ApiResponse<string> = await API.post(`${BASE}/reject`, body);

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to reject request: ${response.error}`
        );
    }
}

export async function getHouseRequestDetail(requestId: string): Promise<HouseRequestDto> {
    const response: ApiResponse<HouseRequestDto> = await API.get(`${BASE}/${requestId}`);
    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to fetch request detail: ${response.error}`
        );
    }
    return response.data!;
}