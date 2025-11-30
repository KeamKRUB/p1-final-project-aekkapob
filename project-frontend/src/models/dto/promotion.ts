export type LogicalOperator = "AND" | "OR" | "NOT";

export interface CreatePromotionDto {
    promotionName: string;
    description: string;
    isActive: boolean;
    usageLimit: number;
    usedCount: number;
}

export interface PromotionResponseDto {
    promotionId: string;
    promotionName: string;
    description: string;
    isActive: boolean;
    usageLimit: number;
    usedCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface PageResponse<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
}

export type ConditionType =
    | "DATE_RANGE"
    | "MINIMUM_PRICE"
    | "PRODUCT_CATEGORY"
    | "HOUSE_IN";

export interface DateRangeParams {
    startDate: string;
    endDate: string;
}

export interface MinimumPriceParams {
    minimumPrice: number;
}

export interface HouseInParams {
    houseIds: (string | number)[];
}

export interface ProductCategoryParams {
    categoryId: string | number;
}

export type ConditionParams =
    | DateRangeParams
    | MinimumPriceParams
    | HouseInParams
    | ProductCategoryParams;

export interface ConditionSpecDto {
    type: ConditionType;
    operator?: LogicalOperator;
    params: Record<string, any>;
}

export interface AddCompositeConditionRequest {
    operator: LogicalOperator;
    conditions: ConditionSpecDto[];
}

export type ActionType = "FIXED" | "PERCENTAGE" | "GIFT";

export interface FixedActionParams {
    amount: number;
}

export interface PercentageActionParams {
    percentage: number;
    maxDiscount?: number | null;
}

export interface GiftActionParams {
    giftName: string;
    amount: number;
}

export type ActionParams =
    | FixedActionParams
    | PercentageActionParams
    | GiftActionParams;

export interface PromotionActionDto {
    type: ActionType;
    params: ActionParams;
}

export interface SetActionRequest {
    type: ActionType;
    params: ActionParams;
}

export interface PromotionDetailDto {
    promotion: PromotionResponseDto;
    conditions: ConditionSpecDto[];
    action: PromotionActionDto | null;
}

export interface PromotionValidationResult {
    valid: boolean;
    message?: string;
    action?: PromotionActionDto;
    finalPrice: number;
}
