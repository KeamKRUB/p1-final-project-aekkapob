"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import React from "react"

function toTitle(segment: string) {
  if (!segment) return segment
  const decoded = decodeURIComponent(segment.replace(/-/g, " "))
  return decoded.charAt(0).toUpperCase() + decoded.slice(1)
}

export default function Breadcrumbs({
  rootLabel = "หน้าแรก",
  omitRoot = false,
}: {
  rootLabel?: string
  omitRoot?: boolean
}) {
  const pathname = usePathname()
  const segments = React.useMemo(
    () => (pathname || "/").split("/").filter(Boolean),
    [pathname]
  )

  const trail = React.useMemo(() => {
    const acc: { href: string; label: string }[] = []
    let href = ""
    for (const seg of segments) {
      href += `/${seg}`
      acc.push({ href, label: toTitle(seg) })
    }
    return acc
  }, [segments])

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-2">
        {!omitRoot && (
          <li>
            <Link
              href="/"
              className="hover:text-gray-700 transition-colors"
            >
              {rootLabel}
            </Link>
          </li>
        )}
        {trail.map((item, idx) => (
          <React.Fragment key={item.href}>
            <li aria-hidden className="text-gray-400">/</li>
            {idx < trail.length - 1 ? (
              <li>
                <Link
                  href={item.href}
                  className="hover:text-gray-700 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ) : (
              <li className="text-gray-900 font-medium">{item.label}</li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  )
}
