import React from "react"
import Breadcrumbs from "@/components/ui/breadcrumbs"

export default function ProjectViewingLayout({
  children,
  customer,
  investor: _investor,
}: {
  children: React.ReactNode
  customer: React.ReactNode
  investor: React.ReactNode
}) {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-6">
          <Breadcrumbs rootLabel="หน้าแรก" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mb-6">
          เลือกโครงการในทำเลที่คุณสนใจ
        </h1>
        {customer}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  )
}