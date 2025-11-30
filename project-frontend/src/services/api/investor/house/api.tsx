import type {
  HouseCreateByInvestorDto,
  HouseRequestDto,
  HouseEditRequestDto
} from "@/models/dto/house"

// import { authenticatedFetch } from "@/services/api/apiClient"
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import API from "@/services/api/handler/api";


export async function fetchUserHouseRequests(): Promise<HouseRequestDto[]> {
  const endpoint = "/investor/sell-house-management";

  const response: ApiResponse<HouseRequestDto[]> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to fetch house requests: ${response.error}`
    );
  }

  return response.data!;
}

// Create new house
async function createHouseByInvestor(houseData: HouseCreateByInvestorDto): Promise<string> {
  const endpoint = "/investor/sell-house-propose";

  const response: ApiResponse<string> = await API.post(endpoint, houseData);

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to create house: ${response.error}`
    );
  }

  return response.data!;
}

export async function getHouseRequestDetail(requestId: string): Promise<HouseRequestDto> {
  const endpoint = `/investor/sell-house-management/${requestId}`;
  const response: ApiResponse<HouseRequestDto> = await API.get(endpoint,{
    cache: "no-store",
  });
  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to fetch request detail: ${response.error}`
    );
  }
  console.log("XXXX",response.data)
  return response.data!;
}

async function editHouseByInvestor(
  requestId: string,
  houseData: HouseEditRequestDto
): Promise<string> {
  const endpoint = `/investor/sell-house-propose/${requestId}/edit`;
  const response: ApiResponse<string> = await API.post(endpoint, houseData);

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to edit house: ${response.error}`
    );
  }

  return response.data!;
}


export {
  // createInvestorHouse,
  editHouseByInvestor,
  createHouseByInvestor
}