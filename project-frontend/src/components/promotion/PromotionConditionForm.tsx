"use client";
import React from "react";

export type LogicalOperator = "AND" | "OR";
export type HouseLite = { id: number; name: string; price?: number };

export type SingleCondition = {
    type: "DATE_RANGE" | "MINIMUM_PRICE" | "HOUSE_IN" | "PRODUCT_CATEGORY";
    operator?: LogicalOperator;
    dateRange?: { startDate?: string; endDate?: string };
    minimumPrice?: number;
    houseIds?: number[];
    categoryId?: number;
};

export type ConditionsState = {
    operator: LogicalOperator;
    conditions: SingleCondition[];
};

type Props = {
    value: ConditionsState;
    onChange: (next: ConditionsState) => void;
    houseOptions: HouseLite[];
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

const ConditionItem: React.FC<{
    index: number;
    cond: SingleCondition;
    onChange: (next: SingleCondition) => void;
    onRemove: () => void;
    houseOptions: HouseLite[];
    showOperator: boolean;
    onOperatorChange: (op: LogicalOperator) => void;
}> = ({
          index,
          cond,
          onChange,
          onRemove,
          houseOptions,
          showOperator,
          onOperatorChange,
      }) => {
    const set = <K extends keyof SingleCondition>(k: K, v: SingleCondition[K]) =>
        onChange({ ...cond, [k]: v });

    const toggleHouse = (id: number) => {
        const list = new Set(cond.houseIds ?? []);
        if (list.has(id)) list.delete(id);
        else list.add(id);
        set("houseIds", Array.from(list));
    };

    return (
        <div className="border rounded-lg p-3 bg-gray-50 space-y-3 relative">
            {/* Operator dropdown */}
            {showOperator && (
                <div className="flex items-center gap-2 mb-2">
                    <label htmlFor={`operator-${index}`} className="text-sm text-gray-600">เชื่อมด้วย</label>
                    <select
                        id={`operator-${index}`}
                        className="border rounded-md px-2 py-1"
                        value={cond.operator ?? "AND"}
                        onChange={(e) => onOperatorChange(e.target.value as LogicalOperator)}
                    >
                        <option value="AND">AND</option>
                        <option value="OR">OR</option>
                    </select>
                </div>
            )}

            <button
                type="button"
                onClick={onRemove}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
                ✕
            </button>

            <div className="font-medium">เงื่อนไข #{index + 1}</div>

            {cond.type === "DATE_RANGE" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="flex flex-col gap-1">
                        <label htmlFor={`start-date-${index}`} className="text-sm font-medium">เริ่ม</label>
                        <input
                            id={`start-date-${index}`}
                            type="datetime-local"
                            className="w-full border rounded px-3 py-2"
                            value={cond.dateRange?.startDate ?? ""}
                            onChange={(e) =>
                                set("dateRange", {
                                    ...cond.dateRange,
                                    startDate: e.target.value,
                                })
                            }
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor={`end-date-${index}`} className="text-sm font-medium">สิ้นสุด</label>
                        <input
                            id={`end-date-${index}`}
                            type="datetime-local"
                            className="w-full border rounded px-3 py-2"
                            value={cond.dateRange?.endDate ?? ""}
                            onChange={(e) =>
                                set("dateRange", {
                                    ...cond.dateRange,
                                    endDate: e.target.value,
                                })
                            }
                        />
                    </div>
                </div>
            )}

            {cond.type === "MINIMUM_PRICE" && (
                <div className="flex flex-col gap-1">
                    <label htmlFor={`minimum-price-${index}`} className="text-sm font-medium">ราคาขั้นต่ำ (บาท)</label>
                    <input
                        id={`minimum-price-${index}`}
                        type="number"
                        className="w-full border rounded px-3 py-2"
                        value={cond.minimumPrice ?? ""}
                        onChange={(e) =>
                            set(
                                "minimumPrice",
                                e.target.value === "" ? undefined : Number(e.target.value)
                            )
                        }
                    />
                </div>
            )}

            {cond.type === "HOUSE_IN" && (
                <div className="space-y-2">
                    <div id={`house-in-label-${index}`} className="text-sm font-medium mb-1">เลือกบ้านที่ใช้ได้</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3" role="group" aria-labelledby={`house-in-label-${index}`}>
                        {houseOptions.map((h) => (
                            <label
                                key={h.id}
                                className="flex items-center gap-2 border rounded p-2"
                            >
                                <input
                                    type="checkbox"
                                    checked={cond.houseIds?.includes(h.id) ?? false}
                                    onChange={() => toggleHouse(h.id)}
                                />
                                <span>{h.name}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const getConditionTypeLabel = (type: SingleCondition["type"]): string => {
    if (type === "DATE_RANGE") return "ช่วงเวลา";
    if (type === "MINIMUM_PRICE") return "ราคาขั้นต่ำ";
    return "เลือกบ้าน";
};

const PromotionConditions: React.FC<Props> = ({
                                                  value,
                                                  onChange,
                                                  houseOptions,
                                              }) => {
    const addCondition = (type: SingleCondition["type"]) => {
        if (value.conditions.length >= 5) return;

        const newCond: SingleCondition = {
            type,
            operator: value.conditions.length === 0 ? undefined : "OR",
        };

        onChange({ ...value, conditions: [...value.conditions, newCond] });
    };
    const removeCondition = (index: number) => {
        const next = [...value.conditions];
        next.splice(index, 1);
        onChange({ ...value, conditions: next });
    };

    const updateCondition = (index: number, next: SingleCondition) => {
        const arr = [...value.conditions];
        arr[index] = next;
        onChange({ ...value, conditions: arr });
    };

    const updateOperator = (index: number, op: LogicalOperator) => {
        const arr = [...value.conditions];
        arr[index].operator = op;
        onChange({ ...value, conditions: arr });
    };

    const availableTypes = (["DATE_RANGE", "MINIMUM_PRICE", "HOUSE_IN"] as const)
        .filter((t) => !value.conditions.some((c) => c.type === t));

    return (
        <Card title="เงื่อนไข (Conditions)">
            {value.conditions.map((c, i) => (
                <ConditionItem
                    key={`${c.type}-${i}`}
                    index={i}
                    cond={c}
                    houseOptions={houseOptions}
                    showOperator={i > 0}
                    onOperatorChange={(op) => updateOperator(i, op)}
                    onRemove={() => removeCondition(i)}
                    onChange={(next) => updateCondition(i, next)}
                />
            ))}

            {availableTypes.length > 0 && (
                <div className="mt-3">
                    <span className="text-sm font-medium mr-2">เพิ่มเงื่อนไข:</span>
                    {availableTypes.map((t) => (
                        <button
                            key={t}
                            type="button"
                            className="border rounded px-3 py-1 mr-2 hover:bg-gray-100"
                            onClick={() => addCondition(t)}
                        >
                            {getConditionTypeLabel(t)}
                        </button>
                    ))}
                </div>
            )}
        </Card>
    );
};

export default PromotionConditions;
