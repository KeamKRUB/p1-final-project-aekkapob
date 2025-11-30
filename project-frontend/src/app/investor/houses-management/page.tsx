"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link" 
import { fetchUserHouseRequests } from "@/services/api/investor/house/api"
import type { HouseRequestDto } from "@/models/dto/house"

export default function MyRequestsPage() {
  const [requests, setRequests] = useState<HouseRequestDto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [filterStatus, setFilterStatus] = useState<string>("PENDING")

  useEffect(() => {
    async function loadRequests() {
      try {
        const data = await fetchUserHouseRequests()
        setRequests(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadRequests()
  }, [])

  const filteredRequests = requests.filter((req) => {
    if (filterStatus === "ALL") {
      return true
    }
    return req.status === filterStatus
  })

  if (loading) return <p className="text-center mt-10">⏳ กำลังโหลด...</p>
  if (error) return <p className="text-red-600 text-center mt-10">❌ {error}</p>

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white shadow-lg rounded-xl">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">คำขอบ้านปัจจุบัน</h1>
        <Link
          href="/investor/houses-management/sell-house"
          className="text-white bg-red-700 px-4 py-2 rounded-lg shadow-md hover:bg-red-600 transition-colors"
        >
          + ส่งคำขอฝากบ้านใหม่
        </Link>
      </div>

      <div className="mb-4">
        <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 mb-1">
          กรองตามสถานะ:
        </label>
        <select
          id="statusFilter"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="block w-full pl-3 pr-10 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        >
          <option value="ALL">ทั้งหมด</option>
          <option value="PENDING">รอดำเนินการ (PENDING)</option>
          <option value="APPROVED">อนุมัติแล้ว (APPROVED)</option>
          <option value="REJECTED">ไม่อนุมัติ (REJECTED)</option>
        </select>
      </div>

      {requests.length === 0 ? (
        <p className="text-gray-500 text-center">ยังไม่มีคำขอ</p>
      ) : filteredRequests.length === 0 ? (
        <p className="text-gray-500 text-center">ไม่พบคำขอตามตัวกรองที่เลือก</p>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((req) => (
            <div key={req.requestId} className="border rounded-lg p-4 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold">{req.house.houseName}</h2>
                  <p>ราคา: {req.house.price?.toLocaleString()} บาท</p>
                  <p>วันที่ส่ง: {req.submittedAt ? new Date(req.submittedAt).toLocaleString() : "-"}</p>
                  <p>วันที่ตรวจสอบ: {req.reviewedAt ? new Date(req.reviewedAt).toLocaleString() : "-"}</p>
                  <p>
                    สถานะ:{" "}
                    <span
                      className={
                        req.status === "PENDING"
                          ? "text-yellow-600 font-semibold"
                          : req.status === "APPROVED"
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                      }
                    >
                      {req.status}
                    </span>
                  </p>
                  {req.adminComment && (
                    <p className="mt-2 text-sm text-gray-600 bg-gray-50 p-2 rounded-md">
                      ความเห็นจากแอดมิน: {req.adminComment}
                    </p>
                  )}
                </div>
                <a
                  href={`/investor/houses-management/${req.requestId}/edit`}
                  className="mt-2 ml-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg shadow-sm hover:bg-gray-300 transition-colors whitespace-nowrap"
                >
                  Edit
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}