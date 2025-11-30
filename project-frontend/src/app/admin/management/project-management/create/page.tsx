"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createProject } from "@/services/api/admin/projects/api";
import type { ProjectCreateDto } from "@/models/dto/project";
import ImageUpload from "@/components/ui/image-upload";
import Swal from "sweetalert2";

const CreateProjectPage: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ProjectCreateDto>({
    projectName: "",
    projectDescription: "",
    imageId: undefined,
  });

  const handleInputChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageIdChange = (imageIds: number[]) => {
    setFormData((prev) => ({
      ...prev,
      imageId: imageIds.length > 0 ? imageIds[0] : undefined,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await createProject(formData);
      await Swal.fire({
        title: "สร้างโครงการสำเร็จ!",
        text: "โครงการถูกบันทึกเรียบร้อยแล้ว",
        icon: "success",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#8c0016",
      });
      router.push("/admin/management/project-management");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create project");
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text:
            err instanceof Error
                ? err.message
                : "ไม่สามารถสร้างโครงการได้ กรุณาลองใหม่อีกครั้ง",
        icon: "error",
        confirmButtonColor: "#8c0016",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">เพิ่มโครงการใหม่</h1>
            <p className="text-gray-600">
              กรอกข้อมูลโครงการใหม่ที่ต้องการเพิ่มในระบบ
            </p>
          </div>
          <Link
              href="/admin/management/project-management"
              className="text-gray-600 hover:text-gray-800"
          >
            ← กลับไปหน้าจัดการ
          </Link>
        </div>

        {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="text-red-800">{error}</div>
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              ข้อมูลโครงการ
            </h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="projectName" className="block text-sm font-medium text-gray-700 mb-1">
                  ชื่อโครงการ *
                </label>
                <input
                    id="projectName"
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8c0016]"
                    placeholder="กรอกชื่อโครงการ"
                />
              </div>
              <div>
                <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700 mb-1">
                  รายละเอียดโครงการ
                </label>
                <textarea
                    id="projectDescription"
                    name="projectDescription"
                    value={formData.projectDescription}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8c0016]"
                    placeholder="กรอกรายละเอียดโครงการ..."
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              รูปภาพโครงการ
            </h2>
            <ImageUpload
                value={formData.imageId ? [formData.imageId] : []}
                onChange={handleImageIdChange}
                maxImages={1}
            />
          </div>

          <div className="flex justify-end space-x-4">
            <Link
                href="/admin/management/project-management"
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              ยกเลิก
            </Link>
            <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-[#8c0016] text-white rounded-md hover:bg-[#a11227] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "กำลังบันทึก..." : "สร้างโครงการ"}
            </button>
          </div>
        </form>
      </div>
  );
};

export default CreateProjectPage;
