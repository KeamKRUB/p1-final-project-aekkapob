import React from "react";
import Image from "../image"; // import จาก component ของคุณ

interface BannerProps {
  imageId: number | string;
  alt?: string;
  title?: string;      // ข้อความ overlay
  subtitle?: string;   
  className?: string;
}

const Banner: React.FC<BannerProps> = ({ imageId, alt, title, subtitle, className }) => {
  return (
    <div className={`relative w-full h-64 ${className}`}>
      <Image
        id={imageId}
        alt={alt}
        className="w-full h-full object-cover"
        loading="eager"
      />
      {(title || subtitle) && (
        <div className="absolute inset-0 flex flex-col justify-center items-center bg-black bg-opacity-30 text-white">
          {title && <h1 className="text-2xl font-bold">{title}</h1>}
          {subtitle && <p className="text-lg">{subtitle}</p>}
        </div>
      )}
    </div>
  );
};

export default Banner;