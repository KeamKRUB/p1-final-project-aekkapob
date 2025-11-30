"use client"

import React, { useState } from "react"
import FullscreenBanner from "@/components/banner/fullscreen-banner"
import PopupBanner from "@/components/banner/popup-banner"

type BannerWrapperProps = {
  children: React.ReactNode
}

export default function BannerWrapper({ children }: BannerWrapperProps) {
  const [showFullscreenBanner, setShowFullscreenBanner] = useState(false)

  const calculateInterval = (h: number, m: number = 0, s: number = 0) => {
    return (h * 60 * 60 + m * 60 + s) * 1000
  }

  const handleBackToHome = () => {
    setShowFullscreenBanner(false)
  }

  const handleTriggerFullscreen = () => {
    setShowFullscreenBanner(true)
  }

  return (
    <>
      {/* Fullscreen banner - shows as fullscreen page when triggered */}
      <FullscreenBanner 
        showOncePerDay={false}
        showInterval={calculateInterval(1,0,0)} // 1 day
        storageKey="global-fullscreen-banner"
        showFullscreen={showFullscreenBanner}
        onBackToHome={handleBackToHome}
        onTriggerFullscreen={handleTriggerFullscreen}
      />

      {!showFullscreenBanner && (
        <>
          {/* Popup banner */}
          <PopupBanner 
            showOncePerDay={false}
            showInterval={calculateInterval(0,10,0)} // 10 miniutes
            storageKey="global-popup-banner"
          />

          {children}
        </>
      )}
    </>
  )
}