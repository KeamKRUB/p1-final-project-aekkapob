export interface VerificationRequestDto {
    requestId: string
    citizenId: string
    requestStatus: string;
    idCardImage: string;
    requestDate: Date;
    user : UserDto
}

export interface UserDto {
    userId :string
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;

}

