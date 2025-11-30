"use client"

import React, { useState, useEffect } from "react"
import { Banner, BannerResponseDTO } from "@/models/dto/banner.dto"
import API from "@/services/api/handler/api"
import { updateSlideBannerClick } from "@/app/admin/dashboard/stats/event-logger"

type SlideBannerProps = {
  className?: string
  autoSlideInterval?: number
}

export default function SlideBanner({
  className,
  autoSlideInterval = 10000,
}: SlideBannerProps) {
  const [banners, setBanners] = useState<Banner[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDarkBackground, setIsDarkBackground] = useState(true)

  const classes = [
    "relative w-full bg-cover bg-center",
    "aspect-[1546/423]",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true)
        const response = await API.get<BannerResponseDTO>("/banner/getByType/SLIDE")
        
        if (response.error) {
          setError(response.error)
          return
        }

        if (response.data && response.data.success && response.data.banner) {
          setBanners(response.data.banner)
        } else {
          setError("Failed to load banners")
        }
      } catch (err) {
        setError("Network error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchBanners()
  }, [])

  useEffect(() => {
    if (banners.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length)
      }, autoSlideInterval)

      return () => clearInterval(interval)
    }
  }, [banners.length, autoSlideInterval])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const handleBannerClick = () => {
    if (currentBanner.bannerLink && currentBanner.bannerLink !== "EMPTY") {
      let url = currentBanner.bannerLink;
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = `https://${url}`
      }
      window.open(url, "_blank")
      updateSlideBannerClick();
    }
  }

  const getImageUrl = (bannerId: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${bannerId}`
  }

  const detectBackgroundBrightness = (imageUrl: string) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data
        let brightness = 0
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          brightness += (r * 299 + g * 587 + b * 114) / 1000
        }
        
        const avgBrightness = brightness / (data.length / 4)
        setIsDarkBackground(avgBrightness < 128)
      } catch (e) {
        // Fallback for CORS issues
        setIsDarkBackground(true)
      }
    }
    img.src = imageUrl
  }

  useEffect(() => {
    if (banners.length > 0) {
      const currentImageUrl = getImageUrl(banners[currentIndex].bannerPath)
      detectBackgroundBrightness(currentImageUrl)
    }
  }, [currentIndex, banners])

  if (loading) {
    return (
      <section className={classes} aria-label="Loading banner">
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-gray-500">Loading...</div>
        </div>
      </section>
    )
  }

  if (error || banners.length === 0) {
    return (
      <section className={classes} aria-label="No banner available">
        <div className="absolute inset-0 bg-gray-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-gray-600 text-center">
            <div>No banners available</div>
          </div>
        </div>
      </section>
    )
  }

  const currentBanner = banners[currentIndex]
  const hasImage = currentBanner.bannerPath !== "EMPTY"
  const hasLink = currentBanner.bannerLink && currentBanner.bannerLink !== "EMPTY"

  const bannerContent = (
    <>
      {hasImage ? (
        <div className="absolute inset-0 bg-black/30" />
      ) : (
        <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
          <div className="text-gray-600 text-lg font-medium">No image</div>
        </div>
      )}
      
      {/* Navigation arrows */}
      {banners.length > 1 && isHovered && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prevSlide()
            }}
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-300 z-10 ${
              isDarkBackground
                ? "bg-white/20 hover:bg-white/40 text-white border border-white/30"
                : "bg-black/20 hover:bg-black/40 text-black border border-black/30"
            }`}
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              nextSlide()
            }}
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-300 z-10 ${
              isDarkBackground
                ? "bg-white/20 hover:bg-white/40 text-white border border-white/30"
                : "bg-black/20 hover:bg-black/40 text-black border border-black/30"
            }`}
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Slide indicator bar */}
      {banners.length > 1 && isHovered && (
        <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 transition-opacity duration-300`}>
          {/* Slide progress bar */}
          <div
            className={`flex items-center space-x-1 px-4 py-3 rounded-full backdrop-blur-md shadow-lg border ${
              isDarkBackground
                ? "bg-white/20 border-white/30"
                : "bg-black/20 border-black/30"
            }`}
          >
            {banners.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goToSlide(index)
                }}
                className={`h-3 transition-all duration-300 rounded-full border ${
                  isDarkBackground
                    ? index === currentIndex
                      ? "bg-white border-white w-10 shadow-md"
                      : "bg-white/30 border-white/50 hover:bg-white/60 hover:border-white/80 w-3"
                    : index === currentIndex
                      ? "bg-black border-black w-10 shadow-md"
                      : "bg-black/30 border-black/50 hover:bg-black/60 hover:border-black/80 w-3"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                title={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  )

  return (
    <section
      className={classes}
      aria-label={`Banner slide ${currentIndex + 1} of ${banners.length}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {hasLink ? (
        <div
          className={`w-full h-full cursor-pointer bg-cover bg-center relative`}
          style={hasImage ? { backgroundImage: `url('${getImageUrl(currentBanner.bannerPath)}')` } : {}}
          onClick={handleBannerClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleBannerClick()
            }
          }}
          aria-label={`Banner link ${currentIndex + 1}`}
        >
          {bannerContent}
        </div>
      ) : (
        <div
          className="w-full h-full bg-cover bg-center relative"
          style={hasImage ? { backgroundImage: `url('${getImageUrl(currentBanner.bannerPath)}')` } : {}}
        >
          {bannerContent}
        </div>
      )}
    </section>
  )
}