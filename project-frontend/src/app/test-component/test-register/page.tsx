// pages/register.tsx (หรือ app/register/page.tsx)
"use client";
import React from "react";
import RegisterForm from "@/components/form/registerForm";
import { useRegister } from "@/hooks/useRegister"; // (ตรวจสอบ Path)

export default function RegisterPage() {
  const {
    formData,
    setFormData,
    errors,
    isLoading,
    handleSubmit,
    passwordRules, // <-- 1. ดึง passwordRules ออกมาจาก hook
  } = useRegister();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <RegisterForm
        title="สมัครสมาชิกใหม่"
        onSubmit={handleSubmit}
        onChange={setFormData}
        formData={formData}
        errors={errors}
        isLoading={isLoading}
        passwordRules={passwordRules} // <-- 2. ส่ง prop ลงไปให้ Form
      />
    </div>
  );
}