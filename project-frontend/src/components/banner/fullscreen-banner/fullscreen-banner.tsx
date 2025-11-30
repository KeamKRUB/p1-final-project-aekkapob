"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Banner, BannerResponseDTO } from "@/models/dto/banner.dto"
import API from "@/services/api/handler/api"
import { updateFullscreenBannerClick } from "@/app/admin/dashboard/stats/event-logger"

type FullscreenBannerProps = {
  showOncePerDay?: boolean
  showInterval?: number // in milliseconds
  storageKey?: string
  showFullscreen?: boolean
  onBackToHome?: () => void
  onTriggerFullscreen?: () => void
}

export default function FullscreenBanner({
  showOncePerDay = true,
  showInterval = 24 * 60 * 60 * 1000, // 24 hours default
  storageKey = "fullscreen-banner-last-shown",
  showFullscreen = false,
  onBackToHome,
  onTriggerFullscreen
}: FullscreenBannerProps) {
  const [banner, setBanner] = useState<Banner | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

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
        const response = await API.get<BannerResponseDTO>("/banner/getByType/FULLSCREEN")
        
        if (response.data && response.data.success && response.data.banner) {
          const sortedBanners = sortBanners(response.data.banner)
          
          // Select only the first banner after sorting
          if (sortedBanners.length > 0 && shouldShowBanner()) {
            setBanner(sortedBanners[0])
            setIsVisible(true)
            markBannerAsShown()
            
            // Trigger fullscreen view if not already showing
            if (!showFullscreen && onTriggerFullscreen) {
              onTriggerFullscreen()
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch fullscreen banners:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchBanners()
  }, [storageKey, showInterval])

  const goBackHome = () => {
    if (onBackToHome) {
      onBackToHome()
    } else {
      router.push("/")
    }
    setIsVisible(false)
  }

  const handleBannerClick = () => {
    if (banner?.bannerLink && banner.bannerLink !== "EMPTY") {
      let url = banner.bannerLink
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = `https://${url}`
      }
      window.open(url, "_blank")
      updateFullscreenBannerClick();
    }
  }

  const getImageUrl = (bannerId: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"}/images/${bannerId}`
  }

  if (loading || !isVisible || !banner) {
    return null
  }

  const hasImage = banner.bannerPath !== "EMPTY"
  const hasLink = banner.bannerLink && banner.bannerLink !== "EMPTY"

  if (showFullscreen) {
    // Fullscreen page view
    return (
      <div className="fixed inset-0 z-50 bg-black">
        {/* Banner content - covers full screen */}
        {hasLink ? (
          <button
            type="button"
            className="relative w-full h-full cursor-pointer appearance-none border-none p-0 m-0 bg-transparent"
            onClick={handleBannerClick}
            aria-label={banner.bannerName}
          >
            {hasImage ? (
              <img
                src={getImageUrl(banner.bannerPath)}
                alt={banner.bannerName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-white text-2xl">No image available</div>
              </div>
            )}
          </button>
        ) : (
          <div className="relative w-full h-full">
            {hasImage ? (
              <img
                src={getImageUrl(banner.bannerPath)}
                alt={banner.bannerName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-white text-2xl">No image available</div>
              </div>
            )}
          </div>
        )}

        {/* Back to Home button - positioned over the image */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goBackHome()
            }}
            className="px-8 py-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-all duration-300 font-medium text-lg shadow-lg cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  // Trigger fullscreen view
  return (
    <div className="hidden">
      {/* This component will trigger fullscreen view through parent */}
    </div>
  )
}