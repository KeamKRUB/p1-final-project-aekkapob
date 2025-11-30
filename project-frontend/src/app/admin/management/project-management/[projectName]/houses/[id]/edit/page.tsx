"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import FetchState from "@/components/ui/fetch-state";
import HouseForm from "@/components/house/house-form";
import { getHouseDetails } from "@/services/api/admin/houses/api";
import type { HouseDetail, RentalDto, RenovateDto } from "@/models/dto/house";

export default function EditProjectHousePage() {
    const params = useParams(); 
    const projectName =
        typeof params.projectName === "string"
            ? decodeURIComponent(params.projectName)
            : "";
    const houseId = typeof params.id === "string" ? parseInt(params.id) : null;

    const [house, setHouse] = useState<HouseDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const backUrl = `/admin/management/project-management/${encodeURIComponent(
        projectName
    )}/houses`;

    useEffect(() => {
        if (!houseId) {
            setError("Invalid house ID");
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                const data = await getHouseDetails(houseId);
                setHouse(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [houseId]);

    if (loading) return <FetchState loading={true} error={null}>{null}</FetchState>;
    if (error)
        return (
            <FetchState error={error} loading={false}>
                <div className="text-red-800">{error}</div>
            </FetchState>
        );

    if (!house)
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
                        <Link href={backUrl} className="hover:text-gray-800">
                            {projectName}
                        </Link>
                        <span>›</span>
                        <span>แก้ไขบ้าน</span>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        แก้ไขบ้าน: {house.houseName || `บ้าน #${house.houseId}`}
                    </h1>
                    <p className="text-gray-600">
                        แก้ไขข้อมูลบ้านในโครงการ "{projectName}"
                    </p>
                </div>
                <Link href={backUrl} className="text-gray-600 hover:text-gray-800">
                    ← กลับไปหน้าจัดการบ้าน
                </Link>
            </div>

            <HouseForm
                mode="edit"
                projectName={projectName}
                backUrl={backUrl}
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
