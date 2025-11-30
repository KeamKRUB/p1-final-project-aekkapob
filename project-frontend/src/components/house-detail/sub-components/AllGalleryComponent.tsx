"use client"
import React, { useState } from 'react';
import { LeafComponentProps } from '../componentFactory';

interface AllGalleryImageData {
  imageId: number;
  imageText: string;
}

type AllGalleryData = AllGalleryImageData[];

/**
 * AllGalleryComponent - Hero gallery with interactive carousel
 * Handles the all-gallery component from backend
 */
export default function AllGalleryComponent({ data, className }: LeafComponentProps) {
  const images: AllGalleryData = (data as AllGalleryData) || [];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className={`bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center ${className || ''}`}>
        <div className="text-gray-500">
          <div className="text-4xl mb-2">🖼️</div>
          <div>No images available</div>
        </div>
      </div>
    );
  }

  // Single image - compact display with aspect ratio
  if (images.length === 1) {
    return (
      <div className={`w-full max-w-3xl mx-auto ${className || ''}`}>
        <div className="relative overflow-hidden rounded-lg aspect-video">
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL}/images/${images[0].imageId}`}
            alt={images[0].imageText}
            className="w-full h-full object-cover"
          />
          {images[0].imageText && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <p className="text-white text-sm font-medium">{images[0].imageText}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Helper functions for circular navigation
  const getPrevIndex = (currentIndex: number) => {
    return currentIndex === 0 ? images.length - 1 : currentIndex - 1;
  };

  const getNextIndex = (currentIndex: number) => {
    return currentIndex === images.length - 1 ? 0 : currentIndex + 1;
  };

  const goToPrevious = () => {
    setSelectedImageIndex(getPrevIndex(selectedImageIndex));
  };

  const goToNext = () => {
    setSelectedImageIndex(getNextIndex(selectedImageIndex));
  };

  // Multiple images - Compact center with larger side thumbnails
  return (
    <div className={`relative w-full max-w-4xl mx-auto ${className || ''} pb-6`}>
      <div className="flex gap-4 items-center">
        {/* Left Thumbnail - Larger */}
        {images.length > 2 && (
          <div className="hidden lg:block w-32 xl:w-40 flex-shrink-0">
            <button
              onClick={goToPrevious}
              className="relative overflow-hidden rounded-lg aspect-[3/4] w-full group cursor-pointer hover:ring-2 hover:ring-yellow-400 transition-all"
            >
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}/images/${images[getPrevIndex(selectedImageIndex)].imageId}`}
                alt={images[getPrevIndex(selectedImageIndex)].imageText}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            </button>
          </div>
        )}

        {/* Main Image - Smaller/Compact */}
        <div className="flex-1 max-w-2xl mx-auto relative">
          <div className="relative overflow-hidden rounded-lg aspect-video bg-gray-900">
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL}/images/${images[selectedImageIndex].imageId}`}
              alt={images[selectedImageIndex].imageText}
              className="w-full h-full object-cover"
            />

            {/* Image overlay text */}
            {images[selectedImageIndex].imageText && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <p className="text-white text-sm md:text-base font-medium">{images[selectedImageIndex].imageText}</p>
              </div>
            )}

            {/* Navigation arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 md:p-3 rounded-full transition-all"
                  aria-label="Previous image"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 md:p-3 rounded-full transition-all"
                  aria-label="Next image"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Image counter */}
            <div className="absolute top-2 md:top-3 right-2 md:right-3 bg-black/60 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
              {selectedImageIndex + 1} / {images.length}
            </div>
          </div>
        </div>

        {/* Right Thumbnail - Larger */}
        {images.length > 1 && (
          <div className="hidden lg:block w-32 xl:w-40 flex-shrink-0">
            <button
              onClick={goToNext}
              className="relative overflow-hidden rounded-lg aspect-[3/4] w-full group cursor-pointer hover:ring-2 hover:ring-yellow-400 transition-all"
            >
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}/images/${images[getNextIndex(selectedImageIndex)].imageId}`}
                alt={images[getNextIndex(selectedImageIndex)].imageText}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnail strip for mobile */}
      {images.length > 1 && (
        <div className="mt-3 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`
                  relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden
                  ${selectedImageIndex === index ? 'ring-2 ring-yellow-400' : 'ring-1 ring-gray-300'}
                  hover:ring-2 hover:ring-yellow-400 transition-all
                `}
              >
                <img
                  src={`${process.env.NEXT_PUBLIC_API_URL}/images/${image.imageId}`}
                  alt={image.imageText}
                  className="w-full h-full object-cover"
                />
                {selectedImageIndex !== index && (
                  <div className="absolute inset-0 bg-black/30" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}