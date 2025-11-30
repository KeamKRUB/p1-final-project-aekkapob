// Project-related DTOs aligned with backend OpenAPI schema

export interface ProjectCreateDto {
  projectName: string
  projectDescription?: string
  imageId?: number
}

export interface ProjectResponseDto {
  projectName: string
  projectDescription?: string
  imageId?: number
  imageUrl?: string
}

// Legacy interface - keeping for backward compatibility
export interface Project {
  projectName: string;
  projectDescription: string;
  imageId: number;
  imageUrl: string;
}

export interface ProjectSummary {
  projectName: string
  projectDescription?: string
  imageId?: number
  imageUrl?: string
  houseCount?: number // Additional field for UI
}
