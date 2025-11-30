"use client";

import React, { useEffect } from "react";
import { Banner } from "@/models/dto/banner.dto";

interface PopupViewProps {
  banner: Banner;
  onClose: () => void;
}

export default function PopupView({ banner, onClose }: PopupViewProps) {
  const getImageUrl = (bannerId: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${bannerId}`;
  };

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

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleOverlayKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      if (e.target === e.currentTarget) {
        onClose();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      onKeyDown={handleOverlayKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Close modal overlay"
    >
      {/* Modal Content */}
      <div
        className="relative max-w-[75vw] max-h-[75vh] bg-white rounded-lg shadow-lg overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-view-title"
        tabIndex={-1}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 text-white backdrop-blur-md rounded-full transition-all duration-300 border border-white/30"
          aria-label="Close image view"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Container */}
        <div className="relative">
          <img
            src={getImageUrl(banner.bannerPath)}
            alt={banner.bannerName}
            className="max-w-full max-h-[75vh] object-contain rounded-lg"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/placeholder-banner.png";
            }}
          />
          
          {/* Image Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <div className="text-white">
              <h3 id="popup-view-title" className="text-lg font-semibold mb-1">{banner.bannerName}</h3>
              <div className="flex items-center space-x-4 text-sm text-white/80">
                <span>Type: {banner.bannerType}</span>
                <span>ID: {banner.bannerId}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}