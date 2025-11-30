import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { HouseDetail } from "@/models/dto/house";

// Get house details for user viewing
async function getUserHouseDetails(id: number): Promise<HouseDetail> {
  const endpoint = `/houses/${id}`;

  const response: ApiResponse<HouseDetail> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to fetch house details: ${response.error}`
    );
  }

  return response.data!;
}

// Register for house visit
async function registerHouseVisit(houseId: number): Promise<string> {
  const endpoint = "/house-visit/register";

  const response: ApiResponse<string> = await API.post(
    endpoint,
    { houseId }
  );

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to register house visit: ${response.error}`
    );
  }

  return response.data!;
}

export { getUserHouseDetails, registerHouseVisit };
