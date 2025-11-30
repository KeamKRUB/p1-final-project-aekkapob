export interface Banner{
    bannerId: string,
    bannerName: string,
    bannerType: string,
    bannerPath: string,
    bannerLink: string
}

export interface BannerResponseDTO {
    banner: Banner[]
    success: boolean
    status: string
}

export interface BannerEditRequestDTO{
    bannerId: string,
    banner: Banner,
    image: File
}
export interface BannerEditResponseDTO{
    success: boolean
    status: string
}
