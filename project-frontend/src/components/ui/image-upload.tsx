"use client";

import React, { useState, useRef } from "react";
import API from "@/services/api/handler/api";
import type { ApiResponse } from "@/models/dto/APIResponse.dto";

interface ImageDto {
  id: number;
  path: string;
  url: string | null;
}

interface ImageUploadProps {
  value: number[];
  onChange: (imageIds: number[]) => void;
  className?: string;
  maxImages?: number;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  value = [],
  onChange,
  className = "",
  maxImages = 10
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<ImageDto[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadImage = async (file: File): Promise<ImageDto> => {
    const formData = new FormData();
    formData.append("file", file);

    const response: ApiResponse<ImageDto> = await API.post("/images/upload", formData);

    if (response.error) {
      throw new Error(`Status Code: ${response.status} Upload failed: ${response.error}`);
    }

    return response.data!;
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (value.length + files.length > maxImages) {
      setError(`สามารถอัปโหลดได้สูงสุด ${maxImages} รูป`);
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const uploadPromises = Array.from(files).map(file => uploadImage(file));
      const newImages = await Promise.all(uploadPromises);

      setUploadedImages(prev => [...prev, ...newImages]);
      const newImageIds = newImages.map(img => img.id);
      onChange([...value, ...newImageIds]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "การอัปโหลดล้มเหลว");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeImage = (imageId: number) => {
    const newImageIds = value.filter(id => id !== imageId);
    onChange(newImageIds);
    setUploadedImages(prev => prev.filter(img => img.id !== imageId));
  };

  const getImageUrl = (imageId: number) => {
    const image = uploadedImages.find(img => img.id === imageId);
    if (image) {
      return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${image.id}`;
    }
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${imageId}`;
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Button */}
      <div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || value.length >= maxImages}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8c0016] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="space-y-2">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-sm text-gray-600">
              {uploading ? (
                "กำลังอัปโหลด..."
              ) : (
                <>
                  คลิกเพื่ือเลือกรูปภาพ
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, GIF สูงสุด 10MB ({value.length}/{maxImages} รูป)
                  </p>
                </>
              )}
            </div>
          </div>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <div className="text-red-800 text-sm">{error}</div>
        </div>
      )}

      {/* Uploaded Images */}
      {value.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            รูปภาพที่อัปโหลด ({value.length} รูป)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {value.map((imageId) => (
              <div key={imageId} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={getImageUrl(imageId)}
                    alt={`รูปภาพ ${imageId}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xMDAgNzBDMTA2LjYyNyA3MCAxMTIgNzUuMzczIDExMiA4MkMxMTIgODguNjI3IDEwNi42MjcgOTQgMTAwIDk0Qzk3LjM3MyA5NCA5NCA5MS42MjcgOTQgODlDOTQgODYuMzczIDk2LjM3MyA4NCA5OSA4NEMxMDEuNjI3IDg0IDEwNCA4Ni4zNzMgMTA0IDg5QzEwNCA4OS41NTIzIDEwMy41NTIgOTAgMTAzIDkwSDk3QzgyLjY0MTIgOTAgNzEgMTAxLjY0MSA3MSAxMTZWMTMwSDEyOVYxMTZDMTI5IDEwMS42NDEgMTE3LjM1OSA5MCAxMDMgOTBIMTAwLjM5NUM5OS42MzYyIDg4Ljc3MjkgOTguNDE5MSA4Ny43NDQ4IDk3IDg3VjgyQzk3IDc1LjM3MyAxMDAuMzczIDcwIDEwNyA3MEgxMDBaIiBmaWxsPSIjOUI5QkEwIi8+Cjwvc3ZnPgo=";
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(imageId)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
                <div className="text-xs text-gray-500 text-center mt-1">
                  ID: {imageId}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Display Current Image IDs (read-only) */}
      {value.length > 0 && (
        <div>
          <div className="block text-sm font-medium text-gray-700 mb-1">
            ID รูปภาพปัจจุบัน
          </div>
          <div className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm text-gray-600">
            {value.join(", ")}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            ใช้การอัปโหลดด้านบนเพื่อเพิ่มหรือลบรูปภาพ
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;