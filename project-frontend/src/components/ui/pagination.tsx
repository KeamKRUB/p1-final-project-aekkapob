import React from "react";

interface PaginationProps {
  page: number;
  totalPages: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  canPrev,
  canNext,
  onPrev,
  onNext,
}) => {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      <button
        className="rounded-md border px-3 py-2 disabled:opacity-50"
        onClick={onPrev}
        disabled={!canPrev}
      >
        ก่อนหน้า
      </button>
      <span className="text-sm text-gray-700">หน้า {page} จาก {totalPages}</span>
      <button
        className="rounded-md border px-3 py-2 disabled:opacity-50"
        onClick={onNext}
        disabled={!canNext}
      >
        ถัดไป
      </button>
    </div>
  );
};

export default Pagination;
