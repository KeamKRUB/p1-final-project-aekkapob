"use client";

import React from "react";
import { useAllVisitRequests, useApproveVisitRequest } from "@/hooks/useHouseRegisterAdmin";
import { useRouter } from "next/navigation";

const LoadingSpinner: React.FC = () => (
  <svg
    className="animate-spin h-8 w-8 text-blue-600"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

const ErrorIcon: React.FC = () => (
  <svg
    className="h-12 w-12 text-red-500"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.01"
    />
  </svg>
);

const EmptyIcon: React.FC = () => (
  <svg
    className="h-12 w-12 text-gray-400"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-9.75c-.621 0-1.125-.504-1.125-1.125V6.375c0-.621.504-1.125 1.125-1.125H12M12 4.875v.01M15 4.875v.01M18 4.875v.01"
    />
  </svg>
);

const formatDate = (date: Date | string) => {
  if (!date) return "-";
  const d = new Date(date);
  return new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
};

export default function AdminVisitRequestsPage() {
  const router = useRouter();
  const { requests, loading, error, refetch } = useAllVisitRequests();
  const {
    mutate: approveRequest,
    isLoading: isApproving,
    error: _approveError,
  } = useApproveVisitRequest();

  const handleApprove = (requestId: string) => {
    console.log("Approving request:", requestId);

    if (!approveRequest) {
      console.error("approveRequest function is not available.");
      return;
    }

    approveRequest(requestId, {
      onSuccess: () => {
        alert("Request approved successfully!");
        refetch();
      },
      onError: (err: any) => {
        console.error("Failed to approve request:", err);
        alert(`Failed to approve: ${err.message || "An unknown error occurred"}`);
      },
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-gray-700">
        <LoadingSpinner />
        <p className="mt-3 text-lg font-medium">Loading visit requests...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-red-600">
        <ErrorIcon />
        <p className="mt-3 text-xl font-semibold">Failed to load requests</p>
        <p className="text-sm text-gray-600 mt-1">{error}</p>
      </div>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-gray-500">
        <EmptyIcon />
        <p className="mt-3 text-xl font-semibold">No visit requests found.</p>
        <p className="text-sm text-gray-400 mt-1">When users submit requests, they will appear here.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">
          Manage Visit Requests
        </h1>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    House Name
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted By
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Request Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              {/* ส่วนเนื้อหาตาราง */}
              <tbody className="bg-white divide-y divide-gray-200">
                {requests.map((request: any) => (
                  <tr key={request.registerId} className="hover:bg-gray-50 transition-colors duration-150">

                    {/* ชื่อบ้าน */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 truncate" style={{ maxWidth: '250px' }} title={request.houseDetailDto.houseName}>
                        {request.houseDetailDto.houseName}
                      </div>
                    </td>

                    {/* ผู้ส่งคำขอ */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{request.userRespondDto.firstName} {request.userRespondDto.lastName}</div>

                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-xs text-gray-500">{request.userRespondDto.phoneNumber}</div>
                      <div className="text-xs text-gray-500">{request.userRespondDto.email}</div>
                    </td>

                    {/* วันที่ส่งคำขอ */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-800">
                        {formatDate(request.date)}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                      <div className="flex items-center space-x-4">
                        <button
                          type="button"
                          className="text-blue-600 hover:text-blue-900 underline"
                          onClick={() => {
                            router.push(
                              `/user/house-viewing/${request.houseDetailDto.houseId}`
                            );
                          }}
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleApprove(request.registerId)}
                          className="px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full hover:bg-green-200 hover:text-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isApproving}
                        >
                          {isApproving ? "Approving..." : "Approve"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}