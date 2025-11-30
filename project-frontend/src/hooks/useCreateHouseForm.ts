// hooks/useCreateHouseForm.ts
"use client";

import { useState, useReducer, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { createHouseByInvestor } from "@/services/api/investor/house/api";
import type { HouseCreateByInvestorDto, Address } from "@/models/dto/house";

// 1. กำหนด State เริ่มต้นสำหรับ Reducer
const initialState: HouseCreateByInvestorDto = {
  houseName: "",
  houseType: "NORMAL",
  price: "",
  houseDescription: "",
  imageId: [],
  purposedProjectName: "",
  caption: "",
  address: {
    postalCode: "",
    houseAddress: "",
    area: "",
    substrict: "",
    province: "",
    lat: undefined,
    lon: undefined,
  },
  bedrooms: undefined,
  bathrooms: undefined,
  squareFootage: undefined,
  yearBuilt: undefined,
  garageSpaces: undefined,
  lawInformation: "",
  structure: "",
};

// 2. กำหนด Action Types สำหรับ Reducer
type FormAction =
  | {
      type: "UPDATE_FIELD";
      payload: { name: string; value: string | number | undefined; type?: string };
    }
  | { type: "UPDATE_IMAGE_IDS"; payload: number[] };

// 3. สร้าง Reducer Function
function formReducer(
  state: HouseCreateByInvestorDto,
  action: FormAction
): HouseCreateByInvestorDto {
  switch (action.type) {
    case "UPDATE_FIELD": {
      const { name, value, type } = action.payload;

      // Logic เดิมสำหรับจัดการ Address ที่ซ้อนอยู่
      if (name.startsWith("address.")) {
        const addressField = name.split(".")[1];
        return {
          ...state,
          address: {
            ...state.address,
            [addressField]:
              type === "number" ? (value ? parseFloat(value as string) : undefined) : value,
          } as Address,
        };
      }
      
      // Logic เดิมสำหรับ Field ทั่วไป
      return {
        ...state,
        [name]:
          type === "number" ? (value ? parseInt(value as string) : undefined) : value,
      };
    }
    case "UPDATE_IMAGE_IDS":
      return {
        ...state,
        imageId: action.payload,
      };
    default:
      return state;
  }
}

// 4. สร้าง Custom Hook
export function useCreateHouseForm() {
  const router = useRouter();
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 5. สร้าง Handlers ที่จะ "dispatch" actions
  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    dispatch({
      type: "UPDATE_FIELD",
      payload: { name, value, type },
    });
  };

  const handleImageIdChange = (imageIds: number[]) => {
    dispatch({
      type: "UPDATE_IMAGE_IDS",
      payload: imageIds,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await createHouseByInvestor(state); // 'state' คือ formData ทั้งหมดจาก useReducer
      router.push(`/investor/houses-management/`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create house");
    } finally {
      setLoading(false);
    }
  };

  // 6. Return ค่าและฟังก์ชันที่จำเป็นสำหรับ Component
  return {
    formData: state,
    loading,
    error,
    handleInputChange,
    handleImageIdChange,
    handleSubmit,
  };
}