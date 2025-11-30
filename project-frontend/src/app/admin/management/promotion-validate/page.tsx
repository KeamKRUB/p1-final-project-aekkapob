"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useProjectList } from "@/hooks/useProjectList";
import { fetchHouses } from "@/services/api/user/houses/list-house/api";
import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";
import type { PageResponse, HouseSummary } from "@/models/dto/house";
import type {FixedActionParams, PercentageActionParams, PromotionValidationResult} from "@/models/dto/promotion";

export default function PromotionValidatePage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { data: projectData } = useProjectList();

    const [houses, setHouses] = useState<HouseSummary[]>([]);
    const [selectedProject, setSelectedProject] = useState<string>("");
    const [selectedHouse, setSelectedHouse] = useState<number | null>(null);
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<PromotionValidationResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!selectedProject) {
            setHouses([]);
            return;
        }
        (async () => {
            try {
                setError(null);
                const response: PageResponse<HouseSummary> = await fetchHouses({
                    query: selectedProject,
                    page: 1,
                    pageSize: 50,
                });
                setHouses(response.items);
            } catch (err) {
                console.error(err);
                setError("ไม่สามารถโหลดข้อมูลบ้านได้");
            }
        })();
    }, [selectedProject]);

    const handleValidate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedHouse || !code) {
            setError("กรุณาเลือกบ้านและกรอกโค้ดโปรโมชัน");
            return;
        }

        setLoading(true);
        setResult(null);
        setError(null);

        try {
            const endpoint = `/promotions/validate?houseId=${selectedHouse}&code=${encodeURIComponent(code)}`;
            const response: ApiResponse<PromotionValidationResult> = await API.get(endpoint);

            if (response.error) throw new Error(response.error);
            setResult(response.data!);
        } catch (err: any) {
            setError(err.message || "ตรวจสอบไม่สำเร็จ");
        } finally {
            setLoading(false);
        }
    };

    const renderAction = (action: PromotionValidationResult["action"]) => {
        if (!action) return null;
        switch (action.type) {
            case "FIXED":
                const fixedAction = action.params as FixedActionParams;
                return `ลดราคา ${fixedAction.amount} บาท`;
            case "PERCENTAGE":
                const percentageAction = action.params as PercentageActionParams;
                return `ลด ${percentageAction.percentage}% (สูงสุด ${percentageAction.maxDiscount ?? "ไม่จำกัด"} บาท)`;
            default:
                return `ไม่พบประเภทโปรโมชัน`;
        }
    };

    return (
        <div className="mx-auto max-w-3xl p-6 space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900">ตรวจสอบโปรโมชัน</h1>

            <form onSubmit={handleValidate} className="space-y-4">
                <div>
                    <label htmlFor="project-select" className="block text-sm font-medium text-gray-700 mb-1">โครงการ</label>
                    <select
                        id="project-select"
                        value={selectedProject}
                        onChange={(e) => setSelectedProject(e.target.value)}
                        className="border rounded-md px-3 py-2 w-full"
                    >
                        <option value="">-- เลือกโครงการ --</option>
                        {projectData.items.map((p) => (
                            <option key={p.projectName} value={p.projectName}>
                                {p.projectName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="house-select" className="block text-sm font-medium text-gray-700 mb-1">บ้าน</label>
                    <select
                        id="house-select"
                        value={selectedHouse ?? ""}
                        onChange={(e) => setSelectedHouse(Number(e.target.value) || null)}
                        disabled={!houses.length}
                        className="border rounded-md px-3 py-2 w-full"
                    >
                        <option value="">-- เลือกบ้าน --</option>
                        {houses.map((h) => (
                            <option key={h.houseId} value={h.houseId}>
                                {h.houseName ?? `บ้าน #${h.houseId}`} — {h.price?.toLocaleString()} บาท
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="promo-code-input" className="block text-sm font-medium text-gray-700 mb-1">โค้ดโปรโมชัน</label>
                    <input
                        id="promo-code-input"
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="กรอกโค้ด เช่น SUMMER2025"
                        className="border rounded-md px-3 py-2 w-full"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227] disabled:opacity-50"
                >
                    {loading ? "กำลังตรวจสอบ..." : "ตรวจสอบโปรโมชัน"}
                </button>
            </form>

            {error && (
                <div className="border border-red-300 bg-red-50 text-red-700 p-3 rounded-md">
                    ❌ {error}
                </div>
            )}

            {result && (
                <div
                    className={`border p-4 rounded-md ${
                        result.valid ? "border-green-300 bg-green-50 text-green-700" : "border-red-300 bg-red-50 text-red-700"
                    }`}
                >
                    <div className="font-semibold mb-2">
                        {result.valid ? "ใช้โปรโมชันได้" : "ใช้โปรโมชันไม่ได้"}
                    </div>
                    {result.valid && result.action && (
                        <div className="mt-3 text-sm">
                            <div>รายละเอียด: {renderAction(result.action)}</div>
                            <div>ราคาหลังส่วนลด: {result.finalPrice?.toLocaleString()} บาท</div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
