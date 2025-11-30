"use client";

import React, { useEffect, useState } from "react"; // จัดเรียง import
import Link from "next/link";
import ImageUpload from "@/components/ui/image-upload";
import { useCitizenVerificationForm } from "@/hooks/useVerifyForm";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getIsVerifying } from "@/services/api/auth/api";

const CreateVerify: React.FC = () => {
  const router = useRouter();
  const {
    formData,
    loading,
    error,
    handleInputChange,
    handleImageIdChange,
    handleSubmit: originalSubmit,
  } = useCitizenVerificationForm();

  const backUrl = `/`;

  const { isAuthenticated, logout: _logout, hasRole, isLoading } = useAuth();
  const [_isCheckingStatus, setIsCheckingStatus] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated && hasRole("INVESTOR")) {
        router.push("/investor/houses-management");
      } else if (!isAuthenticated) {
        router.push("/auth/login");
      } else if (isAuthenticated && !hasRole("INVESTOR")) {
        const checkVerificationStatus = async () => {
          try {
            const isVerifying = await getIsVerifying();
            if (isVerifying) {
              Swal.fire({
                title: "ส่งคำขอไปแล้ว",
                text: "คุณได้ส่งคำขอยืนยันตัวตนแล้ว กรุณารอการอนุมัติจากแอดมิน",
                icon: "info",
                confirmButtonText: "ตกลง",
                confirmButtonColor: "#8c0016",
              }).then(() => {
                router.push("/user/project-viewing");
              });
            } else {
              setIsCheckingStatus(false);
            }
          } catch (err) {
            console.error("Failed to check verification status:", err);
            Swal.fire({
              title: "เกิดข้อผิดพลาด",
              text: "ไม่สามารถตรวจสอบสถานะการยืนยันตัวตนได้",
              icon: "error",
              confirmButtonText: "ตกลง",
              confirmButtonColor: "#8c0016",
            }).then(() => {
              router.push("/user/project-viewing");
            });
          }
        };

        checkVerificationStatus();
      }
    }
  }, [isAuthenticated, hasRole, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = await originalSubmit(e);

    if (success) {
      Swal.fire({
        title: "ส่งคำขอยืนยันตัวตนสำเร็จ!",
        text: "กรุณารอการอนุมัติจากแอดมิน",
        icon: "success",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#8c0016",
      }).then(() => {
        router.push("/user/project-viewing");
      });
    }
  };

  // ไม่แสดงฟอร์มจนกว่าจะตรวจสอบสถานะเสร็จ (เผื่อผู้ใช้ที่ยังไม่เป็น INVESTOR แต่ส่งคำขอไปแล้ว)
  if (_isCheckingStatus) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p>กำลังตรวจสอบสถานะ...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <span>›</span>
            <span>อัปโหลดบัตรประชาชน</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            ยืนยันตัวตนเพื่อเข้าถึงฟีเจอร์สำหรับนักลงทุน
          </h1>
        </div>
        <Link href={backUrl} className="text-gray-600 hover:text-gray-800">
          ← ย้อนกลับ
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-red-800">{error}</div>
        </div>
      )}

      {/* --- [ส่วนที่เพิ่มเข้ามา] --- */}
      <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-md p-4 space-y-2">
        <h3 className="font-semibold flex items-center">
          <svg
            className="w-5 h-5 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            ></path>
          </svg>
          สำหรับบัญชีธุรกิจ (นักลงทุน)
        </h3>
        <p className="text-sm pl-7">
          การเข้าถึง 'ฟีเจอร์สำหรับนักลงทุน' จำเป็นต้องอัปเกรดบัญชีเป็น{" "}
          <strong>บัญชีนักลงทุน (บัญชีธุรกิจ)</strong> ก่อน
          <br />
          กรุณายืนยันตัวตนของคุณเพื่อดำเนินการต่อ และเข้าถึงฟีเจอร์สำหรับนักลงทุน
        </p>
      </div>
      {/* --- [จบส่วนที่เพิ่มเข้ามา] --- */}

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            ข้อมูลยืนยันตัวตน
          </h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="citizenId" className="block text-sm font-medium text-gray-700 mb-1">
                รหัสบัตรประชาชน *
              </label>
              <input
                id="citizenId"
                type="text"
                name="citizenId"
                value={formData.citizenId}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8c0016]"
              />
            </div>

            <div>
              <label htmlFor="citizenImage" className="block text-sm font-medium text-gray-700 mb-1">
                รูปภาพบัตรประชาชน
              </label>
              <ImageUpload
                value={formData.citizenImageIds || []}
                onChange={handleImageIdChange}
                maxImages={1}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <Link
            href={backUrl}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            ยกเลิก
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "กำลังบันทึก..." : "บันทึก"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateVerify;