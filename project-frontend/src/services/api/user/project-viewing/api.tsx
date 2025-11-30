import API from "@/services/api/handler/api";
import { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { Project } from "@/models/dto/project";

const fetchAllProjectData = async (): Promise<Project[]> => {
  const response: ApiResponse<Project[]> = await API.get("/project", {
    method: "GET",
  });
  if (response.error) {
    throw new Error("Failed to fetch project data");
  }
  return response.data!;
};

export { fetchAllProjectData };
