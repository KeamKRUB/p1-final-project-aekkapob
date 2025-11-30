"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { fetchHousesForAdmin } from "@/services/api/admin/houses/api";
import type { HouseSummary, PageResponse } from "@/models/dto/house";
import SearchForm from "@/components/ui/search-form";
import FetchState from "@/components/ui/fetch-state";
import { deleteHouse } from "@/services/api/admin/houses/api";
import Swal from "sweetalert2";

const ProjectHousesPage: React.FC = () => {
  const params = useParams();
  const projectName =
    typeof params.projectName === "string"
      ? decodeURIComponent(params.projectName)
      : "";

  const [houses, setHouses] = useState<PageResponse<HouseSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const loadHouses = async (query?: string, page: number = 1) => {
    try {
      setLoading(true);
      setError(null);

      // Always include project name in the search query
      const searchQuery = query
        ? `${projectName} ${query}`.trim()
        : projectName;

      const data = await fetchHousesForAdmin({
        query: searchQuery,
        page,
        pageSize: 10,
      });

      setHouses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch houses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHouses(searchQuery, currentPage);
  }, [currentPage]);

  const handleSearch = () => {
    setCurrentPage(1);
    loadHouses(searchQuery, 1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const formatPrice = (price?: number) => {
    if (!price) return "ไม่ระบุ";
    return new Intl.NumberFormat("th-TH").format(price) + " บาท";
  };

  const getStatusLabel = (status?: string) => {
    switch (status) {
      case "INVEST":
        return "ลงทุน";
      case "RENTAL":
        return "ปล่อยเช่า";
      case "BOTH":
        return "ลงทุน/เช่า";
      case "NONE":
        return "ทั่วไป";
      default:
        return "ไม่ระบุ";
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "INVEST":
        return "text-emerald-600 bg-emerald-50";
      case "RENTAL":
        return "text-blue-600 bg-blue-50";
      case "BOTH":
        return "text-purple-600 bg-purple-50";
      case "NONE":
        return "text-gray-600 bg-gray-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  if (loading && !houses) {
    return (
      <FetchState loading={true} error={null}>
        <div />
      </FetchState>
    );
  }

  if (error && !houses) {
    return (
      <FetchState loading={false} error={error}>
        <div className="mt-4">
          <button
            onClick={() => loadHouses(searchQuery, currentPage)}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            ลองใหม่
          </button>
        </div>
      </FetchState>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <Link
              href="/admin/management/project-management"
              className="hover:text-gray-800"
            >
              จัดการโครงการ
            </Link>
            <span>›</span>
            <span>{projectName}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            จัดการบ้านในโครงการ
          </h1>
          <p className="text-gray-600">
            จัดการบ้านทั้งหมดในโครงการ "{projectName}"
          </p>
        </div>
        <Link
          href={`/admin/management/project-management/${encodeURIComponent(
            projectName
          )}/houses/create`}
          className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227] transition-colors"
        >
          เพิ่มบ้านใหม่
        </Link>
      </div>

      {/* Search */}
      <SearchForm
        value={searchQuery}
        onChange={setSearchQuery}
        onSubmit={handleSearch}
        placeholder="ค้นหาชื่อบ้าน หรือคำอธิบาย..."
        buttonText="ค้นหา"
      />

      {/* Statistics */}
      {houses && (
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="text-sm text-gray-600">
            แสดง {houses.items.length} จาก {houses.totalItems} บ้าน (หน้า{" "}
            {houses.page} จาก {houses.totalPages})
          </div>
        </div>
      )}

      {/* Houses Table */}
      <div className="bg-white shadow-sm rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ข้อมูลบ้าน
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ราคา
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  สถานะ
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  การจัดการ
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {houses?.items.map((house) => (
                <tr key={house.houseId} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {house.houseName || `บ้าน #${house.houseId}`}
                      </div>
                      {house.description && (
                        <div className="text-sm text-gray-500 line-clamp-2">
                          {house.description}
                        </div>
                      )}
                      {house.houseType && (
                        <div className="text-xs text-gray-400 mt-1">
                          ประเภท: {house.houseType}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm text-gray-900">
                      {formatPrice(house.price)}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        house.houseStatus
                      )}`}
                    >
                      {getStatusLabel(house.houseStatus)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex space-x-2">
                      <Link
                        href={`/admin/management/project-management/${encodeURIComponent(
                          projectName
                        )}/houses/${house.houseId}/edit`}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        แก้ไข
                      </Link>
                      <button
                          onClick={async () => {
                            const result = await Swal.fire({
                              title: "คุณแน่ใจหรือไม่?",
                              text: "การลบบ้านนี้จะไม่สามารถย้อนกลับได้",
                              icon: "warning",
                              showCancelButton: true,
                              confirmButtonColor: "#8c0016",
                              cancelButtonColor: "#6b7280",
                              confirmButtonText: "ลบเลย",
                              cancelButtonText: "ยกเลิก",
                            });

                            if (result.isConfirmed) {
                              try {
                                await deleteHouse(house.houseId);
                                await Swal.fire({
                                  title: "ลบสำเร็จ!",
                                  text: "บ้านถูกลบเรียบร้อยแล้ว",
                                  icon: "success",
                                  confirmButtonColor: "#8c0016",
                                });
                                loadHouses(searchQuery, currentPage); // โหลดข้อมูลใหม่หลังลบ
                              } catch (err) {
                                Swal.fire({
                                  title: "เกิดข้อผิดพลาด!",
                                  text:
                                      err instanceof Error
                                          ? err.message
                                          : "ลบบ้านไม่สำเร็จ กรุณาลองใหม่อีกครั้ง",
                                  icon: "error",
                                  confirmButtonColor: "#8c0016",
                                });
                              }
                            }
                          }}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        ลบ
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {houses?.items.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            {searchQuery
              ? "ไม่พบบ้านที่ค้นหา"
              : `ยังไม่มีบ้านในโครงการ "${projectName}"`}
            <div className="mt-4">
              <Link
                href={`/admin/management/project-management/${encodeURIComponent(
                  projectName
                )}/houses/create`}
                className="bg-[#8c0016] text-white px-4 py-2 rounded-md hover:bg-[#a11227] transition-colors"
              >
                เพิ่มบ้านแรก
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      {houses && houses.totalPages > 1 && (
        <div className="flex justify-center space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            ก่อนหน้า
          </button>

          {Array.from({ length: houses.totalPages }, (_, i) => i + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-2 text-sm rounded-md ${
                  page === currentPage
                    ? "bg-[#8c0016] text-white"
                    : "bg-white border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === houses.totalPages}
            className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            ถัดไป
          </button>
        </div>
      )}

      {loading && houses && (
        <div className="text-center py-4">
          <div className="text-gray-500">กำลังโหลด...</div>
        </div>
      )}
    </div>
  );
};

export default ProjectHousesPage;
