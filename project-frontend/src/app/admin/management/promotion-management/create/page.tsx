"use client";
import React, { useEffect, useState } from "react";
import PromotionBasic, { BasicState } from "@/components/promotion/PromotionBasicForm";
import PromotionAction, { ActionState } from "@/components/promotion/PromotionActionForm";
import PromotionConditions, { ConditionsState, HouseLite } from "@/components/promotion/PromotionConditionForm";
import { usePromotionCreate } from "@/hooks/usePromotionCreate";

export default function PromotionCreatePage() {
    const { loading, error, result, submit, reset } = usePromotionCreate();
    const [houses, setHouses] = useState<HouseLite[]>([]);
    const [houseErr, setHouseErr] = useState<string | null>(null);

    const [basic, setBasic] = useState<BasicState>({
        promotionName: "",
        description: "",
        isActive: true,
        usageLimit: 0,
        usedCount: 0,
    });

    const [conditions, setConditions] = useState<ConditionsState>({
        operator: "AND",
        conditions: [],
    });

    const [action, setAction] = useState<ActionState>({
        actionType: "FIXED",
        fixedAmount: undefined,
        percentage: undefined,
        maxDiscount: undefined,
        gifts: [],
    });

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("http://localhost:8888/houses?page=1&pageSize=50", { credentials: "include" });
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formValues = {
            basic,
            conditions: {
                operator: conditions.operator,
                conditions: conditions.conditions.map((c) => {
                    let params: Record<string, any> = {};
                    switch (c.type) {
                        case "DATE_RANGE":
                            params = {
                                startDate: c.dateRange?.startDate ? new Date(c.dateRange.startDate).toISOString() : undefined,
                                endDate: c.dateRange?.endDate ? new Date(c.dateRange.endDate).toISOString() : undefined,
                            };
                            break;
                        case "MINIMUM_PRICE":
                            params = { minimumPrice: c.minimumPrice };
                            break;
                        case "HOUSE_IN":
                            params = { houseIds: c.houseIds };
                            break;
                        case "PRODUCT_CATEGORY":
                            params = { categoryId: c.categoryId };
                            break;
                    }
                    return {
                        type: c.type,
                        operator: c.operator ?? "AND",
                        params,
                    };
                }),
            },
            action: {
                actionType: action.actionType,
                fixedAmount: action.fixedAmount,
                percentage: action.percentage,
                maxDiscount: action.maxDiscount,
                gifts: action.gifts,
            },
        };

        await submit(formValues);
    };

    return (
        <div className="mx-auto max-w-5xl p-6 space-y-6">
            <h1 className="text-2xl font-semibold">สร้างโปรโมชัน</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <PromotionBasic value={basic} onChange={setBasic} />
                <PromotionConditions value={conditions} onChange={setConditions} houseOptions={houses} />
                <PromotionAction value={action} onChange={setAction} />

                {error && <div className="rounded-md border border-red-300 p-3 text-red-700">{error}</div>}
                {result && (
                    <div className="rounded-md border p-3 space-y-1">
                        <div className="font-medium">สร้างโปรโมชันสำเร็จ</div>
                        <div className="text-sm">
                            Promotion ID:{" "}
                            <span className="rounded bg-gray-100 px-2 py-0.5">{result.promotionId}</span>
                        </div>
                        <div className="text-sm">ชื่อ: {result.promotionName}</div>
                    </div>
                )}

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
                    >
                        {loading ? "กำลังสร้าง..." : "สร้างโปรโมชัน"}
                    </button>
                    <button type="button" className="rounded-md border px-4 py-2" onClick={reset}>
                        ล้างฟอร์ม
                    </button>
                </div>
            </form>

            {houseErr && <p className="text-sm text-red-600">{houseErr}</p>}
        </div>
    );
}
