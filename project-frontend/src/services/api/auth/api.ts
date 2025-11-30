import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type {
  LoginRequestDto,
  LoginResponse,
  RegisterRequestDto,
  RegisterResponse,
  VerifyRequstDto
} from "../../../models/dto/authentication";

export async function loginUser(
  credentials: LoginRequestDto
): Promise<LoginResponse> {
  const endpoint = "/auth/login";

  const response: ApiResponse<LoginResponse> = await API.post(
    endpoint,
    credentials
  );

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Login failed: ${response.error}`
    );
  }

  return response.data!;
}

export async function registerUser(
  data: RegisterRequestDto
): Promise<RegisterResponse> {
  const endpoint = "/auth/signup";

  const response: ApiResponse<RegisterResponse> = await API.post(
    endpoint,
    data
  );

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Registration failed: ${response.error}`
    );
  }
  console.log("FFFFF",response)
  return response.data!;
}

export async function verifyUser(
  data: VerifyRequstDto
): Promise<string> {
  const endpoint = "/api/user/verify/create";

  const response: ApiResponse<string> = await API.post(
    endpoint,
    data
  );

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Request failed: ${response.error} ${data.idCardImage}`
    );
  }

  return response.data!;
}

export async function getIsVerifying(): Promise<boolean> {
  const endpoint = "/api/user/verify/verify-user";

  const response: ApiResponse<boolean> = await API.get(
    endpoint,{
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} fetch status failed: ${response.error}`
    );
  }

  return response.data!;
}