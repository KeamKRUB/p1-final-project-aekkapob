"use client"

import React from "react"

type HeroBannerProps = {
  imageUrl?: string
  className?: string
  showTopBar?: boolean
  showBottomBar?: boolean
  barColor?: string
}

/**
 * HeroBanner
 * Simple reusable banner with background image, dark overlay, and top/bottom accent bars.
 */
export default function HeroBanner({
  imageUrl = "/window.svg",
  className,
  showTopBar = true,
  showBottomBar = true,
  barColor = "#8B0A1A",
}: HeroBannerProps) {
  const classes = [
    "relative w-full bg-cover bg-center",
    "h-[260px] md:h-[340px]",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <section
      className={classes}
      style={{ backgroundImage: `url('${imageUrl}')` }}
      aria-label="Hero banner"
    >
      <div className="absolute inset-0 bg-black/30" />
      {/* top/bottom accent bars */}
      {showTopBar && (
        <div
          className="absolute inset-x-0 top-0 h-2"
          style={{ backgroundColor: barColor }}
        />
      )}
      {showBottomBar && (
        <div
          className="absolute inset-x-0 bottom-0 h-2"
          style={{ backgroundColor: barColor }}
        />
      )}
    </section>
  )
}
