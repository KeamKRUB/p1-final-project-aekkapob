
"use client";
import React from "react";
import RegisterForm from "@/components/form/registerForm";
import { useRegister } from "@/hooks/useRegister"; 

export default function RegisterPage() {
  const {
    formData,
    setFormData,
    errors,
    isLoading,
    handleSubmit,
    passwordRules, 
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
        passwordRules={passwordRules} 
      />
      
    </div>
    
  );
}