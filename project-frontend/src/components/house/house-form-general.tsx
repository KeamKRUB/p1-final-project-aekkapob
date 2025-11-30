import React from "react";
import ImageUpload from "@/components/ui/image-upload";
import type { HouseEditRequestDto, Address } from "@/models/dto/house";

interface Props {
    value: HouseEditRequestDto;
    onChange: (val: HouseEditRequestDto) => void;
    mode?: string;
}

export default function HouseFormGeneral({ value, onChange, mode }: Props) {
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value: v, type } = e.target;
        if (name.startsWith("address.")) {
            const field = name.split(".")[1];
            onChange({
                ...value,
                address: {
                    ...value.address,
                    [field]:
                        type === "number" ? (v ? parseFloat(v) : undefined) : v,
                } as Address,
            });
        } else {
            onChange({
                ...value,
                [name]: type === "number" ? (v ? parseFloat(v) : undefined) : v,
            });
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            <div>
                <h2 className="text-lg font-semibold mb-4 text-gray-900">ข้อมูลพื้นฐาน</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="houseName" className="block text-sm font-medium text-gray-700 mb-1">
                            ชื่อบ้าน *
                        </label>
                        <input
                            id="houseName"
                            type="text"
                            name="houseName"
                            value={value.houseName}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        />
                    </div>

                    <div>
                        <label htmlFor="houseType" className="block text-sm font-medium text-gray-700 mb-1">
                            ประเภทบ้าน
                        </label>
                        <select
                            id="houseType"
                            name="houseType"
                            value={value.houseType}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        >
                            <option value="NORMAL">ทั่วไป</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                            ราคา (บาท)
                        </label>
                        <input
                            id="price"
                            type="text"
                            name="price"
                            value={value.price || ""}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        />
                    </div>

                    <div>
                        <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-1">
                            ชื่อโครงการ
                        </label>
                        <input
                            id="project"
                            type="text"
                            name="project"
                            value={value.project || ""}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016] ${
                                mode === "approve" ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
                            }`}
                            readOnly={mode === "approve" || mode === "edit"}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label htmlFor="caption" className="block text-sm font-medium text-gray-700 mb-1">
                            คำบรรยาย
                        </label>
                        <input
                            id="caption"
                            type="text"
                            name="caption"
                            value={value.caption}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label htmlFor="houseDescription" className="block text-sm font-medium text-gray-700 mb-1">
                            รายละเอียดบ้าน
                        </label>
                        <textarea
                            id="houseDescription"
                            name="houseDescription"
                            value={value.houseDescription}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold mb-4 text-gray-900">รายละเอียดทรัพย์สิน</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        ["bedrooms", "จำนวนห้องนอน"],
                        ["bathrooms", "จำนวนห้องน้ำ"],
                        ["garageSpaces", "ที่จอดรถ"],
                        ["squareFootage", "พื้นที่ (ตร.ม.)"],
                        ["yearBuilt", "ปีที่สร้าง"],
                    ].map(([name, label]) => (
                        <div key={name}>
                            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                                {label}
                            </label>
                            <input
                                id={name}
                                type="number"
                                name={name}
                                value={(value as any)[name] || ""}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold mb-4 text-gray-900">ที่อยู่</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        ["address.houseAddress", "ที่อยู่บ้าน"],
                        ["address.area", "พื้นที่/เขต"],
                        ["address.substrict", "ตำบล/แขวง"],
                        ["address.province", "จังหวัด"],
                        ["address.postalCode", "รหัสไปรษณีย์"],
                    ].map(([name, label]) => (
                        <div key={name}>
                            <label htmlFor={name.replace(".", "_")} className="block text-sm font-medium text-gray-700 mb-1">
                                {label}
                            </label>
                            <input
                                id={name.replace(".", "_")}
                                type="text"
                                name={name}
                                value={
                                    name.startsWith("address.")
                                        ? (value.address as any)[name.split(".")[1]] || ""
                                        : (value as any)[name] || ""
                                }
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold mb-4 text-gray-900">ข้อมูลเพิ่มเติม</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="lawInformation" className="block text-sm font-medium text-gray-700 mb-1">
                            ข้อมูลทางกฎหมาย
                        </label>
                        <textarea
                            id="lawInformation"
                            name="lawInformation"
                            value={value.lawInformation}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        />
                    </div>

                    <div>
                        <label htmlFor="structure" className="block text-sm font-medium text-gray-700 mb-1">
                            โครงสร้าง
                        </label>
                        <textarea
                            id="structure"
                            name="structure"
                            value={value.structure}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                        />
                    </div>

                    <div>
                        <label htmlFor="imageId" className="block text-sm font-medium text-gray-700 mb-1">
                            รูปภาพบ้าน
                        </label>
                        <ImageUpload
                            value={value.imageId || []}
                            onChange={(ids) => onChange({ ...value, imageId: ids })}
                            maxImages={10}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
