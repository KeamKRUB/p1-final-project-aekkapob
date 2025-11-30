import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { HouseSummary, PageResponse } from "@/models/dto/house";
import type { HouseSearchFilterRequestDto } from "@/models/dto/filter";

type FetchHousesParams = {
  query?: string;
  page?: number;
  pageSize?: number;
  filterRequest?: HouseSearchFilterRequestDto;
};

async function fetchHouses(
  params: FetchHousesParams = {}
): Promise<PageResponse<HouseSummary>> {
  const { query, page = 1, pageSize = 6, filterRequest } = params;

  // If filters are present, use POST to /houses/search
  if (filterRequest && filterRequest.filters && filterRequest.filters.length > 0) {
    const endpoint = "/houses/search";
    const requestBody = {
      query: query && query.trim().length > 0 ? query : null,
      page,
      pageSize,
      filterRequest,
    };

    // Debug: Log the filter request
    console.log('Filter Request:', JSON.stringify(requestBody, null, 2));

    const response: ApiResponse<PageResponse<HouseSummary>> = await API.post(
      endpoint,
      requestBody,
      { cache: "no-store" }
    );

    if (response.error) {
      throw new Error(
        `Status Code: ${response.status}  Failed to fetch houses: ${response.error}`
      );
    }

    return response.data!;
  }

  // No filters - use GET to /houses
  const searchParams = new URLSearchParams();
  if (query && query.trim().length > 0) searchParams.set("query", query);
  if (page) searchParams.set("page", String(page));
  if (pageSize) searchParams.set("pageSize", String(pageSize));

  const endpoint = `/houses${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;

  const response: ApiResponse<PageResponse<HouseSummary>> = await API.get(
    endpoint,
    {
      cache: "no-store",
    }
  );

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status}  Failed to fetch houses: ${response.error}`
    );
  }

  return response.data!;
}

export { fetchHouses };
