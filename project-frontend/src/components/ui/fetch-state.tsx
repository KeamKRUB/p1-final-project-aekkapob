"use client";
import React from "react";

export type FetchStateProps = {
  loading: boolean;
  error: string | null;
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
  errorComponent?: React.ReactNode;
};

const FetchState: React.FC<FetchStateProps> = ({
  loading,
  error,
  children,
  loadingComponent,
  errorComponent,
}) => {
  if (loading) {
    return loadingComponent || <div className="text-gray-600">กำลังโหลดข้อมูล...</div>;
  }

  if (error) {
    return errorComponent || <p className="mt-2 text-sm text-red-500">{error}</p>;
  }

  return <>{children}</>;
};

export default FetchState;