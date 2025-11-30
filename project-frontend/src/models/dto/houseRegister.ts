import type { HouseSummary } from "@/models/dto/house";

export interface UserRespondDto {
    firstName : string;
    lastName : string;
    email : string;
    phoneNumber : string;
    role : string
}

export interface HouseRegisterRespondDto {
  registerId : string;
  houseDetailDto: HouseSummary;
  userRespondDto: UserRespondDto;
  date : Date
  status : string
}

export interface HouseRegisterApproveDto {
  registerId : string
}
