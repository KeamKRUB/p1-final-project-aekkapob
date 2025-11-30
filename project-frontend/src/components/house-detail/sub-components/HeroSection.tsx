import React from 'react';
import { LeafComponentProps } from '../componentFactory';

interface HeroData {
  mainImageId: number;
  houseName: string;
  projectName: string;
  priceValue: number;
  renovate: boolean;
}

/**
 * HeroSection - Hero banner with title bottom-left and price bottom-right
 */
export default function HeroSection({ data, className }: LeafComponentProps) {
  const heroData = data as HeroData;
  const { mainImageId, houseName, projectName, priceValue, renovate } = heroData;

  const imageUrl = `${process.env.NEXT_PUBLIC_API_URL}/images/${mainImageId}`;

  return (
    <section
      className={`relative w-full h-[100vh] min-h-[300px] max-h-[800px] text-white overflow-hidden ${className || ''}`}
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Renovate Ribbon - Top Right */}
      {renovate && (
        <div className="absolute top-0 right-0 z-20 overflow-hidden w-32 h-32 sm:w-40 sm:h-40">
          <div className="absolute top-6 -right-10 sm:top-8 sm:-right-12 w-40 sm:w-48 bg-red-600 text-white text-center py-2 sm:py-2.5 transform rotate-45 shadow-lg">
            <span className="text-xs sm:text-sm font-bold tracking-wider">
              RENOVATE
            </span>
          </div>
        </div>
      )}

      {/* Title - Bottom Left */}
      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 lg:bottom-10 lg:left-10 z-10 max-w-[60%] sm:max-w-[65%]">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-1 leading-tight">
          {houseName}
        </h1>
        {projectName && (
          <p className="text-sm sm:text-base md:text-lg text-white/80">
            (ชื่อโครงการ {projectName})
          </p>
        )}
      </div>

      {/* Price - Bottom Right */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 lg:bottom-10 lg:right-10 z-10 text-right">
        <p className="text-xs sm:text-sm text-white/80 mb-0.5">ราคา</p>
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold whitespace-nowrap">
          {priceValue.toLocaleString('th-TH')} ล้านบาท
        </p>
      </div>
    </section>
  );
}