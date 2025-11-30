import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { RenderSpec } from "@/models/dto/render-specification";

/**
 * Transform backend render spec format to frontend format
 * Converts 'composite' field to 'isComposite' recursively
 */
function transformRenderSpec(spec: any): RenderSpec {
  if (!spec || typeof spec !== 'object') {
    console.warn('Invalid render spec:', spec);
    return spec;
  }

  // Create transformed object with isComposite field
  const transformed: any = {
    type: spec.type,
    isComposite: spec.composite ?? spec.isComposite ?? false,
    value: spec.value,
  };

  // Preserve special properties like columns for grid
  if (spec.columns !== undefined) {
    transformed.columns = spec.columns;
  }

  // Preserve sectionTitle for sections (if backend sends it)
  if (spec.sectionTitle !== undefined) {
    transformed.sectionTitle = spec.sectionTitle;
  }

  // Recursively transform children if this is a composite component
  if (transformed.isComposite && Array.isArray(transformed.value)) {
    transformed.value = transformed.value.map((child: any) =>
      transformRenderSpec(child)
    );
  }

  return transformed as RenderSpec;
}

/**
 * Get house render specification for dynamic UI rendering
 * Fetches from the v2 endpoint that returns render specifications
 */
async function getHouseRenderSpec(id: number): Promise<RenderSpec> {
  const endpoint = `/houses/${id}/v2`;
  console.log(`Fetching house render specification from: ${endpoint}`);

  const response: ApiResponse<any> = await API.get(endpoint, {
    cache: "no-store",
  });

  if (response.error) {
    console.error(
      `Status Code: ${response.status} Failed to fetch house render specification: ${response.error}`
    );

    throw new Error(
      `Status Code: ${response.status} Failed to fetch house render specification: ${response.error}`
    );
  }

  if (!response.data) {
    console.error("Render specification is missing from API response");
    throw new Error("Render specification is missing from API response");
  }

  // Transform the backend format to frontend format
  const transformedSpec = transformRenderSpec(response.data);

  return transformedSpec;
}


export { getHouseRenderSpec };
