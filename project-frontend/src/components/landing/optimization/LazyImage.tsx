'use client'

import { useState, useRef, useEffect } from 'react'
import { Box, useTheme } from '@mui/material'
import { motion } from 'framer-motion'

interface LazyImageProps {
  src: string
  alt: string
  width?: number | string
  height?: number | string
  sx?: any
  placeholder?: string
  animationDuration?: number
}

export default function LazyImage({
  src,
  alt,
  width = '100%',
  height = 'auto',
  sx = {},
  placeholder = '/api/placeholder/400/300',
  animationDuration = 0.6,
}: LazyImageProps) {
  const theme = useTheme()
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before coming into view
      }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleLoad = () => {
    setIsLoaded(true)
  }

  const handleError = () => {
    setHasError(true)
    setIsLoaded(true) // Still mark as loaded to show fallback
  }

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        width,
        height,
        ...sx,
      }}
    >
      {/* Placeholder */}
      {!isLoaded && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: `linear-gradient(90deg, ${theme.palette.grey[100]} 25%, ${theme.palette.grey[200]} 50%, ${theme.palette.grey[100]} 75%)`,
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }}
        />
      )}

      {/* Actual image */}
      {isInView && !hasError && (
        <motion.img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: animationDuration, ease: [0.23, 1, 0.32, 1] }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      {/* Error fallback */}
      {hasError && (
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: theme.palette.grey[100],
            color: theme.palette.text.secondary,
          }}
        >
          <Box sx={{ textAlign: 'center', p: 2 }}>
            <Box
              component="img"
              src={placeholder}
              alt="Placeholder"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.5,
              }}
            />
          </Box>
        </Box>
      )}

      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </Box>
  )
}