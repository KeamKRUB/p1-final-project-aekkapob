"use client";
import React, { useState } from "react";
import TextBox from "../textbox";
import Checkbox from "../checkbox";
import type { PasswordValidationRule } from "@/utils/validator"; 
import Link from "next/link";

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

interface RegisterFormProps {
  title?: string;
  onSubmit: () => void;
  onChange: (data: RegisterData) => void;
  errors: Partial<Record<keyof RegisterData | 'general', string>>;
  formData: RegisterData;
  isLoading?: boolean;
  passwordRules: PasswordValidationRule[];
}

const EyeIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const EyeOffIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.477 10.477A3 3 0 0113.523 13.523" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c1.31 0 2.56.247 3.707.69" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.542 12c-.429 1.37-1.183 2.6-2.172 3.62" />
  </svg>
);
// ---

const RegisterForm: React.FC<RegisterFormProps> = ({
  title,
  onSubmit,
  onChange,
  errors,
  formData,
  isLoading = false, 
  passwordRules,     
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    onChange({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const getPasswordContext = () => ({
    email: formData.email,
    firstName: formData.firstName,
    lastName: formData.lastName,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="max-w-lg mx-auto my-6 p-6 sm:p-8 bg-white rounded-2xl shadow-lg space-y-4"
    >
      {title && <h2 className="text-2xl font-semibold text-center text-gray-800">{title}</h2>}

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <TextBox
            hintText="ชื่อ"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <p className="text-sm text-red-600 mt-1">{errors.firstName}</p>}
        </div>
        <div className="flex-1">
          <TextBox
            hintText="นามสกุล"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <p className="text-sm text-red-600 mt-1">{errors.lastName}</p>}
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
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
        </div>
        <div className="flex-1">
          <TextBox
            hintText="เบอร์โทร"
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
          />
          {errors.phoneNumber && <p className="text-sm text-red-600 mt-1">{errors.phoneNumber}</p>}
        </div>
      </div>

      <div className="relative">
        <TextBox
          hintText="รหัสผ่าน"
          type={showPassword ? "text" : "password"}
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <button
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded text-gray-500 hover:text-gray-700 focus:outline-none"
          aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>

      {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}

      {formData.password.length > 0 && (
        <div className="mt-2 p-3 bg-gray-50 rounded-lg space-y-1">
          <ul className="list-inside space-y-0.5">
            {passwordRules.map((rule) => {
              const isValid = rule.validate(formData.password, getPasswordContext());
              return (
                <li
                  key={rule.key}
                  className={`flex items-center text-sm ${
                    isValid ? "text-green-600" : "text-gray-500"
                  } transition-colors`}
                >
                  <span className="mr-2">{isValid ? "✓" : "○"}</span>
                  {rule.message}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="relative">
        <TextBox
          hintText="ยืนยันรหัสผ่าน"
          type={showConfirmPassword ? "text" : "password"}
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}

        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword((s) => !s)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded text-gray-500 hover:text-gray-700 focus:outline-none"
          aria-label={showConfirmPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
        >
          {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
      {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword}</p>}

      <div className="pt-2">
        <Checkbox
          label="ฉันยอมรับเงื่อนไขและข้อตกลงการใช้งาน"
          checked={formData.agreeTerms}
          onChange={(e, checked) => onChange({ ...formData, agreeTerms: checked })}
        />
        {errors.agreeTerms && <p className="text-sm text-red-600 mt-1">{errors.agreeTerms}</p>}
      </div>

   
      {errors.general && (
        <div className="p-3 text-center bg-red-100 text-red-800 rounded-lg text-sm">
          {errors.general}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 text-white bg-[#8c0016] rounded-md hover:bg-[#a11227] disabled:opacity-50"
      >
        {isLoading ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก"}
      </button>
      <p className="mt-6 text-sm text-center text-gray-600">
          มีบัญชีอยู่แล้ว?{" "}
          <Link href="/login" className="font-medium text-[#8c0016] hover:underline">
            เข้าสู่ระบบ
          </Link>
      </p>
    </form>
    
  );
};

export default RegisterForm;