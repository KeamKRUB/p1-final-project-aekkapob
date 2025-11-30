// /hooks/usePromotionCreate.ts
"use client";

import { useCallback, useState } from "react";
import {
    createPromotion,
    addCompositeConditions,
    setPromotionAction,
} from "@/services/api/admin/promotions/api";
import type {
    CreatePromotionDto,
    PromotionResponseDto,
    LogicalOperator,
    ActionType,
    ConditionSpecDto,
    AddCompositeConditionRequest,
    SetActionRequest,
} from "@/models/dto/promotion";

export interface PromotionFormValues {
    basic: CreatePromotionDto;
    conditions: {
        operator: LogicalOperator;
        conditions: {
            type: "DATE_RANGE" | "MINIMUM_PRICE" | "HOUSE_IN" | "PRODUCT_CATEGORY";
            operator: LogicalOperator;
            params: Record<string, any>;
        }[];
    };
    action: {
        actionType: ActionType;
        fixedAmount?: number;
        percent?: number;
        maxDiscount?: number;
        gifts?: { giftName: string; giftAmount: number }[];
        giftAmount?: number;
    };
}


interface UsePromotionCreate {
    loading: boolean;
    error: string | null;
    result: PromotionResponseDto | null;
    submit: (values: PromotionFormValues) => Promise<PromotionResponseDto>;
    reset: () => void;
}

export function usePromotionCreate(): UsePromotionCreate {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<PromotionResponseDto | null>(null);

    const reset = useCallback(() => {
        setLoading(false);
        setError(null);
        setResult(null);
    }, []);

    const buildConditionSpecs = useCallback(
        (values: PromotionFormValues): ConditionSpecDto[] => {
            return values.conditions.conditions.map((c) => ({
                type: c.type,
                operator: c.operator,
                params: c.params,
            }));
        },
        []
    );


    const buildActionRequest = useCallback((values: PromotionFormValues): SetActionRequest => {
        const t = values.action.actionType;
        switch (t) {
            case "FIXED": {
                const amount = values.action.fixedAmount ?? 0;
                if (amount <= 0) throw new Error("กรอกจำนวนเงินลดแบบ Fixed ให้ถูกต้อง");
                return { type: "FIXED", params: { amount } };
            }
            case "PERCENTAGE": {
                const percentage = values.action.percent ?? 0;
                if (percentage <= 0) throw new Error("กรอก % ส่วนลดให้ถูกต้อง");
                const maxDiscount = values.action.maxDiscount ?? null;
                return { type: "PERCENTAGE", params: { percentage, maxDiscount } };
            }
            case "GIFT": {
                const gift = values.action.gifts?.[0];
                if (!gift?.giftName) throw new Error("ระบุชื่อของขวัญให้ถูกต้อง");
                return { type: "GIFT", params: { giftName: gift.giftName, amount: gift.giftAmount } };
            }

            default:
                throw new Error("Unsupported action type");
        }
    }, []);

    const submit = useCallback(async (values: PromotionFormValues) => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            // create
            const created = await createPromotion(values.basic);

            // conditions
            const conds = buildConditionSpecs(values);
            if (conds.length > 0) {
                const addReq: AddCompositeConditionRequest = {
                    operator: values.conditions.operator,
                    conditions: conds,
                };
                await addCompositeConditions(created.promotionId, addReq);
            }

            // action
            const actionReq = buildActionRequest(values);
            await setPromotionAction(created.promotionId, actionReq);

            setResult(created);
            return created;
        } catch (err) {
            const msg =
                err instanceof Error ? err.message : "ไม่สามารถสร้างโปรโมชันได้";
            setError(msg);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [buildActionRequest, buildConditionSpecs]);

    return { loading, error, result, submit, reset };
}

export default usePromotionCreate;
