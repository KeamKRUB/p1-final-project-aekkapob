"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import FetchState from "@/components/ui/fetch-state";

import HouseForm from "@/components/house/house-form";
import {
    getHouseRequestDetail,
} from "@/services/api/admin/house-request/api";
import { getHouseDetails } from "@/services/api/admin/houses/api";
import type {
    HouseDetail,
    RentalDto,
    RenovateDto, HouseRequestDto,
} from "@/models/dto/house";

export default function AdminApproveRejectPage() {
    const params = useParams();
    const requestId = params.id as string;

    const [request, setRequest] = useState<HouseRequestDto | null>(null);
    const [house, setHouse] = useState<HouseDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const request = await getHouseRequestDetail(requestId);
                setRequest(request)
                const houseId = request.house.houseId;

                const houseData = await getHouseDetails(houseId);
                setHouse(houseData);
            } catch (err) {
                setError(err instanceof Error ? err.message : "โหลดข้อมูลไม่สำเร็จ");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [requestId]);

    if (loading)
        return (
            <FetchState loading={true} error={null}>
                {null}
            </FetchState>
        );

    if (error)
        return (
            <FetchState error={error} loading={false}>
                <div className="text-red-800">{error}</div>
            </FetchState>
        );

    if (!house)
        return (
            <div className="text-center py-8">
                <div className="text-gray-500">ไม่พบข้อมูลคำขอขายบ้าน</div>
                <Link
                    href="/admin/management/house-request-management"
                    className="text-blue-600 hover:text-blue-800 mt-2 inline-block"
                >
                    ← กลับไปหน้าคำขอ
                </Link>
            </div>
        );

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                        <Link href="/admin/management/house-request-management" className="hover:text-gray-800">
                            จัดการคำขอขายบ้าน
                        </Link>
                        <span>›</span>
                        <span>ตรวจสอบคำขอ</span>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        ตรวจสอบคำขอขายบ้าน: {house.houseName || `บ้าน #${house.houseId}`}
                    </h1>
                    <p className="text-gray-600">ตรวจสอบข้อมูลบ้านก่อนอนุมัติหรือปฏิเสธ</p>
                </div>
                <Link
                    href="/admin/management/house-request-management"
                    className="text-gray-600 hover:text-gray-800"
                >
                    ← กลับไปหน้าคำขอ
                </Link>
            </div>

            <HouseForm
                mode="approve"
                projectName={house.proposedProjectName || "abc"}
                backUrl="/admin/management/house-request-management"
                requestId={requestId}
                houseId={house.houseId}
                initialData={{
                    houseName: house.houseName,
                    caption: house.caption,
                    houseDescription: house.description,
                    address: house.address,
                    price: Number(house.price),
                    bedrooms: house.bedrooms,
                    bathrooms: house.bathrooms,
                    squareFootage: house.squareFootage,
                    yearBuilt: house.yearBuilt,
                    garageSpaces: house.garageSpaces,
                    houseType: house.houseType,
                    lawInformation: house.lawInformation,
                    structure: house.structure,
                    imageId: house.imageId,
                }}
                initialRental={house.rental as RentalDto}
                initialRenovate={house.renovate as RenovateDto}
            />
        </div>
    );
}
