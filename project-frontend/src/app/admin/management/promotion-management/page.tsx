"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { listPromotions, deletePromotion } from "@/services/api/admin/promotions/api";
import type { PromotionResponseDto } from "@/models/dto/promotion";

export default function PromotionListPage() {
    const [promotions, setPromotions] = useState<PromotionResponseDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadPromotions = async () => {
        try {
            const data = await listPromotions({ page: 1, pageSize: 50 });
            setPromotions(data.items);
        } catch (err: any) {
            setError(err.message || "ไม่สามารถโหลดโปรโมชันได้");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPromotions();
    }, []);

    const handleDelete = async (id: string) => {
        const confirm = await Swal.fire({
            title: "ยืนยันการลบ?",
            text: "คุณต้องการลบโปรโมชันนี้หรือไม่? การลบจะไม่สามารถย้อนกลับได้",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "ลบ",
            cancelButtonText: "ยกเลิก",
        });

        if (confirm.isConfirmed) {
            try {
                await deletePromotion(id);
                setPromotions((prev) => prev.filter((p) => p.promotionId !== id));
                await Swal.fire({
                    title: "ลบสำเร็จ!",
                    text: "โปรโมชันถูกลบเรียบร้อยแล้ว",
                    icon: "success",
                    confirmButtonColor: "#8c0016",
                });
            } catch (err: any) {
                Swal.fire({
                    title: "เกิดข้อผิดพลาด",
                    text: err.message || "ไม่สามารถลบโปรโมชันได้",
                    icon: "error",
                    confirmButtonColor: "#8c0016",
                });
            }
        }
    };

    const total = promotions.length;
    const active = promotions.filter((p) => p.isActive).length;
    const inactive = promotions.filter((p) => !p.isActive).length;
    const usage = promotions.reduce((sum, p) => sum + (p.usedCount ?? 0), 0);

    const formatDate = (iso?: string) => {
        if (!iso) return "-";
        const d = new Date(iso);
        return new Intl.DateTimeFormat("th-TH", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).format(d);
    };

    if (loading)
        return (
            <div className="flex justify-center items-center min-h-[70vh]">
                <p className="text-gray-600 text-lg animate-pulse">กำลังโหลด...</p>
            </div>
        );

    if (error)
        return (
            <div className="flex justify-center items-center min-h-[70vh] text-red-600">
                <p>{error}</p>
            </div>
        );

    return (
        <div className="bg-gray-50 min-h-screen px-8 py-6">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">รายการโปรโมชัน</h1>
                <Link
                    href="/admin/management/promotion-management/create"
                    className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227]"
                >
                    + สร้างโปรโมชันใหม่
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-10">
                <div className="bg-white shadow-sm rounded-xl p-4 text-center border border-gray-200">
                    <p className="text-sm text-gray-500">ทั้งหมด</p>
                    <p className="text-2xl font-bold text-gray-800">{total}</p>
                </div>
                <div className="bg-green-50 shadow-sm rounded-xl p-4 text-center border border-green-200">
                    <p className="text-sm text-green-700">Active</p>
                    <p className="text-2xl font-bold text-green-700">{active}</p>
                </div>
                <div className="bg-gray-100 shadow-sm rounded-xl p-4 text-center border border-gray-200">
                    <p className="text-sm text-gray-700">Inactive</p>
                    <p className="text-2xl font-bold text-gray-700">{inactive}</p>
                </div>
                <div className="bg-blue-50 shadow-sm rounded-xl p-4 text-center border border-blue-200">
                    <p className="text-sm text-blue-700">ยอดใช้งานรวม</p>
                    <p className="text-2xl font-bold text-blue-700">{usage}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-[#8c0016] text-white">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase">ชื่อโปรโมชัน</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase">คำอธิบาย</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase">สถานะ</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase">ใช้ไป / จำกัด</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase">วันที่สร้าง</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase">การดำเนินการ</th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                    {promotions.map((p) => (
                        <tr key={p.promotionId} className="hover:bg-gray-50 transition">
                            <td className="px-6 py-3 font-medium text-gray-900">{p.promotionName}</td>
                            <td className="px-6 py-3 text-sm text-gray-600">{p.description || "-"}</td>
                            <td className="px-6 py-3">
                                    <span
                                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                            p.isActive
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-200 text-gray-700"
                                        }`}
                                    >
                                        {p.isActive ? "Active" : "Inactive"}
                                    </span>
                            </td>
                            <td className="px-6 py-3 text-sm text-gray-700">
                                {p.usedCount ?? 0} / {p.usageLimit ?? "∞"}
                            </td>
                            <td className="px-6 py-3 text-sm text-gray-600">
                                {formatDate(p.createdAt?.toString())}
                            </td>
                            <td className="px-6 py-3 space-x-2">
                                <Link
                                    href={`/admin/management/promotion-management/${p.promotionId}`}
                                    className="px-3 py-1 text-sm text-blue-700 bg-blue-100 rounded-full hover:bg-blue-200"
                                >
                                    ดูรายละเอียด
                                </Link>
                                <Link
                                    href={`/admin/management/promotion-management/${p.promotionId}/edit`}
                                    className="px-3 py-1 text-sm text-amber-700 bg-amber-100 rounded-full hover:bg-amber-200"
                                >
                                    แก้ไข
                                </Link>
                                <button
                                    onClick={() => handleDelete(p.promotionId)}
                                    className="px-3 py-1 text-sm text-red-700 bg-red-100 rounded-full hover:bg-red-200"
                                >
                                    ลบ
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
