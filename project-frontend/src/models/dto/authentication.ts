// DTO for login request
export interface LoginRequestDto {
  identifier: string;
  password: string;
}

// DTO for login response from backend
export interface LoginResponse {
  success: boolean;
  status: string;
  token: string;
}

// DTO for register request
export interface RegisterRequestDto {
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface VerifyRequstDto {
  citizenId : string;
  idCardImage : string;
}

// DTO for register response from backend
export interface RegisterResponse {
  success: boolean;
  status: string;
  token: string;
}