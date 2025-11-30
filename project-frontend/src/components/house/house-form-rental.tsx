import React from "react";
import type { RentalDto } from "@/models/dto/house";

interface Props {
    value: RentalDto;
    onChange: (val: RentalDto) => void;
}

export default function HouseFormRental({ value, onChange }: Props) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">
                (Optional) ข้อมูลการปล่อยเช่า
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ผลตอบแทนจากการเช่า */}
                <div>
                    <label htmlFor="rentalYield" className="block text-sm font-medium text-gray-700 mb-1">
                        ผลตอบแทนจากการเช่า (%)
                    </label>
                    <input
                        id="rentalYield"
                        type="number"
                        inputMode="decimal"
                        value={value.rentalYield ?? ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                rentalYield: e.target.value
                                    ? parseFloat(e.target.value)
                                    : undefined,
                            })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>

                {/* ค่าบำรุงรักษา */}
                <div>
                    <label htmlFor="maintenanceCost" className="block text-sm font-medium text-gray-700 mb-1">
                        ค่าบำรุงรักษา (บาท/ปี)
                    </label>
                    <input
                        id="maintenanceCost"
                        type="number"
                        inputMode="decimal"
                        value={value.maintenanceCost ?? ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                maintenanceCost: e.target.value
                                    ? parseFloat(e.target.value)
                                    : undefined,
                            })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>

                {/* ภาษีที่ดิน */}
                <div>
                    <label htmlFor="propertyTax" className="block text-sm font-medium text-gray-700 mb-1">
                        ภาษีที่ดินและสิ่งปลูกสร้าง (บาท/ปี)
                    </label>
                    <input
                        id="propertyTax"
                        type="number"
                        inputMode="decimal"
                        value={value.propertyTax ?? ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                propertyTax: e.target.value
                                    ? parseFloat(e.target.value)
                                    : undefined,
                            })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>

                {/* ข้อมูลเพิ่มเติม */}
                <div className="md:col-span-2">
                    <label htmlFor="additionalDataRental" className="block text-sm font-medium text-gray-700 mb-1">
                        ข้อมูลเพิ่มเติม
                    </label>
                    <textarea
                        id="additionalDataRental"
                        value={value.additionalData || ""}
                        onChange={(e) =>
                            onChange({ ...value, additionalData: e.target.value })
                        }
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8c0016]"
                    />
                </div>
            </div>
        </div>
    );
}
