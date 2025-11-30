"use client"

import React, { useState, useEffect } from "react"
import { Banner, BannerResponseDTO } from "@/models/dto/banner.dto"
import API from "@/services/api/handler/api"
import { updatePopupBannerClick } from "@/app/admin/dashboard/stats/event-logger"

type PopupBannerProps = {
  showOncePerDay?: boolean
  showInterval?: number // in milliseconds
  storageKey?: string
}

export default function PopupBanner({
  showOncePerDay = true,
  showInterval = 24 * 60 * 60 * 1000, // 24 hours default
  storageKey = "popup-banner-last-shown"
}: PopupBannerProps) {
  const [banner, setBanner] = useState<Banner | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [loading, setLoading] = useState(true)

  const shouldShowBanner = (): boolean => {
    // Bypass timing check for testing - always show
    // return true
    
    // Original logic (commented out for testing)
    const lastShown = localStorage.getItem(storageKey)
    if (!lastShown) return true
    
    const lastShownTime = parseInt(lastShown)
    const currentTime = Date.now()
    
    if (showOncePerDay) {
      return currentTime - lastShownTime >= showInterval
    }
    
    return currentTime - lastShownTime >= showInterval
  }

  const markBannerAsShown = () => {
    localStorage.setItem(storageKey, Date.now().toString())
  }

  const sortBanners = (banners: Banner[]): Banner[] => {
    return banners.sort((a, b) => {
      // Sort by name first (ascending)
      const nameComparison = a.bannerName.localeCompare(b.bannerName)
      if (nameComparison !== 0) {
        return nameComparison
      }
      // Then by id (ascending)
      return a.bannerId.localeCompare(b.bannerId)
    })
  }


  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true)
        const response = await API.get<BannerResponseDTO>("/banner/getByType/POPUP")
        
        if (response.data && response.data.success && response.data.banner) {
          const sortedBanners = sortBanners(response.data.banner)
          
          // Select only the first banner after sorting
          if (sortedBanners.length > 0 && shouldShowBanner()) {
            setBanner(sortedBanners[0])
            setIsVisible(true)
            markBannerAsShown()
          }
        }
      } catch (err) {
        console.error("Failed to fetch popup banners:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchBanners()
  }, [storageKey, showInterval])

  const closeBanner = () => {
    setIsVisible(false)
  }

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeBanner()
    }
  }

  const handleBannerClick = () => {
    if (banner?.bannerLink && banner.bannerLink !== "EMPTY") {
      let url = banner.bannerLink
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = `https://${url}`
      }
      window.open(url, "_blank")
      updatePopupBannerClick();
    }
  }

  useEffect(() => {
    if (isVisible) {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          closeBanner()
        }
      }

      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"

      return () => {
        document.removeEventListener("keydown", handleEscape)
        document.body.style.overflow = "unset"
      }
    }
  }, [isVisible])

  const getImageUrl = (bannerId: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${bannerId}`
  }

  if (loading || !isVisible || !banner) {
    return null
  }

  const hasImage = banner.bannerPath !== "EMPTY"
  const hasLink = banner.bannerLink && banner.bannerLink !== "EMPTY"

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleOverlayClick(e as any)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="presentation"
    >
      {/* Modal Content */}
      <div
        className="relative max-w-[75vw] max-h-[75vh] bg-white rounded-lg shadow-lg overflow-hidden animate-in zoom-in-95 duration-300"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-banner-title"
        tabIndex={-1}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            closeBanner()
          }}
          className="absolute top-4 right-4 z-20 p-2 bg-white/20 hover:bg-white/40 text-white backdrop-blur-md rounded-full transition-all duration-300 border border-white/30 shadow-lg cursor-pointer"
          aria-label="Close popup banner"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Container */}
        {hasLink ? (
          <button
            type="button"
            className="relative cursor-pointer border-0 bg-transparent p-0 w-full"
            onClick={handleBannerClick}
            aria-label={`Open ${banner.bannerName} link`}
          >
            {hasImage ? (
              <>
                <img
                  src={getImageUrl(banner.bannerPath)}
                  alt={banner.bannerName}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
                <h2 id="popup-banner-title" className="sr-only">{banner.bannerName}</h2>
              </>
            ) : (
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center rounded-lg">
                <span className="text-gray-500 text-lg font-medium">No image available</span>
              </div>
            )}
          </button>
        ) : (
          <div className="relative">
            {hasImage ? (
              <>
                <img
                  src={getImageUrl(banner.bannerPath)}
                  alt={banner.bannerName}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
                <h2 id="popup-banner-title" className="sr-only">{banner.bannerName}</h2>
              </>
            ) : (
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center rounded-lg">
                <span className="text-gray-500 text-lg font-medium">No image available</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}