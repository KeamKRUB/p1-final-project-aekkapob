import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { registerUser } from "@/services/api/auth/api"; 
import type { RegisterRequestDto } from "@/models/dto/authentication";
import type { RegisterData } from "@/components/form/registerForm";

import { 
  getPasswordError, 
  passwordRules, 
  type PasswordValidationContext 
} from "@/utils/validator"; 

export type RegisterErrors = Partial<Record<keyof RegisterData, string>> & {
  general?: string;
};

export const useRegister = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState<RegisterData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (data: RegisterData): RegisterErrors => {
    const newErrors: RegisterErrors = {};

    if (!data.firstName) newErrors.firstName = "กรุณากรอกชื่อ";
    if (!data.lastName) newErrors.lastName = "กรุณากรอกนามสกุล";
    if (!data.email) newErrors.email = "กรุณากรอกอีเมล";
    if (!data.phoneNumber) newErrors.phoneNumber = "กรุณากรอกเบอร์โทร";
    if (!data.confirmPassword) newErrors.confirmPassword = "กรุณายืนยันรหัสผ่าน"; // NOSONAR - validating user input, not hard-coded password
    
    // Safer email regex with length limit to prevent ReDoS attacks
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (data.email) {
      // Add length check to prevent potential DoS
      if (data.email.length > 254) {
        newErrors.email = "อีเมลยาวเกินไป";
      } else if (!emailRegex.test(data.email)) {
        newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
      }
    }

    // PASSWORD VALIDATION (ใช้ Strategy Pattern)
    // Note: validating user-submitted password, not using hard-coded credentials
    const passwordContext: PasswordValidationContext = {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName
    };
    
    // เรียกใช้ Validator 
    const passwordError = getPasswordError(data.password, passwordContext);
    if (passwordError) {
      newErrors.password = passwordError; // NOSONAR - validation error message
    }

    if (data.password && data.confirmPassword && data.password !== data.confirmPassword) {
      newErrors.confirmPassword = "รหัสผ่านไม่ตรงกัน"; // NOSONAR - comparing user inputs
    }

    if (!data.agreeTerms) {
      newErrors.agreeTerms = "กรุณายอมรับข้อตกลงก่อนสมัครสมาชิก";
    }

    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validate(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);
    setErrors({});

    const request: RegisterRequestDto = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      password: formData.password,
    };

    try {
      const registerResponse = await registerUser(request);
      console.log("สมัครสมาชิกสำเร็จ:", registerResponse);
      
      login(registerResponse.token); 
      router.push("/user/project-viewing");
    
    } catch (error: any) {
      console.error("สมัครสมาชิกไม่สำเร็จ:", error);
      const apiError = error.response?.data?.message || error.message || "เกิดข้อผิดพลาดไม่ทราบสาเหตุ";
      
      if (apiError.toLowerCase().includes("email") || apiError.toLowerCase().includes("duplicate")) {
        setErrors({ email: "อีเมลนี้ถูกใช้งานแล้ว" });
      } else {
        setErrors({ general: `สมัครสมาชิกไม่สำเร็จ: ${apiError}` });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    setFormData,
    errors,
    isLoading,
    handleSubmit,
    passwordRules, 
  };
};