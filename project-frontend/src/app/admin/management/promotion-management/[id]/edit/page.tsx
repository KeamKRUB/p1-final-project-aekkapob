"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePromotionDetail } from "@/hooks/usePromotionDetail";
import PromotionBasic, { BasicState } from "@/components/promotion/PromotionBasicForm";
import PromotionAction, { ActionState } from "@/components/promotion/PromotionActionForm";
import PromotionConditions, { ConditionsState, HouseLite, LogicalOperator } from "@/components/promotion/PromotionConditionForm";
import {
    FixedActionParams,
    PercentageActionParams,
    GiftActionParams,
} from "@/models/dto/promotion";
import {
    updatePromotion,
    addCompositeConditions,
    setPromotionAction,
} from "@/services/api/admin/promotions/api";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888";

export default function PromotionEditPage() {
    const params = useParams();
    const router = useRouter();
    const promotionId = params?.id as string;
    const { promotion, conditions, action, loading, error } = usePromotionDetail(promotionId);

    const [basic, setBasic] = useState<BasicState>({
        promotionName: "",
        description: "",
        isActive: true,
        usageLimit: 0,
        usedCount: 0,
    });

    const [formConditions, setFormConditions] = useState<ConditionsState>({
        operator: "AND",
        conditions: [],
    });

    const [formAction, setFormAction] = useState<ActionState>({
        actionType: "FIXED",
        fixedAmount: undefined,
        percentage: undefined,
        maxDiscount: undefined,
        gifts: [],
    });

    const [houses, setHouses] = useState<HouseLite[]>([]);
    const [houseErr, setHouseErr] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch(`${API_BASE}/houses`, { credentials: "include" });
                if (!res.ok) throw new Error(String(res.status));
                const data = await res.json();
                const items: any[] = data.items || data || [];
                setHouses(
                    items.map((h) => ({
                        id: h.houseId ?? h.id,
                        name: h.houseName ?? h.name ?? `House #${h.houseId ?? h.id}`,
                        price: h.price,
                    }))
                );
            } catch {
                setHouseErr("โหลดรายการบ้านไม่สำเร็จ");
            }
        })();
    }, []);

    useEffect(() => {
        if (!promotion) return;

        setBasic({
            promotionName: promotion.promotionName,
            description: promotion.description ?? "",
            isActive: promotion.isActive,
            usageLimit: promotion.usageLimit ?? 0,
            usedCount: promotion.usedCount ?? 0,
        });

        const mappedConditions =
            conditions
                ?.map((c) => {
                    switch (c.type) {
                        case "DATE_RANGE": {
                            const p = c.params as { startDate?: string; endDate?: string };
                            return {
                                type: "DATE_RANGE",
                                dateRange: {
                                    startDate: p.startDate?.split("T")[0],
                                    endDate: p.endDate?.split("T")[0],
                                },
                            };
                        }
                        case "MINIMUM_PRICE": {
                            const p = c.params as { minimumPrice: number };
                            return { type: "MINIMUM_PRICE", minimumPrice: p.minimumPrice };
                        }
                        case "HOUSE_IN": {
                            const p = c.params as { houseIds: string[] };
                            return { type: "HOUSE_IN", houseIds: p.houseIds || [] };
                        }
                        default:
                            return null;
                    }
                })
                .filter(Boolean) ?? [];

        setFormConditions({
            operator: "AND",
            conditions: mappedConditions as any,
        });

        if (action) {
            switch (action.type) {
                case "FIXED": {
                    const params = action.params as FixedActionParams;
                    setFormAction({
                        actionType: "FIXED",
                        fixedAmount: params.amount,
                    });
                    break;
                }
                case "PERCENTAGE": {
                    const params = action.params as PercentageActionParams;
                    setFormAction({
                        actionType: "PERCENTAGE",
                        percentage: params.percentage ?? 0,
                        maxDiscount: params.maxDiscount ?? undefined,
                    });
                    break;
                }
                case "GIFT": {
                    const params = action.params as GiftActionParams;
                    setFormAction({
                        actionType: "GIFT",
                        gifts: [
                            {
                                giftName: params.giftName,
                                giftAmount: params.amount,
                            },
                        ],
                    });
                    break;
                }
            }
        }
    }, [promotion, conditions, action]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        setSuccessMsg(null);
        try {
            await updatePromotion(promotionId, {
                promotionName: basic.promotionName,
                description: basic.description,
                isActive: basic.isActive,
                usageLimit: Number(basic.usageLimit),
                usedCount: Number(basic.usedCount),
            });

            if (formConditions.conditions.length > 0) {
                const conds = formConditions.conditions
                    .map((c) => {
                        if (c.type === "DATE_RANGE" && c.dateRange?.startDate && c.dateRange?.endDate) {
                            return {
                                type: "DATE_RANGE",
                                params: {
                                    startDate: new Date(c.dateRange.startDate).toISOString(),
                                    endDate: new Date(c.dateRange.endDate).toISOString(),
                                },
                            };
                        }
                        if (c.type === "MINIMUM_PRICE" && typeof c.minimumPrice === "number") {
                            return { type: "MINIMUM_PRICE", params: { minimumPrice: c.minimumPrice } };
                        }
                        if (c.type === "HOUSE_IN" && c.houseIds?.length) {
                            return { type: "HOUSE_IN", params: { houseIds: c.houseIds } };
                        }
                        return null;
                    })
                    .filter(Boolean) as any[];

                await addCompositeConditions(promotionId, {
                    operator: formConditions.operator as LogicalOperator,
                    conditions: conds,
                });
            }

            if (formAction.actionType === "FIXED") {
                await setPromotionAction(promotionId, {
                    type: "FIXED",
                    params: { amount: formAction.fixedAmount ?? 0 },
                });
            } else if (formAction.actionType === "PERCENTAGE") {
                await setPromotionAction(promotionId, {
                    type: "PERCENTAGE",
                    params: {
                        percentage: formAction.percentage ?? 0,
                        maxDiscount: formAction.maxDiscount ?? null,
                    },
                });
            } else if (formAction.actionType === "GIFT" && formAction.gifts?.length) {
                const g = formAction.gifts[0];
                await setPromotionAction(promotionId, {
                    type: "GIFT",
                    params: { giftName: g.giftName, amount: g.giftAmount ?? 1 },
                });
            }

            setSuccessMsg("บันทึกการแก้ไขโปรโมชันสำเร็จ");
            setTimeout(() => router.push("/admin/management/promotions"), 1000);
        } catch (err: any) {
            alert(err.message || "ไม่สามารถอัปเดตโปรโมชันได้");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-6 text-gray-500">⏳ กำลังโหลดข้อมูล...</div>;
    if (error) return <div className="p-6 text-red-600">{error}</div>;

    return (
        <div className="mx-auto max-w-5xl p-6 space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900 mb-4">แก้ไขโปรโมชัน</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <PromotionBasic value={basic} onChange={setBasic} />
                <PromotionConditions value={formConditions} onChange={setFormConditions} houseOptions={houses} />
                <PromotionAction value={formAction} onChange={setFormAction} />
                {successMsg && (
                    <div className="rounded-md border border-green-300 p-3 text-green-700 bg-green-50">
                        {successMsg}
                    </div>
                )}
                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
                    >
                        {saving ? "กำลังบันทึก..." : "บันทึกการแก้ไข"}
                    </button>
                    <button
                        type="button"
                        className="rounded-md border px-4 py-2 hover:bg-gray-100"
                        onClick={() => router.push("/admin/management/promotions")}
                    >
                        ยกเลิก
                    </button>
                </div>
            </form>
            {houseErr && <p className="text-sm text-red-600">{houseErr}</p>}
        </div>
    );
}
