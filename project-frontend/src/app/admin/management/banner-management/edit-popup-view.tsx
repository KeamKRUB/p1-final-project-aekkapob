"use client";

import React, { useState, useEffect } from "react";
import { Banner, BannerEditResponseDTO } from "@/models/dto/banner.dto";
import API from "@/services/api/handler/api";

interface EditPopupViewProps {
  banner: Banner;
  onClose: () => void;
  onSave: (updatedBanner: Banner) => void;
  onReload: () => void;
}

const BANNER_TYPES = ["NORMAL", "SLIDE", "FULLSCREEN", "POPUP"];

export default function EditPopupView({ banner, onClose, onSave, onReload }: EditPopupViewProps) {
  const [formData, setFormData] = useState({
    bannerName: banner.bannerName,
    bannerType: banner.bannerType,
    bannerLink: banner.bannerLink,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const getImageUrl = (bannerId: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${bannerId}`;
  };

  useEffect(() => {
    if (banner.bannerPath === "EMPTY") {
      setPreviewUrl("");
    } else {
      setPreviewUrl(getImageUrl(banner.bannerPath));
    }
  }, [banner.bannerPath]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    if (banner.bannerPath === "EMPTY") {
      setPreviewUrl("");
    } else {
      setPreviewUrl(getImageUrl(banner.bannerPath));
    }
    const fileInput = document.getElementById('image') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validate banner name
    if (!formData.bannerName.trim()) {
      setError("Banner name cannot be empty");
      setLoading(false);
      return;
    }

    // Check if anything has changed
    const hasNameChanged = formData.bannerName !== banner.bannerName;
    const hasTypeChanged = formData.bannerType !== banner.bannerType;
    const hasLinkChanged = formData.bannerLink !== banner.bannerLink;
    const hasImageChanged = selectedFile !== null;

    // If nothing changed, just close
    if (!hasNameChanged && !hasTypeChanged && !hasLinkChanged && !hasImageChanged) {
      onClose();
      return;
    }

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("bannerId", banner.bannerId);
      
      if (hasNameChanged) {
        formDataToSend.append("banner.bannerName", formData.bannerName);
      }
      
      if (hasTypeChanged) {
        formDataToSend.append("banner.bannerType", formData.bannerType);
      }
      
      if (hasLinkChanged) {
        formDataToSend.append("banner.bannerLink", formData.bannerLink);
      }
      
      if (hasImageChanged) {
        formDataToSend.append("image", selectedFile);
      }

      const response = await API.post<BannerEditResponseDTO>("/banner/update", formDataToSend);

      if (response.error) {
        setError(response.error);
        return;
      }

      if (response.data && response.data.success) {
        const updatedBanner: Banner = {
          ...banner,
          bannerName: formData.bannerName,
          bannerType: formData.bannerType,
          bannerLink: formData.bannerLink,
        };
        onSave(updatedBanner);
        onReload();
        onClose();
      } else {
        setError("Failed to update banner");
      }
    } catch (err) {
      setError("Network error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleOverlayKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target === e.currentTarget) {
        e.preventDefault();
        onClose();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      onKeyDown={handleOverlayKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Close dialog"
    >
      <div
        className="relative max-w-md w-full bg-white rounded-lg shadow-lg overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-banner-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 id="edit-banner-title" className="text-xl font-semibold text-gray-900">Edit Banner</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:scale-110 transition-all duration-200 cursor-pointer"
            aria-label="Close edit dialog"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Banner Name */}
          <div>
            <label htmlFor="bannerName" className="block text-sm font-medium text-gray-700 mb-1">
              Banner Name
            </label>
            <input
              type="text"
              id="bannerName"
              name="bannerName"
              value={formData.bannerName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Banner Type */}
          <div>
            <label htmlFor="bannerType" className="block text-sm font-medium text-gray-700 mb-1">
              Banner Type
            </label>
            <select
              id="bannerType"
              name="bannerType"
              value={formData.bannerType}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              {BANNER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Banner Link */}
          <div>
            <label htmlFor="bannerLink" className="block text-sm font-medium text-gray-700 mb-1">
              Banner Link
            </label>
            <input
              type="text"
              id="bannerLink"
              name="bannerLink"
              value={formData.bannerLink}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Use 'EMPTY' to disable link"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              Banner Image
            </label>
            <div className="space-y-2">
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {previewUrl && (
                <div className="mt-2 relative">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full max-h-48 object-contain rounded-md border border-gray-200 bg-gray-50"
                  />
                  {selectedFile && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-2 right-2 p-1 bg-red-400 text-white rounded-full hover:bg-red-600 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
                      title="Remove selected image"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleRemoveImage();
                        }
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 hover:scale-105 disabled:bg-blue-400 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}