import type {
    HouseRegisterRespondDto
} from "@/models/dto/houseRegister"

// import { authenticatedFetch } from "@/services/api/apiClient"
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import API from "@/services/api/handler/api";

export async function fetchUserHouseRegister(): Promise<HouseRegisterRespondDto[]> {
    const endpoint = "/admin/register-management";

    const response: ApiResponse<HouseRegisterRespondDto[]> = await API.get(endpoint, {
        cache: "no-store",
    });

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Failed to fetch house requests: ${response.error}`
        );
    }
    console.log("TTTT", response.data);

    return response.data!;
}

export async function approveHouseRegister(registerId: string): Promise<string> {
    const endpoint = "/admin/register-management/approve";
    console.log("tttt",registerId)
    const response: ApiResponse<string> = await API.post(
        endpoint,
        { registerId }
    );

    if (response.error) {
        throw new Error(
            `Status Code: ${response.status} Registration failed: ${response.error}`
        );
    }

    return response.data!;
}