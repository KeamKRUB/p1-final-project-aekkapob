"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import {
    createHouse,
    editHouse,
    updateRentalData,
    updateRenovateData,
} from "@/services/api/admin/houses/api";
import {
    createHouseByInvestor,
    editHouseByInvestor,
} from "@/services/api/investor/house/api";
import {
    approveHouseRequest,
    rejectHouseRequest,
} from "@/services/api/admin/house-request/api";
import { fetchProjectsForAdmin } from "@/services/api/admin/projects/api";
import type {
    HouseCreateDto,
    HouseEditRequestDto,
    RentalDto,
    RenovateDto, HouseCreateByInvestorDto,
} from "@/models/dto/house";
import type { ProjectSummary } from "@/models/dto/project";
import HouseFormGeneral from "./house-form-general";
import HouseFormRental from "./house-form-rental";
import HouseFormRenovate from "./house-form-renovate";

interface HouseFormProps {
    mode:
    | "create"
    | "edit"
    | "approve"
    | "investor-create"
    | "investor-edit";
    projectName?: string;
    backUrl: string;
    requestId?: string;
    houseId?: number;
    initialData?: Partial<HouseEditRequestDto>;
    initialRental?: Partial<RentalDto>;
    initialRenovate?: Partial<RenovateDto>;
}

const steps = [
    { id: 1, label: "ข้อมูลทั่วไป" },
    { id: 2, label: "(Optional) ปล่อยเช่า" },
    { id: 3, label: "(Optional) Renovate" },
];

export default function HouseForm({
    mode,
    projectName = "",
    backUrl,
    houseId,
    requestId,
    initialData,
    initialRental,
    initialRenovate,
}: HouseFormProps) {
    const [step, setStep] = useState(1);
    const [saving, setSaving] = useState(false);
    const [adminComment, setAdminComment] = useState("");
    const [projects, setProjects] = useState<ProjectSummary[]>([]);

    const [formData, setFormData] = useState<HouseEditRequestDto>({
        houseName: initialData?.houseName || "",
        project: projectName,
        caption: initialData?.caption || "",
        houseDescription: initialData?.houseDescription || "",
        address: initialData?.address || {
            postalCode: "",
            houseAddress: "",
            area: "",
            substrict: "",
            province: "",
            lat: undefined,
            lon: undefined,
        },
        price: initialData?.price,
        bedrooms: initialData?.bedrooms,
        bathrooms: initialData?.bathrooms,
        squareFootage: initialData?.squareFootage,
        yearBuilt: initialData?.yearBuilt,
        garageSpaces: initialData?.garageSpaces,
        houseType: initialData?.houseType || "NORMAL",
        lawInformation: initialData?.lawInformation || "",
        structure: initialData?.structure || "",
        imageId: initialData?.imageId || [],
    });

    const [rentalData, setRentalData] = useState<RentalDto>({
        rentalYield: initialRental?.rentalYield,
        propertyTax: initialRental?.propertyTax,
        maintenanceCost: initialRental?.maintenanceCost,
        additionalData: initialRental?.additionalData || "",
    });

    const [renovateData, setRenovateData] = useState<RenovateDto>({
        innovateCost: initialRenovate?.innovateCost,
        lawInformation: initialRenovate?.lawInformation || "",
        structure: initialRenovate?.structure || "",
        additionalData: initialRenovate?.additionalData || "",
    });

    useEffect(() => {
        if (mode === "approve") {
            fetchProjectsForAdmin()
                .then(setProjects)
                .catch(() => console.warn("Failed to load projects"));
        }
    }, [mode]);

    const handleNext = () => setStep((s) => Math.min(s + 1, steps.length));
    const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.imageId?.length! < 4) {
            Swal.fire("ต้องอัปโหลดรูปภาพอย่างน้อย 4 รูป", "", "warning");
            return;
        }
        setSaving(true);
        try {
            let finalHouseId = houseId;
            let selectedProject = formData.project;
            if (mode === "investor-create") {
                const payload: HouseCreateByInvestorDto = {
                    ...formData,
                    purposedProjectName: formData.project,
                    price: String(formData.price || ""),
                };
                await createHouseByInvestor(payload);
                console.log("BBBB")
                await Swal.fire({
                    icon: "success",
                    title: "ส่งคำขอสร้างบ้านสำเร็จ!",
                    text: "โปรดรอการตรวจสอบจากผู้ดูแลระบบ",
                    confirmButtonColor: "#8c0016",
                });
                window.location.href = backUrl;
                return;
            }
            console.log("PPPPPP", requestId, mode)

            if (mode === "investor-edit" && requestId) {

                await editHouseByInvestor(requestId, formData);
                // await createHouseByInvestor(formData as HouseCreateDto);
                await Swal.fire({
                    icon: "success",
                    title: "ส่งคำขอแก้ไขสำเร็จ!",
                    text: "โปรดรอการตรวจสอบจากผู้ดูแลระบบ",
                    confirmButtonColor: "#8c0016",
                });
                window.location.href = backUrl;
                return;
            }

            if (mode === "approve") {
                if (projects.length === 0) {
                    await Swal.fire(
                        "ไม่พบโครงการ",
                        "กรุณาสร้างโครงการก่อนอนุมัติ",
                        "warning"
                    );
                    setSaving(false);
                    return;
                }

                const { value: picked } = await Swal.fire({
                    title: "เลือกโครงการ",
                    input: "select",
                    inputOptions: projects.reduce((acc, p) => {
                        acc[p.projectName] = p.projectName;
                        return acc;
                    }, {} as Record<string, string>),
                    inputPlaceholder: "เลือกโครงการสำหรับบ้านหลังนี้",
                    showCancelButton: true,
                    confirmButtonText: "ยืนยัน",
                    cancelButtonText: "ยกเลิก",
                    confirmButtonColor: "#8c0016",
                });

                if (!picked) {
                    setSaving(false);
                    return;
                }

                selectedProject = picked;
            }

            if (mode === "create") {
                finalHouseId = await createHouse({
                    ...formData,
                    projectName: formData.project,
                } as HouseCreateDto);
            }
            else if (mode === "edit" && houseId) {
                await editHouse(houseId, {
                    ...formData,
                    projectName: formData.project,
                } as HouseEditRequestDto);
            } else if (mode === "approve" && houseId) {
                await editHouse(houseId, { ...formData, project: selectedProject });
            }

            if (finalHouseId) {
                const hasRental =
                    rentalData.rentalYield ||
                    rentalData.propertyTax ||
                    rentalData.maintenanceCost ||
                    rentalData.additionalData;
                if (hasRental) await updateRentalData(finalHouseId, rentalData);

                const hasRenovate =
                    renovateData.innovateCost ||
                    renovateData.lawInformation ||
                    renovateData.structure ||
                    renovateData.additionalData;
                if (hasRenovate) await updateRenovateData(finalHouseId, renovateData);
            }

            if (mode === "approve" && requestId) {
                await approveHouseRequest(requestId, adminComment);
                await Swal.fire(
                    "อนุมัติสำเร็จ!",
                    `บ้านถูกเพิ่มในโครงการ "${selectedProject}"`,
                    "success"
                );
            } else {
                await Swal.fire({
                    icon: "success",
                    title:
                        mode === "create"
                            ? "สร้างบ้านสำเร็จ!"
                            : mode === "edit"
                                ? "บันทึกการแก้ไขสำเร็จ!"
                                : "ดำเนินการสำเร็จ!",
                    confirmButtonColor: "#8c0016",
                });
            }

            window.location.href = backUrl;
        } catch (err) {
            console.error(err);
            Swal.fire(
                "เกิดข้อผิดพลาด!",
                err instanceof Error ? err.message : "ไม่สามารถดำเนินการได้",
                "error"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleReject = async () => {
        if (!requestId) return;
        const confirm = await Swal.fire({
            title: "ยืนยันการปฏิเสธ?",
            text: "คุณต้องการปฏิเสธคำขอนี้หรือไม่",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#8c0016",
            cancelButtonText: "ยกเลิก",
            confirmButtonText: "ปฏิเสธ",
        });
        if (!confirm.isConfirmed) return;
        setSaving(true);
        try {
            await rejectHouseRequest(requestId, adminComment);
            Swal.fire("ปฏิเสธสำเร็จ", "", "success");
            window.location.href = backUrl;
        } finally {
            setSaving(false);
        }
    };

    const activeSteps =
        mode === "investor-create" || mode === "investor-edit"
            ? [steps[0]]
            : steps;

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step indicator */}
            <div className="relative flex items-center justify-between mb-6">
                <div className="absolute top-[20px] left-[5%] right-[5%] h-0.5 bg-gray-300 z-0"></div>
                <div
                    className="absolute top-[20px] left-[5%] h-0.5 bg-[#8c0016] z-0 transition-all duration-500"
                    style={{ width: `${((step - 1) / (activeSteps.length - 1)) * 87}%` }}
                ></div>
                {activeSteps.map((item) => (
                    <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${item.label} - ขั้นตอนที่ ${item.id}`}
                        aria-current={step === item.id ? "step" : undefined}
                        className="relative z-10 flex flex-col items-center cursor-pointer group"
                        onClick={() => setStep(item.id)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setStep(item.id);
                            }
                        }}
                    >
                        <div
                            className={`w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${step === item.id
                                    ? "bg-[#8c0016] text-white border-[#8c0016]"
                                    : "border-gray-300 bg-white text-gray-500 group-hover:border-[#8c0016]"
                                }`}
                        >
                            {item.id}
                        </div>
                        <p
                            className={`text-sm mt-2 ${step === item.id ? "text-[#8c0016] font-medium" : "text-gray-600"
                                }`}
                        >
                            {item.label}
                        </p>
                    </div>
                ))}
            </div>

            {/* Render steps */}
            {step === 1 && <HouseFormGeneral value={formData} onChange={setFormData} />}
            {mode !== "investor-create" && mode !== "investor-edit" && step === 2 && (
                <HouseFormRental value={rentalData} onChange={setRentalData} />
            )}
            {mode !== "investor-create" && mode !== "investor-edit" && step === 3 && (
                <HouseFormRenovate value={renovateData} onChange={setRenovateData} />
            )}

            {/* Admin comment */}
            {mode === "approve" && (
                <div className="bg-white p-6 rounded-lg border space-y-2">
                    <label htmlFor="adminComment" className="block text-sm font-medium text-gray-700 mb-1">
                        ความคิดเห็นจากแอดมิน
                    </label>
                    <textarea
                        id="adminComment"
                        rows={3}
                        value={adminComment}
                        onChange={(e) => setAdminComment(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        placeholder="เพิ่มหมายเหตุหรือคำแนะนำก่อนอนุมัติ/ปฏิเสธ..."
                    />
                </div>
            )}

            {/* Footer buttons */}
            <div className="flex justify-end space-x-4">
                <Link
                    href={backUrl}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                    ยกเลิก
                </Link>

                {mode === "approve" ? (
                    <>
                        <button
                            type="button"
                            onClick={handleReject}
                            disabled={saving}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50"
                        >
                            ปฏิเสธ
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="px-6 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227] disabled:opacity-50"
                        >
                            {saving ? "กำลังบันทึก..." : "อนุมัติ"}
                        </button>
                    </>
                ) : mode === "investor-create" ? (
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227] disabled:opacity-50"
                    >
                        {saving ? "กำลังส่ง..." : "ส่งคำขอสร้างบ้าน"}
                    </button>
                ) : mode === "investor-edit" ? (
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227] disabled:opacity-50"
                    >
                        {saving ? "กำลังส่ง..." : "ส่งคำขอแก้ไขบ้าน"}
                    </button>
                ) : (
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227] disabled:opacity-50"
                    >
                        {saving
                            ? "กำลังบันทึก..."
                            : mode === "create"
                                ? "สร้างบ้าน"
                                : "บันทึกการแก้ไข"}
                    </button>
                )}
            </div>
        </form>
    );
}
