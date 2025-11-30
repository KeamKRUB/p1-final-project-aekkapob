"use client";
import React from "react";

export type BasicState = {
    promotionName: string;
    description: string;
    isActive: boolean;
    usageLimit: number;
    usedCount: number;
};

type Props = {
    value: BasicState;
    onChange: (next: BasicState) => void;
};

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({
                                                                          title,
                                                                          children,
                                                                      }) => (
    <div className="rounded-xl border p-4 mb-6 bg-white shadow-sm">
        <div className="mb-3 text-lg font-semibold">{title}</div>
        <div className="space-y-4">{children}</div>
    </div>
);

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({
                                                                           label,
                                                                           children,
                                                                       }) => (
    <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">{label}</label>
        {children}
    </div>
);

const PromotionBasic: React.FC<Props> = ({ value, onChange }) => {
    const set = <K extends keyof BasicState>(k: K, v: BasicState[K]) =>
        onChange({ ...value, [k]: v });

    return (
        <Card title="ข้อมูลพื้นฐาน (Basic Information)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ชื่อโปรโมชั่น */}
                <Field label="ชื่อโปรโมชัน">
                    <input
                        className="w-full rounded-md border px-3 py-2"
                        placeholder="เช่น New Year Sale"
                        value={value.promotionName}
                        onChange={(e) => set("promotionName", e.target.value)}
                    />
                </Field>

                {/* เปิดใช้งาน */}
                <div className="flex items-center gap-3 pt-6">
                    <input
                        id="isActive"
                        type="checkbox"
                        checked={value.isActive}
                        onChange={(e) => set("isActive", e.target.checked)}
                    />
                    <label htmlFor="isActive" className="text-sm font-medium">
                        เปิดใช้งานโปรโมชันนี้
                    </label>
                </div>

                {/* Usage Limit */}
                <Field label="จำนวนครั้งสูงสุด (Usage Limit)">
                    <input
                        type="number"
                        min={0}
                        className="w-full rounded-md border px-3 py-2"
                        value={value.usageLimit}
                        onChange={(e) => set("usageLimit", Number(e.target.value))}
                    />
                </Field>

                {/* Used Count */}
                <Field label="ใช้ไปแล้ว (Used Count)">
                    <input
                        type="number"
                        min={0}
                        className="w-full rounded-md border px-3 py-2"
                        value={value.usedCount}
                        onChange={(e) => set("usedCount", Number(e.target.value))}
                    />
                </Field>
            </div>

            {/* Description */}
            <Field label="รายละเอียดโปรโมชัน">
        <textarea
            rows={3}
            className="w-full rounded-md border px-3 py-2"
            placeholder="อธิบายรายละเอียดของโปรโมชัน เช่น เงื่อนไข หรือข้อยกเว้น"
            value={value.description}
            onChange={(e) => set("description", e.target.value)}
        />
            </Field>
        </Card>
    );
};

export default PromotionBasic;
