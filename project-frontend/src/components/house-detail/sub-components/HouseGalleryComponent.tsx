"use client";
import React from "react";
import { LeafComponentProps } from "../componentFactory";

interface HouseGalleryImageData {
  imageId: number;
  imageText: string;
}

interface HouseGalleryData {
  images: HouseGalleryImageData[];
}

/**
 * HouseGalleryComponent
 * - 1 wide hero on top (responsive aspect ratio)
 * - 2 shorter images below (responsive aspect ratio)
 * - Mobile-friendly with taller aspect ratios on small screens
 */
export default function HouseGalleryComponent({
  data,
  className,
}: LeafComponentProps) {
  const galleryData = data as HouseGalleryData;
  if (!galleryData?.images || galleryData.images.length === 0) {
    return (
      <div
        className={`bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center ${
          className || ""
        }`}
      >
        <div className="text-gray-500">
          <div className="text-4xl mb-2">🖼️</div>
          <div>No images available</div>
        </div>
      </div>
    );
  }

  const displayImages = galleryData.images.slice(0, 3);
  const [heroImage, ...restImages] = displayImages;

  return (
    <div
      className={`flex flex-col items-center bg-[#1e1e1e] py-6 ${
        className || ""
      }`}
    >
      {/* Container keeps layout centered and not full width */}
      <div className="max-w-6xl w-full space-y-3 px-3 md:px-0">
        {/* Hero - responsive aspect ratio */}
        <div className="relative overflow-hidden rounded-lg aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/8] mx-auto group cursor-pointer">
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL}/images/${heroImage.imageId}`}
            alt={heroImage.imageText}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 md:p-6">
            <p className="text-white text-sm sm:text-lg md:text-2xl lg:text-3xl font-bold drop-shadow-lg">
              {heroImage.imageText}
            </p>
          </div>
        </div>

        {/* Bottom row: 2 images with responsive aspect ratio */}
        <div className="grid grid-cols-2 gap-3">
          {restImages.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg aspect-[3/4] sm:aspect-[4/3] md:aspect-[21/9] group cursor-pointer"
            >
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}/images/${image.imageId}`}
                alt={image.imageText}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 md:p-6">
                <p className="text-white text-xs sm:text-base md:text-xl lg:text-2xl font-bold drop-shadow-lg">
                  {image.imageText}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}