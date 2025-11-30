import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { FilterDTO } from "@/models/dto/filter";

/**
 * Fetch house filter specifications from the backend
 * @returns FilterDTO containing all available filter specifications
 */
async function fetchHouseFilterSpecifications(): Promise<FilterDTO> {
  const endpoint = "/houses/filter/specification";
  const response: ApiResponse<FilterDTO> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Failed to fetch filter specifications: ${response.error}`
    );
  }

  return response.data!;
}

export { fetchHouseFilterSpecifications };
