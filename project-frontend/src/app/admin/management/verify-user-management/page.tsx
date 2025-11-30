"use client";

import React from "react";
import Link from "next/link";
import {
    useAllVerificationRequests,
    useApproveVerification,
    useRejectVerification,
} from "@/hooks/useUserVerification";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const color =
        status === "PENDING"
            ? "bg-yellow-100 text-yellow-800"
            : status === "VERIFIED"
                ? "bg-green-100 text-green-800"
                : status === "REJECTED"
                    ? "bg-red-100 text-red-800"
                    : "bg-gray-100 text-gray-800";
    return (
        <span
            className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${color}`}
        >
      {status}
    </span>
    );
};

const formatDate = (date: Date | string) => {
    if (!date) return "-";
    const d = new Date(date);
    return new Intl.DateTimeFormat("th-TH", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(d);
};

export default function AdminVerificationPage() {
    const { requests: verifications, loading, error, refetch } =
        useAllVerificationRequests();
    const { mutate: approveVerification, isLoading: isApproving } =
        useApproveVerification();
    const { mutate: rejectVerification, isLoading: isRejecting } =
        useRejectVerification();

    const handleApprove = (id: string) => {
        Swal.fire({
            title: "อนุมัติคำขอนี้?",
            text: "คุณต้องการอนุมัติคำขอนี้ใช่หรือไม่?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "อนุมัติ",
            cancelButtonText: "ยกเลิก",
            confirmButtonColor: "#16a34a",
        }).then((result) => {
            if (result.isConfirmed) {
                approveVerification(id, {
                    onSuccess: () => {
                        Swal.fire("สำเร็จ", "อนุมัติคำขอเรียบร้อยแล้ว", "success").then(() => {
                            refetch();
                        });
                    },
                    onError: (err: any) => {
                        Swal.fire("ผิดพลาด", err.message || "ไม่สามารถอนุมัติได้", "error");
                    },
                });
            }
        });
    };

    const handleReject = (id: string) => {
        Swal.fire({
            title: "ปฏิเสธคำขอนี้?",
            input: "text",
            inputLabel: "เหตุผล (ไม่บังคับ)",
            showCancelButton: true,
            confirmButtonText: "ปฏิเสธ",
            cancelButtonText: "ยกเลิก",
            confirmButtonColor: "#dc2626",
        }).then(({ isConfirmed, value: reason }) => {
            if (isConfirmed) {
                rejectVerification(
                    { verificationId: id, reason },
                    {
                        onSuccess: () => {
                            Swal.fire("สำเร็จ", "ปฏิเสธคำขอเรียบร้อยแล้ว", "success").then(() => {
                                refetch();
                            });
                        },
                        onError: (err: any) => {
                            Swal.fire("ผิดพลาด", err.message || "ไม่สามารถปฏิเสธได้", "error");
                        },
                    }
                );
            }
        });
    };

    if (loading)
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p>กำลังโหลด...</p>
            </div>
        );

    if (error)
        return (
            <div className="flex justify-center items-center min-h-screen text-red-600">
                เกิดข้อผิดพลาด: {error}
            </div>
        );

    return (
        <div className="bg-gray-50 min-h-screen px-8 py-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                จัดการคำขอยืนยันตัวตนผู้ใช้
            </h1>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            ผู้ใช้
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            ติดต่อ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            วันที่ส่งคำขอ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            สถานะ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            การดำเนินการ
                        </th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                    {verifications.map((v: any) => (
                        <tr key={v.requestId} className="hover:bg-gray-50">
                            <td className="px-6 py-3">{v.user.firstName} {v.user.lastName}</td>
                            <td className="px-6 py-3 text-sm text-gray-600">
                                <div>{v.user.email}</div>
                                <div>{v.user.phoneNumber}</div>
                            </td>
                            <td className="px-6 py-3 text-sm text-gray-600">{formatDate(v.requestDate)}</td>
                            <td className="px-6 py-3">
                                <StatusBadge status={v.requestStatus} />
                            </td>
                            <td className="px-6 py-3">
                                <div className="flex items-center space-x-3">
                                    <Link
                                        href={`/admin/management/verify-user-management/${v.requestId}`}
                                        className="px-3 py-1 text-sm text-blue-700 bg-blue-100 rounded-full hover:bg-blue-200"
                                    >
                                        รายละเอียด
                                    </Link>
                                    {v.requestStatus === "PENDING" && (
                                        <>
                                            <button
                                                onClick={() => handleApprove(v.requestId)}
                                                disabled={isApproving || isRejecting}
                                                className="px-3 py-1 text-sm text-green-700 bg-green-100 rounded-full hover:bg-green-200"
                                            >
                                                อนุมัติ
                                            </button>
                                            <button
                                                onClick={() => handleReject(v.requestId)}
                                                disabled={isApproving || isRejecting}
                                                className="px-3 py-1 text-sm text-red-700 bg-red-100 rounded-full hover:bg-red-200"
                                            >
                                                ปฏิเสธ
                                            </button>
                                        </>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
