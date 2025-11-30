import React from "react";
import type { RenovateDto } from "@/models/dto/house";

interface Props {
    value: RenovateDto;
    onChange: (val: RenovateDto) => void;
}

export default function HouseFormRenovate({ value, onChange }: Props) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">
                (Optional) ข้อมูลการ Renovate
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="innovateCost" className="block text-sm font-medium text-gray-700 mb-1">
                        ค่าใช้จ่ายในการปรับปรุง (บาท)
                    </label>
                    <input
                        id="innovateCost"
                        type="number"
                        inputMode="decimal"
                        value={value.innovateCost ?? ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                innovateCost: e.target.value
                                    ? parseFloat(e.target.value)
                                    : undefined,
                            })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <label htmlFor="lawInformationRenovate" className="block text-sm font-medium text-gray-700 mb-1">
                        ข้อมูลทางกฎหมาย
                    </label>
                    <textarea
                        id="lawInformationRenovate"
                        value={value.lawInformation || ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                lawInformation: e.target.value,
                            })
                        }
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>

                <div>
                    <label htmlFor="structureRenovate" className="block text-sm font-medium text-gray-700 mb-1">
                        โครงสร้างบ้าน / รายละเอียดวัสดุ
                    </label>
                    <textarea
                        id="structureRenovate"
                        value={value.structure || ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                structure: e.target.value,
                            })
                        }
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>

                <div>
                    <label htmlFor="additionalDataRenovate" className="block text-sm font-medium text-gray-700 mb-1">
                        ข้อมูลเพิ่มเติม
                    </label>
                    <textarea
                        id="additionalDataRenovate"
                        value={value.additionalData || ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                additionalData: e.target.value,
                            })
                        }
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>
            </div>
        </div>
    );
}
