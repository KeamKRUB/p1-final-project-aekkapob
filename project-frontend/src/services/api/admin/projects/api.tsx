import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type {
  ProjectCreateDto,
  ProjectResponseDto,
  ProjectSummary,
} from "@/models/dto/project";

// Get all projects
async function fetchProjects(): Promise<ProjectResponseDto[]> {
  const endpoint = "/project";

  const response: ApiResponse<ProjectResponseDto[]> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to fetch projects: ${response.error}`
    );
  }

  return response.data!;
}

// Create new project
async function createProject(
  projectData: ProjectCreateDto
): Promise<ProjectResponseDto> {
  const endpoint = "/admin/project";

  const response: ApiResponse<ProjectResponseDto> = await API.post(
    endpoint,
    projectData
  );

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to create project: ${response.error}`
    );
  }

  return response.data!;
}

// Delete project
async function deleteProject(projectName: string): Promise<string> {
  const endpoint = `/admin/project/delete/${projectName}`;

  const response: ApiResponse<string> = await API.get(endpoint);

  if (response.error) {
    throw new Error(
      `Status Code: ${response.status} Failed to delete project: ${response.error}`
    );
  }

  return response.data!;
}

// Get projects with enhanced data for admin (including house count)
async function fetchProjectsForAdmin(): Promise<ProjectSummary[]> {
  try {
    const projects = await fetchProjects();

    // Transform to ProjectSummary format and add house count
    const projectSummaries: ProjectSummary[] = projects.map((project) => ({
      ...project,
      houseCount: 0, // We'll need to get this from houses API if needed
    }));

    return projectSummaries;
  } catch (error) {
    throw error;
  }
}

export { fetchProjects, createProject, deleteProject, fetchProjectsForAdmin };
