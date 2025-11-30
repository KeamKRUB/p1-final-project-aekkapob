import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type {
  HouseSummary,
  PageResponse,
  HouseCreateDto,
  HouseEditRequestDto,
  HouseDetail, RentalDto, RenovateDto,
} from "@/models/dto/house";

type FetchHousesParams = {
  query?: string;
  page?: number;
  pageSize?: number;
};

// Fetch houses for admin (reusing existing endpoint)
async function fetchHousesForAdmin(
  params: FetchHousesParams = {}
): Promise<PageResponse<HouseSummary>> {
  const { query, page = 1, pageSize = 10 } = params;

  const searchParams = new URLSearchParams();
  if (query && query.trim().length > 0) searchParams.set("query", query);
  searchParams.set("page", String(page));
  searchParams.set("pageSize", String(pageSize));

  const endpoint = `/houses${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;

  const response: ApiResponse<PageResponse<HouseSummary>> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to fetch houses: ${response.error}`
    );
  }

  return response.data!;
}

// Get house details
async function getHouseDetails(id: number): Promise<HouseDetail> {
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

// Create new house
async function createHouse(houseData: HouseCreateDto): Promise<number> {
  const endpoint = "/admin/houses/create";

  const response: ApiResponse<number> = await API.post(endpoint, houseData);

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to create house: ${response.error}`
    );
  }

  return response.data!;
}

// Edit existing house
async function editHouse(
  houseId: number,
  houseData: HouseEditRequestDto
): Promise<string> {
  const endpoint = `/admin/houses/${houseId}/edit`;

  const response: ApiResponse<string> = await API.post(endpoint, houseData);

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to edit house: ${response.error}`
    );
  }

  return response.data!;
}


async function deleteHouse(houseId: number): Promise<string> {
  const endpoint = `/admin/houses/${houseId}/delete`;

  const response: ApiResponse<string> = await API.get(endpoint);

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to delete house: ${response.error}`
    );
  }

  return response.data!;
}

async function updateRentalData(
    houseId: number,
    rentalData: RentalDto
): Promise<string> {
  const endpoint = `/admin/houses/${houseId}/update-rental-data`;

  const response: ApiResponse<string> = await API.post(endpoint, rentalData);

  if (response.error) {
    throw new Error(
        `Status Code: ${response.status} Failed to update rental data: ${response.error}`
    );
  }

  return response.data!;
}

async function updateRenovateData(
    houseId: number,
    renovateData: RenovateDto
): Promise<string> {
  const endpoint = `/admin/houses/${houseId}/update-renovate-data`;

  const response: ApiResponse<string> = await API.post(endpoint, renovateData);

  if (response.error) {
    throw new Error(
        `Status Code: ${response.status} Failed to update renovate data: ${response.error}`
    );
  }

  return response.data!;
}

export {
  fetchHousesForAdmin,
  getHouseDetails,
  createHouse,
  editHouse,
  deleteHouse,
  updateRenovateData,
  updateRentalData
};
