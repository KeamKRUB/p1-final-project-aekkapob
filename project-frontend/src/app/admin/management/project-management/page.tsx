"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  fetchProjectsForAdmin,
  deleteProject,
} from "@/services/api/admin/projects/api";
import type { ProjectSummary } from "@/models/dto/project";
import FetchState from "@/components/ui/fetch-state";
import Swal from "sweetalert2";

const ProjectManagementPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProjectsForAdmin();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleDeleteProject = async (projectName: string) => {
    const result = await Swal.fire({
      title: "คุณแน่ใจหรือไม่?",
      text: `การลบโครงการ "${projectName}" จะส่งผลให้บ้านภายในโครงการถูกลบไปด้วย`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#8c0016",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "ลบเลย",
      cancelButtonText: "ยกเลิก",
    });

    if (!result.isConfirmed) return;

    try {
      setDeleteLoading(projectName);
      await deleteProject(projectName);

      await Swal.fire({
        title: "ลบสำเร็จ!",
        text: `โครงการ "${projectName}" ถูกลบเรียบร้อยแล้ว`,
        icon: "success",
        confirmButtonColor: "#8c0016",
      });

      await loadProjects();
    } catch (err) {
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text:
            err instanceof Error
                ? err.message
                : "ไม่สามารถลบโครงการได้ กรุณาลองใหม่อีกครั้ง",
        icon: "error",
        confirmButtonColor: "#8c0016",
      });
    } finally {
      setDeleteLoading(null);
    }
  };
  if (loading && projects.length === 0) {
    return (
      <FetchState loading={true} error={null}>
        {null}
      </FetchState>
    );
  }

  if (error && projects.length === 0) {
    return (
      <FetchState error={error} loading={false}>
        {null}
      </FetchState>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จัดการโครงการ</h1>
          <p className="text-gray-600">
            จัดการโครงการทั้งหมดในระบบ และบ้านในแต่ละโครงการ
          </p>
        </div>
        <Link
          href="/admin/management/project-management/create"
          className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227] transition-colors"
        >
          เพิ่มโครงการใหม่
        </Link>
      </div>

      {/* Statistics */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="text-sm text-gray-600">
          จำนวนโครงการทั้งหมด: {projects.length} โครงการ
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.projectName}
            className="bg-white rounded-lg shadow-sm border overflow-hidden"
          >
            {/* Project Image */}
            <div className="h-48 bg-gray-200">
              {project.imageId && (
                <img
                  src={`http://localhost:8888/images/${project.imageId}`}
                  alt={project.projectName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
            </div>

            {/* Project Info */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {project.projectName}
              </h3>

              {project.projectDescription && (
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {project.projectDescription}
                </p>
              )}

              {/* Stats */}
              <div className="text-xs text-gray-500 mb-4">
                {project.imageId && <div>รูปภาพ ID: {project.imageId}</div>}
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <Link
                  href={`/admin/management/project-management/${encodeURIComponent(
                    project.projectName
                  )}/houses`}
                  className="flex-1 bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
                >
                  จัดการบ้าน
                </Link>
                <button
                  onClick={() => handleDeleteProject(project.projectName)}
                  disabled={deleteLoading === project.projectName}
                  className="bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {deleteLoading === project.projectName ? "..." : "ลบ"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {projects.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-500 mb-4">ยังไม่มีโครงการในระบบ</div>
          <Link
            href="/admin/management/project-management/create"
            className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227] transition-colors"
          >
            เพิ่มโครงการแรก
          </Link>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-red-800">{error}</div>
          <button
            onClick={loadProjects}
            className="mt-2 text-red-600 hover:text-red-800 text-sm underline"
          >
            ลองใหม่
          </button>
        </div>
      )}

      {loading && projects.length > 0 && (
        <div className="text-center py-4">
          <div className="text-gray-500">กำลังโหลด...</div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagementPage;
