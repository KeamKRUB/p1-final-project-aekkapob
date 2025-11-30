import API from "@/services/api/handler/api";
import type {
    PageResponse,
} from "@/models/dto/house";
import type {
    CreatePromotionDto,
    PromotionResponseDto,
    AddCompositeConditionRequest,
    SetActionRequest,
} from "@/models/dto/promotion";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import {PromotionValidationResult} from "@/models/dto/promotion";

export async function listPromotions(params?: {
    query?: string;
    filter?: string;
    page?: number;
    pageSize?: number;
}): Promise<PageResponse<PromotionResponseDto>> {
    const searchParams = new URLSearchParams();
    if (params?.query) searchParams.set("query", params.query);
    if (params?.filter) searchParams.set("filter", params.filter);
    if (params?.page && params.page > 1) searchParams.set("page", String(params.page));
    if (params?.pageSize && params.pageSize !== 6) searchParams.set("pageSize", String(params.pageSize));

    const endpoint = `/promotions${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;

    const res: ApiResponse<PageResponse<PromotionResponseDto>> = await API.get(endpoint, { cache: "no-store" });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to list promotions: ${res.error}`);
    return res.data!;
}

export async function getPromotion(id: string): Promise<PromotionResponseDto> {
    const res: ApiResponse<PromotionResponseDto> = await API.get(`/promotions/${id}`, {
        cache: "no-store",
        credentials: "include",
    });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to get promotion: ${res.error}`);
    return res.data!;
}

export async function getPromotionConditions(id: string): Promise<any[]> {
    const res: ApiResponse<any[]> = await API.get(`/promotions/${id}/get-conditions`, {
        cache: "no-store",
        credentials: "include",
    });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to get conditions: ${res.error}`);
    return res.data!;
}

export async function getPromotionAction(id: string): Promise<any> {
    const res: ApiResponse<any> = await API.get(`/promotions/${id}/get-action`, {
        cache: "no-store",
        credentials: "include",
    });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to get action: ${res.error}`);
    return res.data!;
}

export async function createPromotion(body: CreatePromotionDto): Promise<PromotionResponseDto> {
    const res: ApiResponse<PromotionResponseDto> = await API.post(`/promotions/create`, body);
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to create promotion: ${res.error}`);
    return res.data!;
}

export async function updatePromotion(id: string, body: Partial<CreatePromotionDto>): Promise<PromotionResponseDto> {
    const res: ApiResponse<PromotionResponseDto> = await API.post(`/promotions/${id}`, body, { method: "PUT" });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to update promotion: ${res.error}`);
    return res.data!;
}

export async function deletePromotion(id: string): Promise<void> {
    const res: ApiResponse<void> = await API.post(`/promotions/${id}`, undefined, { method: "DELETE" });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to delete promotion: ${res.error}`);
}

export async function addCompositeConditions(promotionId: string, body: AddCompositeConditionRequest): Promise<number> {
    const res: ApiResponse<number> = await API.post(`/promotions/${promotionId}/add-conditions`, body);
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to add conditions: ${res.error}`);
    return res.data!;
}

export async function checkPromotion(promotionId: string, houseId: number): Promise<boolean> {
    const endpoint = `/promotions/${promotionId}/check?houseId=${houseId}`;
    const res: ApiResponse<boolean> = await API.get(endpoint, { cache: "no-store" });
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to check promotion: ${res.error}`);
    return res.data!;
}

export async function setPromotionAction(promotionId: string, body: SetActionRequest): Promise<void> {
    const res: ApiResponse<void> = await API.post(`/promotions/${promotionId}/action`, body);
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to set action: ${res.error}`);
}

export async function getHousesByProject(projectId: number) {
    const res = await API.get(`/projects/${projectId}/houses`);
    return res.data ?? [];
}

export async function validatePromotionCode(houseId: number, code: string): Promise<PromotionValidationResult> {
    const res: ApiResponse<PromotionValidationResult> = await API.get(
        `/promotions/validate?houseId=${houseId}&code=${code}`,
        { cache: "no-store" }
    );

    if (res.error) throw new Error(res.error);
    if (!res.data) throw new Error("ไม่มีข้อมูลตอบกลับจากเซิร์ฟเวอร์");
    return res.data;
}

export async function getProjects() {
    const res = await API.get("/projects");
    if (res.error) throw new Error(`Status Code: ${res.status} Failed to get projects: ${res.error}`);
    return res.data ?? [];
}