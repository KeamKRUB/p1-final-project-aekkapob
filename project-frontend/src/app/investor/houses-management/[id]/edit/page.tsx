"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import FetchState from "@/components/ui/fetch-state";
import HouseForm from "@/components/house/house-form";
import { getHouseRequestDetail } from "@/services/api/investor/house/api";
import type { HouseRequestDto } from "@/models/dto/house";

export default function EditProjectHousePage() {
    const params = useParams(); 
    // const projectName =
    //     typeof params.projectName === "string"
    //         ? decodeURIComponent(params.projectName)
    //         : "";
    const requestId = params.id;

    const [houseRequest, setHouse] = useState<HouseRequestDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const backUrl = `/investor/houses-management`;

    useEffect(() => {
        if (!requestId) {
            setError("Invalid request ID");
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                const data = await getHouseRequestDetail(requestId.toString());
                setHouse(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [requestId]);

    if (loading) return <FetchState loading={true} error={null}>{null}</FetchState>;
    if (error)
        return (
            <FetchState error={error} loading={false}>
                <div className="text-red-800">{error}</div>
            </FetchState>
        );

    if (!houseRequest)
        return (
            <div className="text-center py-8">
                <div className="text-gray-500">ไม่พบข้อมูลบ้าน</div>
                <Link
                    href={backUrl}
                    className="text-blue-600 hover:text-blue-800 mt-2 inline-block"
                >
                    ← กลับไปหน้าจัดการบ้าน
                </Link>
            </div>
        );

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                        <Link href="/admin/management/project-management" className="hover:text-gray-800">
                            จัดการโครงการ
                        </Link>
                        <span>›</span>
                        {/* <Link href={backUrl} className="hover:text-gray-800">
                            {projectName}
                        </Link> */}
                        <span>›</span>
                        <span>แก้ไขบ้าน</span>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        แก้ไขบ้าน: {houseRequest.house.houseName || `บ้าน #${houseRequest.house.houseId}`}
                    </h1>
                    {/* <p className="text-gray-600">
                        แก้ไขข้อมูลบ้านในโครงการ "{projectName}"
                    </p> */}
                </div>
                <Link href={backUrl} className="text-gray-600 hover:text-gray-800">
                    ← กลับไปหน้าจัดการบ้าน
                </Link>
            </div>

            <HouseForm
                mode="investor-edit"
                projectName={houseRequest.house.projectName||houseRequest.house.proposedProjectName}
                backUrl={backUrl}
                houseId={houseRequest.house.houseId}
                requestId={requestId?.toString()}
                initialData={{
                    // project:houseRequest.house.houseName,
                    houseName: houseRequest.house.houseName,
                    caption: houseRequest.house.caption,
                    houseDescription: houseRequest.house.description,
                    address: houseRequest.house.address,
                    price: Number(houseRequest.house.price),
                    bedrooms: Number(houseRequest.house.bedrooms),
                    bathrooms: houseRequest.house.bathrooms,
                    squareFootage: houseRequest.house.squareFootage,
                    yearBuilt: houseRequest.house.yearBuilt,
                    garageSpaces: houseRequest.house.garageSpaces,
                    houseType: houseRequest.house.houseType,
                    lawInformation: houseRequest.house.lawInformation,
                    structure: houseRequest.house.structure,
                    imageId: houseRequest.house.imageId,
                }}
            />
        </div>
    );
}
