"use client";

import { useState, useReducer, ChangeEvent, FormEvent } from "react";
import { verifyUser } from "@/services/api/auth/api";
import type { VerifyRequstDto } from "@/models/dto/authentication";

interface VerificationFormData {
    citizenId: string;
    citizenImageIds: number[];
}

const initialState: VerificationFormData = {
    citizenId: "",
    citizenImageIds: [],
};

type FormAction =
    | { type: "UPDATE_FIELD"; payload: { name: string; value: string } }
    | { type: "UPDATE_IMAGE_IDS"; payload: number[] };

function formReducer(
    state: VerificationFormData,
    action: FormAction
): VerificationFormData {
    switch (action.type) {
        case "UPDATE_FIELD":
            return { ...state, [action.payload.name]: action.payload.value };
        case "UPDATE_IMAGE_IDS":
            return { ...state, citizenImageIds: action.payload };
        default:
            return state;
    }
}

interface UseCitizenVerificationFormReturn {
    formData: VerificationFormData;
    loading: boolean;
    error: string | null;
    handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
    handleImageIdChange: (imageIds: number[]) => void;
    handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<boolean>;
}

export const useCitizenVerificationForm =
    (): UseCitizenVerificationFormReturn => {
        const [state, dispatch] = useReducer(formReducer, initialState);
        const [loading, setLoading] = useState(false);
        const [error, setError] = useState<string | null>(null);

        const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
            const { name, value } = e.target;
            dispatch({ type: "UPDATE_FIELD", payload: { name, value } });
        };

        const handleImageIdChange = (imageIds: number[]) => {
            dispatch({ type: "UPDATE_IMAGE_IDS", payload: imageIds });
        };

        const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            setError(null);
            setLoading(true);

            if (!state.citizenId.trim()) {
                setError("กรุณากรอกรหัสบัตรประชาชน");
                setLoading(false);
                return false;
            }
            if (state.citizenId.length !== 13 || !/^\d+$/.test(state.citizenId)) {
                setError("รหัสบัตรประชาชนต้องประกอบด้วยตัวเลข 13 หลัก");
                setLoading(false);
                return false;
            }
            if (state.citizenImageIds.length === 0) {
                setError("กรุณาอัปโหลดรูปภาพบัตรประชาชน");
                setLoading(false);
                return false;
            }

            try {
                const payload: VerifyRequstDto = {
                    citizenId: state.citizenId,
                    idCardImage: state.citizenImageIds[0].toString(),
                };

                await verifyUser(payload);
                return true;
            } catch (err: unknown) {
                const errorMessage =
                    err instanceof Error ? err.message : "เกิดข้อผิดพลาดที่ไม่รู้จัก";
                setError(errorMessage);
                return false;
            } finally {
                setLoading(false);
            }
        };

        return {
            formData: state,
            loading,
            error,
            handleInputChange,
            handleImageIdChange,
            handleSubmit,
        };
    };
