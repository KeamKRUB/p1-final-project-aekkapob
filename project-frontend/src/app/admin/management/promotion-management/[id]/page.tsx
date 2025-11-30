"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { usePromotionDetail } from "@/hooks/usePromotionDetail";
import type {
    ConditionSpecDto,
    FixedActionParams,
    GiftActionParams,
    PercentageActionParams,
    PromotionActionDto,
} from "@/models/dto/promotion";

export default function PromotionDetailPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const { promotion, conditions, action, loading, error } = usePromotionDetail(id);

    const formatDate = (iso?: string) => {
        if (!iso) return "-";
        const d = new Date(iso);
        return new Intl.DateTimeFormat("th-TH", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        }).format(d);
    };

    if (loading)
        return (
            <div className="flex items-center justify-center min-h-[70vh] text-gray-600">
                <p className="animate-pulse text-lg font-medium">กำลังโหลดข้อมูล...</p>
            </div>
        );

    if (error)
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-red-600">
                <p className="font-semibold text-lg">{error}</p>
                <Link href="/admin/management/promotions" className="mt-4 text-blue-600 hover:underline">
                    ← กลับไปหน้ารายการ
                </Link>
            </div>
        );

    if (!promotion)
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-gray-500">
                <p className="text-lg font-semibold">ไม่พบข้อมูลโปรโมชัน</p>
                <Link href="/admin/management/promotions" className="mt-4 text-blue-600 hover:underline">
                    ← กลับไปหน้ารายการ
                </Link>
            </div>
        );

    const renderCondition = (c: ConditionSpecDto) => {
        switch (c.type) {
            case "DATE_RANGE": {
                const d = c.params as { startDate?: string; endDate?: string };
                return (
                    <p>
                        <span className="font-medium">ช่วงวันที่:</span> {d.startDate} – {d.endDate}
                    </p>
                );
            }
            case "MINIMUM_PRICE": {
                const p = c.params as { minimumPrice: number };
                return (
                    <p>
                        <span className="font-medium">ราคาขั้นต่ำ:</span> {p.minimumPrice} บาท
                    </p>
                );
            }
            case "HOUSE_IN": {
                const p = c.params as { houseIds: string[] };
                return (
                    <p>
                        <span className="font-medium">เฉพาะบ้าน:</span> {p.houseIds.join(", ")}
                    </p>
                );
            }
            default:
                return <code>{JSON.stringify(c.params)}</code>;
        }
    };

    const renderAction = (a: PromotionActionDto) => {
        switch (a.type) {
            case "FIXED": {
                const params = a.params as FixedActionParams;
                return (
                    <p>
                        ลดราคาคงที่ <b>{params.amount}</b> บาท
                    </p>
                );
            }
            case "PERCENTAGE": {
                const params = a.params as PercentageActionParams;
                return (
                    <p>
                        ลด {params.percentage}% สูงสุด {params.maxDiscount ?? "ไม่จำกัด"} บาท
                    </p>
                );
            }
            case "GIFT": {
                const params = a.params as GiftActionParams;
                return (
                    <p>
                        ของขวัญ: {params.giftName} × {params.amount}
                    </p>
                );
            }
            default:
                return <code>{JSON.stringify(a)}</code>;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-8 px-6">
            <div className="mb-4">
                <button
                    onClick={() => router.back()}
                    className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900"
                >
                    <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    กลับไปหน้ารายการโปรโมชัน
                </button>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">{promotion.promotionName}</h1>
                <span
                    className={`px-3 py-1 text-sm font-semibold rounded-full ${
                        promotion.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-200 text-gray-700"
                    }`}
                >
                    {promotion.isActive ? "Active" : "Inactive"}
                </span>
            </div>

            <div className="bg-white rounded-xl shadow p-6 mb-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                    ข้อมูลพื้นฐาน
                </h2>
                <div className="grid sm:grid-cols-2 gap-x-10 gap-y-2 text-gray-700">
                    <p><span className="font-medium">ชื่อ:</span> {promotion.promotionName}</p>
                    <p><span className="font-medium">คำอธิบาย:</span> {promotion.description || "-"}</p>
                    <p><span className="font-medium">ใช้ไป:</span> {promotion.usedCount}</p>
                    <p><span className="font-medium">จำกัดสูงสุด:</span> {promotion.usageLimit ?? "ไม่จำกัด"}</p>
                    <p><span className="font-medium">สร้างเมื่อ:</span> {formatDate(promotion.createdAt)}</p>
                    <p><span className="font-medium">อัปเดตล่าสุด:</span> {formatDate(promotion.updatedAt)}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6 mb-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                    เงื่อนไขการใช้
                </h2>
                {conditions.length > 0 ? (
                    <div className="space-y-2 text-gray-700">
                        {conditions.map((c, i) => (
                            <div key={i} className="border-l-4 border-gray-300 pl-3">
                                {renderCondition(c)}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">ไม่มีเงื่อนไข</p>
                )}
            </div>

            <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                    สิ่งที่โปรโมชันทำ
                </h2>
                {action ? (
                    <div className="text-gray-700 border-l-4 border-green-400 pl-3">
                        {renderAction(action)}
                    </div>
                ) : (
                    <p className="text-gray-500">ไม่มีข้อมูลการกระทำ</p>
                )}
            </div>
        </div>
    );
}
