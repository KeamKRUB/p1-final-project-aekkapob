import { HouseRegisterRespondDto } from "@/models/dto/houseRegister";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import API from "@/services/api/handler/api";

// export async function fetchHouseRegisters(): Promise<HouseRegisterRespondDto[]> {
//   const res = await fetch("/house-visit/register");
//   if (!res.ok) {
//     throw new Error("Failed to fetch house registers");
//   }
//   return res.json();
// }

export async function fetchHouseRegisters(): Promise<HouseRegisterRespondDto[]> {
  const endpoint = "/house-visit/register";

  const response: ApiResponse<HouseRegisterRespondDto[]> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to fetch house requests: ${response.error}`
    );
  }

  return response.data!;
}