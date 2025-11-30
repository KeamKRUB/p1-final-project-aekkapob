"use client";
import React from "react";

export type SearchFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  buttonText?: string;
  className?: string;
};

const SearchForm: React.FC<SearchFormProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = "ค้นหา...",
  buttonText = "ค้นหา",
  className = "",
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className={`mb-6 ${className}`}>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8c0016]"
        />
        <button
          type="submit"
          className="rounded-md bg-[#8c0016] px-4 py-2 text-white hover:bg-[#a11227]"
        >
          {buttonText}
        </button>
      </div>
    </form>
  );
};

export default SearchForm;