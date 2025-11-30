// House-related DTOs aligned with backend OpenAPI schema

export type HouseStatus = "INVEST" | "RENTAL" | "BOTH" | "NONE"
export type HouseType = "NORMAL"

export interface Address {
	id?: number
	postalCode?: string
	houseAddress?: string
	area?: string
	substrict?: string
	province?: string
	lat?: number
	lon?: number
}

export interface RentalDto {
	rentalYield?: number
	propertyTax?: number
	maintenanceCost?: number
	additionalData?: string
}

export interface RenovateDto {
	innovateCost?: number
	lawInformation?: string
	additionalData?: string
	structure?: string
}

export interface HouseSummary {
	houseId: number;
	projectName?: string;
	houseName?: string;
	caption?: string;
	proposedProjectName?: string;
	houseType?: string;
	price?: number;
	bedrooms?: number;
	bathrooms?: number;
	squareFootage?: number;
	yearBuilt?: number;
	garageSpaces?: number;
	description?: string;
	imageId?: number[];
	rental?: RentalDto;
	renovate?: RenovateDto;
	lawInformation?: string;
	structure?: string;
	additionalData?: string;
	houseStatus?: HouseStatus;
	address: Address
}


export interface HouseDetail extends Omit<HouseSummary, "description"> {
	description?: string
	registeredForVisit?: boolean
}

export interface HouseCreateDto {
	houseName?: string
	houseType?: HouseType
	price?: string
	houseDescription?: string
	imageId?: number[]
	projectName?: string
	caption?: string
	address?: Address
	bedrooms?: number
	bathrooms?: number
	squareFootage?: number
	yearBuilt?: number
	garageSpaces?: number
	lawInformation?: string
	structure?: string
}


export interface HouseCreateByInvestorDto {
	houseName?: string
	houseType?: string
	price?: string
	houseDescription?: string
	imageId?: number[]
	purposedProjectName?: string
	caption?: string
	address?: Address
	bedrooms?: number
	bathrooms?: number
	squareFootage?: number
	yearBuilt?: number
	garageSpaces?: number
	lawInformation?: string
	structure?: string
}

export interface HouseRequestDto {
	requestId?: string;
	userId?: string;
	user?: {
		userId?: string;
		email?: string;
		firstName?: string;
		lastName?: string;
	};
	house: HouseSummary;
	status?: string;
	submittedAt?: string;
	reviewedAt?: string;
	adminComment?: string;
}

export interface HouseEditRequestDto {
	houseName?: string
	project?: string
	caption?: string
	houseDescription?: string
	address?: Address
	price?: number
	bedrooms?: number
	bathrooms?: number
	squareFootage?: number
	yearBuilt?: number
	garageSpaces?: number
	houseType?: string
	lawInformation?: string
	structure?: string
	imageId?: number[]
}

export interface HouseEditInvestorRequestDto {
	houseName?: string
	project?: string
	caption?: string
	houseDescription?: string
	address?: Address
	price?: number
	bedrooms?: number
	bathrooms?: number
	squareFootage?: number
	yearBuilt?: number
	garageSpaces?: number
	houseType?: string
	lawInformation?: string
	structure?: string
	imageId?: number[]
}

export interface PageResponse<T> {
	items: T[]
	page: number
	pageSize: number
	totalItems: number
	totalPages: number
}

