"use client";

import React, { useState, useMemo } from "react"; 
import { useHouseRegisters } from "@/hooks/useHouseRegister";
import Link from "next/link";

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
      d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21H8.25M8.25 21H3.375c-.621 0-1.125-.504-1.125-1.125V3.375c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v16.5c0 .621-.504 1.125-1.125 1.125h-4.5M12 14.25h.01"
    />
  </svg>
);
const formatPrice = (price: number | string | undefined) => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(price));
};

const formatDate = (date: Date | string) => {
  if (!date) return "-";
  const d = new Date(date);
  return new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  let className = "text-xs font-semibold px-2.5 py-0.5 rounded-full";
  if (status === 'PENDING') {
    className += " bg-yellow-100 text-yellow-800";
  } else if (status === 'REVIEWED') {
    className += " bg-green-100 text-green-800";
  } else {
    className += " bg-gray-100 text-gray-800";
  }
  return <span className={className}>{status}</span>;
};

type Status = "ALL" | "PENDING" | "REVIEWED";
const filterOptions: { label: string; value: Status }[] = [
  { label: "All", value: "ALL" },
  { label: "Pending", value: "PENDING" },
  { label: "Reviewed", value: "REVIEWED" },
];


export default function MyRegistrationsPage() {

  const { registers, loading, error } = useHouseRegisters();
  const [filterStatus, setFilterStatus] = useState<Status>('ALL');

  const filteredRegisters = useMemo(() => {
    if (filterStatus === 'ALL') {
      return registers;
    }
    return registers.filter(reg => reg.status === filterStatus);
  }, [registers, filterStatus]);


  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-gray-700">
        <LoadingSpinner />
        <p className="mt-3 text-lg font-medium">Loading registrations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-red-600">
        <ErrorIcon />
        <p className="mt-3 text-xl font-semibold">Failed to load data</p>
        <p className="text-sm text-gray-600 mt-1">{error}</p>
      </div>
    );
  }

  if (registers.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] text-gray-500">
        <EmptyIcon />
        <p className="mt-3 text-xl font-semibold">No registered houses found.</p>
        <p className="text-sm text-gray-400 mt-1">Start registering a house to see it here.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
          My Registered Houses
        </h1>

        <div className="mb-6 flex space-x-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilterStatus(option.value)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${filterStatus === option.value
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {/* ... (table headers are unchanged) ... */}
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    House Name
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Registered Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Registered By
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRegisters.length > 0 ? (
                  filteredRegisters.map((reg) => (
                    <tr key={reg.registerId} className="hover:bg-gray-50 transition-colors duration-150">

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 truncate" style={{ maxWidth: '250px' }} title={reg.houseDetailDto.houseName}>
                          {reg.houseDetailDto.houseName}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          {reg.houseDetailDto.houseType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-800">
                          {formatPrice(reg.houseDetailDto.price)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-800">
                          {formatDate(reg.date)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{reg.userRespondDto.firstName}</div>
                        <div className="text-xs text-gray-500">{reg.userRespondDto.email}</div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={reg.status} />
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link
                          href={`/user/house-viewing/${reg.houseDetailDto.houseId}`}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7} 
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      <p className="text-lg font-medium">No Registrations Found</p>
                      <p className="text-sm">No items match the current filter ("{filterStatus}").</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}