import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { HouseSummary, PageResponse } from "@/models/dto/house";

interface FetchHousesParams {
  query?: string;
  page?: number;
  pageSize?: number;
}

// Get houses for user viewing (public houses)
async function fetchHousesForUser({
  query = "",
  page = 1,
  pageSize = 12,
}: FetchHousesParams): Promise<PageResponse<HouseSummary>> {
  const params = new URLSearchParams({
    page: page.toString(),
    pageSize: pageSize.toString(),
    ...(query && { search: query }),
  });

  const endpoint = `/houses?${params}`;
  const response: ApiResponse<PageResponse<HouseSummary>> = await API.get<
    PageResponse<HouseSummary>
  >(endpoint, { cache: "no-store" });

  if (response.error) {
    throw new Error(
      `Failed to fetch houses: ${response.status} ${response.error}`
    );
  }

  return response.data!;
}

export { fetchHousesForUser };
