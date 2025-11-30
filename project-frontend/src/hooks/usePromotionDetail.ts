"use client";

import { useEffect, useState } from "react";
import {
    getPromotion,
    getPromotionConditions,
    getPromotionAction,
} from "@/services/api/admin/promotions/api";
import type {
    PromotionResponseDto,
    ConditionSpecDto,
    PromotionActionDto,
} from "@/models/dto/promotion";

export function usePromotionDetail(promotionId?: string) {
    const [promotion, setPromotion] = useState<PromotionResponseDto | null>(null);
    const [conditions, setConditions] = useState<ConditionSpecDto[]>([]);
    const [action, setAction] = useState<PromotionActionDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!promotionId) return;

        const load = async () => {
            try {
                setLoading(true);
                setError(null);

                const p = await getPromotion(promotionId);
                const condRes = await getPromotionConditions(promotionId).catch(() => []);
                const actRes = await getPromotionAction(promotionId).catch(() => null);

                setPromotion(p);
                setConditions(condRes);
                setAction(actRes);
            } catch (err: any) {
                console.error("โหลด promotion detail ล้มเหลว:", err);
                setError(err.message || "โหลดข้อมูลไม่สำเร็จ");
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [promotionId]);

    return { promotion, conditions, action, loading, error };
}
