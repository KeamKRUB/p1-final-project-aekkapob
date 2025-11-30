"use client"
import React from "react"
import { usePathname } from "next/navigation"
import SlideBanner from "@/components/banner/slide-banner"

export default function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  
  const firstLevelRoutes = [
    '/user/house-viewing',
    '/user/project-viewing', 
    // '/user/register-history'
  ]
  
  const shouldShowBanner = firstLevelRoutes.some(route => 
    pathname === route || pathname === route + '/'
  )
  
  return (
    <div className="w-full">
      {shouldShowBanner && <SlideBanner />}
      {children}
    </div>
  )
}