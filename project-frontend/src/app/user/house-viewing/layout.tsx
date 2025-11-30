"use client"

import React from "react"

export default function HouseViewingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full">
        {/* {customer} */}
        {/* Main nested content */}
        <div className="mt-8">{children}</div>
    </div>
  )
}
