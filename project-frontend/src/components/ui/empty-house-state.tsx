import React from "react";

interface EmptyHouseStateProps {
  hasSearchQuery: boolean;
  onClearSearch: () => void;
}

const EmptyHouseState: React.FC<EmptyHouseStateProps> = ({
  hasSearchQuery,
  onClearSearch,
}) => {
  return (
    <div className="text-center py-12">
      <div className="text-gray-500 text-lg mb-4">
        {hasSearchQuery ? "ไม่พบบ้านที่ค้นหา" : "ยังไม่มีบ้านให้ชม"}
      </div>
      {hasSearchQuery && (
        <button
          onClick={onClearSearch}
          className="text-blue-600 hover:text-blue-800 underline"
        >
          ดูบ้านทั้งหมด
        </button>
      )}
    </div>
  );
};

export default EmptyHouseState;