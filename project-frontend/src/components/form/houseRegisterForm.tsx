"use client";
import React, { useState } from "react";
import TextBox from "../textbox";

interface RegisterFormProps {
  onSubmit: (data: RegisterData) => void;
  title?: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, title }) => {
  const [formData, setFormData] = useState<RegisterData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: ""
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegisterData | "agreeTerms", string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error เมื่อพิมพ์ใหม่
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<Record<keyof RegisterData | "agreeTerms", string>> = {};

    if (!formData.firstName) newErrors.firstName = "กรุณากรอกชื่อ";
    if (!formData.lastName) newErrors.lastName = "กรุณากรอกนามสกุล";
    if (!formData.email) newErrors.email = "กรุณากรอกอีเมล";
    if (!formData.phoneNumber) newErrors.phoneNumber = "กรุณากรอกเบอร์โทร";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return; // ถ้ามี error จะไม่ submit

    try {
      const response = await fetch("http://localhost:8888/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrors({ email: errorData.message });
        return;
      }

      const data = await response.json();
      console.log("สมัครสมาชิกสำเร็จ:", data);
      onSubmit(formData);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto my-6 p-6 bg-white rounded-2xl shadow space-y-4"
    >
      {title && <h2 className="text-2xl font-semibold text-center">{title}</h2>}

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <TextBox
            hintText="ชื่อ"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <p className="text-sm text-red-600">{errors.firstName}</p>}
        </div>
        <div className="flex-1">
          <TextBox
            hintText="นามสกุล"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <p className="text-sm text-red-600">{errors.lastName}</p>}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <TextBox
            hintText="อีเมล"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
        </div>
        <div className="flex-1">
          <TextBox
            hintText="เบอร์โทร"
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
          />
          {errors.phoneNumber && <p className="text-sm text-red-600">{errors.phoneNumber}</p>}
        </div>
      </div>

    </form>
  );
};

export default RegisterForm;
