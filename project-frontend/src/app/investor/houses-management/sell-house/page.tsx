"use client";

import React from "react";
import Link from "next/link";
import HouseForm from "@/components/house/house-form";

export default function CreateProjectHousePage() {
  const backUrl = "/investor/houses-management";

  return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
              <span>›</span>
              <span>เพิ่มบ้านใหม่</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">เพิ่มบ้านใหม่</h1>
          </div>
          <Link href={backUrl} className="text-gray-600 hover:text-gray-800">
            ← กลับไปหน้าจัดการบ้าน
          </Link>
        </div>

        <HouseForm mode="investor-create" backUrl={backUrl} />
      </div>
  );
}
