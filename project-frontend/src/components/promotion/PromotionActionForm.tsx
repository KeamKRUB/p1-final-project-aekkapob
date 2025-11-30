"use client";
import React from "react";

export type ActionType = "FIXED" | "PERCENTAGE" | "GIFT";

export type GiftItem = {
    giftName: string;
    giftAmount: number;
};

export type ActionState = {
    actionType: ActionType;
    fixedAmount?: number;
    percentage?: number;
    maxDiscount?: number;
    gifts?: GiftItem[];
};

type Props = {
    value: ActionState;
    onChange: (next: ActionState) => void;
};

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({
                                                                          title,
                                                                          children,
                                                                      }) => (
    <div className="rounded-xl border p-4 mb-6">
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

const PromotionAction: React.FC<Props> = ({ value, onChange }) => {
    const set = <K extends keyof ActionState>(k: K, v: ActionState[K]) =>
        onChange({ ...value, [k]: v });

    const updateGift = (index: number, key: keyof GiftItem, val: any) => {
        const list = [...(value.gifts ?? [])];
        list[index] = { ...list[index], [key]: val };
        set("gifts", list);
    };

    const addGift = () => {
        const list = [...(value.gifts ?? [])];
        list.push({ giftName: "", giftAmount: 1 });
        set("gifts", list);
    };

    const removeGift = (index: number) => {
        const list = [...(value.gifts ?? [])];
        list.splice(index, 1);
        set("gifts", list);
    };

    return (
        <Card title="ผลลัพธ์ (Action)">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Action Type */}
                <Field label="ประเภทของ Action">
                    <select
                        className="w-full rounded-md border px-3 py-2"
                        value={value.actionType}
                        onChange={(e) =>
                            set("actionType", e.target.value as ActionType)
                        }
                    >
                        <option value="FIXED">ลดจำนวนเงินคงที่</option>
                        <option value="PERCENTAGE">ลดเป็นเปอร์เซ็นต์</option>
                        <option value="GIFT">ของขวัญ</option>
                    </select>
                </Field>

                {/* FIXED */}
                {value.actionType === "FIXED" && (
                    <Field label="จำนวนเงินที่ลด (บาท)">
                        <input
                            type="number"
                            step="0.01"
                            className="w-full rounded-md border px-3 py-2"
                            value={value.fixedAmount ?? ""}
                            onChange={(e) =>
                                set(
                                    "fixedAmount",
                                    e.target.value === "" ? undefined : Number(e.target.value)
                                )
                            }
                        />
                    </Field>
                )}

                {/* PERCENTAGE */}
                {value.actionType === "PERCENTAGE" && (
                    <>
                        <Field label="% ส่วนลด">
                            <input
                                type="number"
                                step="0.01"
                                className="w-full rounded-md border px-3 py-2"
                                value={value.percentage ?? ""}
                                onChange={(e) =>
                                    set(
                                        "percentage",
                                        e.target.value === "" ? undefined : Number(e.target.value)
                                    )
                                }
                            />
                        </Field>
                        <Field label="ส่วนลดสูงสุด (บาท) (ไม่บังคับ)">
                            <input
                                type="number"
                                step="0.01"
                                className="w-full rounded-md border px-3 py-2"
                                value={value.maxDiscount ?? ""}
                                onChange={(e) =>
                                    set(
                                        "maxDiscount",
                                        e.target.value === "" ? undefined : Number(e.target.value)
                                    )
                                }
                            />
                        </Field>
                    </>
                )}

                {/* GIFT */}
                {value.actionType === "GIFT" && (
                    <div className="col-span-full space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="text-sm font-medium">ของขวัญ</div>
                            <button
                                type="button"
                                className="border rounded px-3 py-1 hover:bg-gray-100"
                                onClick={addGift}
                            >
                                + เพิ่มของขวัญ
                            </button>
                        </div>

                        {(value.gifts ?? []).map((g, i) => (
                            <div
                                key={i}
                                className="grid grid-cols-1 md:grid-cols-3 gap-3 border rounded p-3 bg-gray-50 relative"
                            >
                                <button
                                    type="button"
                                    onClick={() => removeGift(i)}
                                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                                >
                                    ✕
                                </button>

                                <Field label="ชื่อของขวัญ">
                                    <input
                                        className="w-full rounded-md border px-3 py-2"
                                        value={g.giftName}
                                        onChange={(e) => updateGift(i, "giftName", e.target.value)}
                                    />
                                </Field>

                                <Field label="จำนวนของขวัญ">
                                    <input
                                        type="number"
                                        min={1}
                                        step={1}
                                        className="w-full rounded-md border px-3 py-2"
                                        value={g.giftAmount}
                                        onChange={(e) =>
                                            updateGift(
                                                i,
                                                "giftAmount",
                                                e.target.value === ""
                                                    ? 1
                                                    : Number(e.target.value)
                                            )
                                        }
                                    />
                                </Field>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Card>
    );
};

export default PromotionAction;
