"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "@/components/image";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import {
    useVerificationById,
    useApproveVerification,
    useRejectVerification,
} from "@/hooks/useUserVerification";

const LoadingSpinner: React.FC = () => (
    <svg
        className="animate-spin h-8 w-8 text-blue-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
    >
        <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
        ></circle>
        <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
    </svg>
);

const ErrorIcon: React.FC = () => (
    <svg
        className="h-12 w-12 text-red-500"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.01"
        />
    </svg>
);

const StatusBadge: React.FC<{ status?: string | null }> = ({ status }) => {
    const statusColor = {
        PENDING: "bg-yellow-100 text-yellow-800",
        VERIFIED: "bg-green-100 text-green-800",
        REJECTED: "bg-red-100 text-red-800",
        UNKNOWN: "bg-gray-100 text-gray-800",
    };

    const upperStatus = (status?.toUpperCase() ?? "UNKNOWN") as keyof typeof statusColor;
    const color = statusColor[upperStatus] || statusColor.UNKNOWN;

    return (
        <span
            className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${color}`}
        >
      {status || "Unknown"}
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
        hour: "2-digit",
        minute: "2-digit",
    }).format(d);
};

export default function VerificationDetailPage() {
    const params = useParams();
    const router = useRouter();
    const requestId = params.requestId as string;
    const listPagePath = "/admin/management/verify-user-management";

    const { verification, loading, error } = useVerificationById(requestId);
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
            cancelButtonColor: "#6b7280",
        }).then((result) => {
            if (result.isConfirmed) {
                approveVerification(id, {
                    onSuccess: () => {
                        Swal.fire("ดำเนินการเสร็จสิ้น", "อนุมัติคำขอเรียบร้อยแล้ว", "success").then(() => {
                            router.push(listPagePath);
                        });
                    },
                    onError: (err: any) => {
                        Swal.fire("เกิดข้อผิดพลาด!", err.message || "ไม่สามารถอนุมัติได้", "error");
                    },
                });
            }
        });
    };

    const handleReject = (id: string) => {
        Swal.fire({
            title: "ปฏิเสธคำขอนี้?",
            input: "text",
            inputLabel: "ระบุเหตุผล (ถ้ามี)",
            inputPlaceholder: "เช่น เอกสารไม่ครบถ้วน",
            showCancelButton: true,
            confirmButtonText: "ปฏิเสธ",
            cancelButtonText: "ยกเลิก",
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
        }).then(({ isConfirmed, value: reason }) => {
            if (isConfirmed) {
                rejectVerification(
                    { verificationId: id, reason },
                    {
                        onSuccess: () => {
                            Swal.fire("ดำเนินการเสร็จสิ้น", "ปฏิเสธคำขอเรียบร้อยแล้ว", "success").then(() => {
                                router.push(listPagePath);
                            });
                        },
                        onError: (err: any) => {
                            Swal.fire("เกิดข้อผิดพลาด!", err.message || "ไม่สามารถปฏิเสธได้", "error");
                        },
                    }
                );
            }
        });
    };

    if (loading)
        return (
            <div className="flex flex-col justify-center items-center min-h-[70vh] text-gray-700">
                <LoadingSpinner />
                <p className="mt-3 text-lg font-medium">กำลังโหลดข้อมูล...</p>
            </div>
        );

    if (error)
        return (
            <div className="flex flex-col justify-center items-center min-h-[70vh] text-red-600">
                <ErrorIcon />
                <p className="mt-3 text-xl font-semibold">ไม่สามารถโหลดข้อมูลได้</p>
                <p className="text-sm text-gray-600 mt-1">{error}</p>
                <Link href={listPagePath} className="mt-4 text-blue-600 hover:underline">
                    &larr; กลับหน้ารายการ
                </Link>
            </div>
        );

    if (!verification)
        return (
            <div className="flex flex-col justify-center items-center min-h-[70vh] text-gray-500">
                <ErrorIcon />
                <p className="mt-3 text-xl font-semibold">ไม่พบข้อมูลคำขอนี้</p>
                <Link href={listPagePath} className="mt-4 text-blue-600 hover:underline">
                    &larr; กลับหน้ารายการ
                </Link>
            </div>
        );

    return (
        <div className="bg-gray-50 min-h-screen py-8 sm:py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-4">
                    <Link
                        href={listPagePath}
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 inline-flex items-center"
                    >
                        <svg
                            className="w-4 h-4 mr-1.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        กลับหน้ารายการ
                    </Link>
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                        รายละเอียดคำขอยืนยันตัวตน
                    </h1>
                    <StatusBadge status={verification.requestStatus} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 space-y-4">
                        <div className="bg-white shadow-lg rounded-xl p-5">
                            <h2 className="text-lg font-semibold text-gray-900 mb-3">
                                ข้อมูลผู้ใช้
                            </h2>
                            <dl className="space-y-2">
                                <div className="text-sm">
                                    <dt className="text-xs font-medium text-gray-500">ชื่อ-นามสกุล</dt>
                                    <dd className="text-gray-900">
                                        {verification.user.firstName} {verification.user.lastName}
                                    </dd>
                                </div>
                                <div className="text-sm">
                                    <dt className="text-xs font-medium text-gray-500">อีเมล</dt>
                                    <dd className="text-gray-900 break-words">{verification.user.email}</dd>
                                </div>
                                <div className="text-sm">
                                    <dt className="text-xs font-medium text-gray-500">เบอร์โทร</dt>
                                    <dd className="text-gray-900">{verification.user.phoneNumber}</dd>
                                </div>
                                <div className="text-sm">
                                    <dt className="text-xs font-medium text-gray-500">วันที่ส่งคำขอ</dt>
                                    <dd className="text-gray-900">{formatDate(verification.requestDate)}</dd>
                                </div>
                            </dl>
                        </div>

                        {verification.requestStatus === "PENDING" && (
                            <div className="bg-white shadow-lg rounded-xl p-5">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">การดำเนินการ</h2>
                                <div className="flex flex-col space-y-3">
                                    <button
                                        onClick={() => handleApprove(verification.requestId)}
                                        className="w-full px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50"
                                        disabled={isApproving || isRejecting}
                                    >
                                        {isApproving ? "กำลังอนุมัติ..." : "อนุมัติคำขอ"}
                                    </button>
                                    <button
                                        onClick={() => handleReject(verification.requestId)}
                                        className="w-full px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                        disabled={isApproving || isRejecting}
                                    >
                                        {isRejecting ? "กำลังปฏิเสธ..." : "ปฏิเสธคำขอ"}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <div className="bg-white shadow-lg rounded-xl p-5">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">เอกสารยืนยันตัวตน</h2>
                            <div className="text-md mb-2">
                                <dt className="text-md font-medium text-gray-500">รหัสบัตรประชาชน</dt>
                                <dd className="text-gray-900">{verification.citizenId}</dd>
                            </div>
                            {verification.idCardImage ? (
                                <div className="border border-gray-200 rounded-lg p-2">
                                    <Image
                                        id={Number(verification.idCardImage)}
                                        alt="Verification Document"
                                        className="w-full h-auto object-contain rounded-md"
                                    />
                                </div>
                            ) : (
                                <p className="text-gray-500">ไม่มีเอกสารแนบมา</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
