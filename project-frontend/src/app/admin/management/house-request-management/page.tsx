"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchAllHouseRequests } from "@/services/api/admin/house-request/api";
import type { HouseRequestDto } from "@/models/dto/house";

export default function AdminHouseRequestsPage() {
    const [requests, setRequests] = useState<HouseRequestDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filterStatus, setFilterStatus] = useState<string>("ALL");

    useEffect(() => {
        async function loadRequests() {
            try {
                const data = await fetchAllHouseRequests();
                setRequests(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadRequests();
    }, []);

    const filtered = requests.filter((r) =>
        filterStatus === "ALL" ? true : r.status === filterStatus
    );

    if (loading) return <p className="text-center mt-10">⏳ กำลังโหลด...</p>;
    if (error) return <p className="text-red-600 text-center mt-10">{error}</p>;

    return (
        <div className="max-w-5xl mx-auto mt-8 p-6 bg-white shadow-lg rounded-xl">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">คำขอขายบ้านทั้งหมด</h1>
            </div>

            <div className="mb-4">
                <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
                    กรองตามสถานะ:
                </label>
                <select
                    id="status-filter"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md"
                >
                    <option value="ALL">ทั้งหมด</option>
                    <option value="PENDING">รอดำเนินการ</option>
                    <option value="APPROVED">อนุมัติแล้ว</option>
                    <option value="REJECTED">ไม่อนุมัติ</option>
                </select>
            </div>

            {filtered.length === 0 ? (
                <p className="text-gray-500 text-center">ไม่พบคำขอ</p>
            ) : (
                <div className="space-y-4">
                    {filtered.map((req) => (
                        <div
                            key={req.requestId}
                            className="border rounded-lg p-4 flex justify-between items-center"
                        >
                            <div>
                                <h2 className="font-semibold text-lg">
                                    {req.house.houseName || "ไม่ระบุชื่อบ้าน"}
                                </h2>
                                <p>ราคา: {req.house.price?.toLocaleString()} บาท</p>
                                <p>ผู้ขอ: {req.user?.email}</p>
                                <p>
                                    สถานะ:{" "}
                                    <span
                                        className={
                                            req.status === "PENDING"
                                                ? "text-yellow-600"
                                                : req.status === "APPROVED"
                                                    ? "text-green-600"
                                                    : "text-red-600"
                                        }
                                    >
                                        {req.status}
                                    </span>
                                </p>
                            </div>

                            {req.status === "PENDING" ? (
                                <Link
                                    href={`/admin/management/house-request-management/${req.requestId}`}
                                    className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227]"
                                >
                                    จัดการคำขอ
                                </Link>
                            ) : (
                                <span>
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
