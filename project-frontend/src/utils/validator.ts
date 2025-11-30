// services/validation/passwordValidator.ts
import type { RegisterData } from "@/components/form/registerForm";

export type PasswordValidationContext = Pick<RegisterData, 'email' | 'firstName' | 'lastName'>;

export type PasswordValidationRule = {
  key: string; // ใช้สำหรับ React key ใน UI
  message: string; // ข้อความที่จะแสดงใน UI Checklist
  // ฟังก์ชันที่ใช้ตรวจสอบ (นี่คือ "Strategy" ครับ)
  validate: (password: string, context?: PasswordValidationContext) => boolean;
};

/**
 * รวมกฎการตรวจสอบรหัสผ่านทั้งหมดไว้ที่นี่
 * ถ้าอยากเพิ่มกฎใหม่ ก็แค่เพิ่ม Object ใหม่ในนี้
 */
export const passwordRules: PasswordValidationRule[] = [
  {
    key: "length",
    message: "มีอย่างน้อย 8 ตัวอักษร",
    validate: (password) => password.length >= 8,
  },
  {
    key: "lowercase",
    message: "มีตัวอักษรพิมพ์เล็ก (a-z)",
    validate: (password) => /[a-z]/.test(password),
  },
  {
    key: "uppercase",
    message: "มีตัวอักษรพิมพ์ใหญ่ (A-Z)",
    validate: (password) => /[A-Z]/.test(password),
  },
  {
    key: "number",
    message: "มีตัวเลข (0-9)",
    validate: (password) => /\d/.test(password),
  },
  {
    key: "special",
    message: "มีอักขระพิเศษ (!@#...)",
    validate: (password) => /[!@#$%^&*(),.?":{}|<>]/.test(password),
  },
  {
    key: "no-name",
    message: "ต้องไม่มีชื่อจริง",
    validate: (password, context) => {
      if (!context?.firstName) return true;
      return !password.toLowerCase().includes(context.firstName.toLowerCase());
    }
  },
  {
    key: "no-email-username",
    message: "ต้องไม่มีชื่ออีเมล",
    validate: (password, context) => {
      if (!context?.email) return true;
      const emailUsername = context.email.split('@')[0];
      return !password.toLowerCase().includes(emailUsername.toLowerCase());
    }
  }
];

export const getPasswordError = (password: string, context?: PasswordValidationContext): string | null => {
  if (!password) return "กรุณากรอกรหัสผ่าน";

  for (const rule of passwordRules) {
    if (!rule.validate(password, context)) {
      if (rule.message.startsWith("มี")) {
        return `ต้อง${rule.message}`; 
      }
      return rule.message; 
    }
  }
  
  return null;
};