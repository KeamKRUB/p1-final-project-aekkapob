import { useEffect, useState, useCallback } from 'react'

interface PerformanceMetrics {
  loadTime: number
  renderTime: number
  isLowEndDevice: boolean
  prefersReducedMotion: boolean
}

export function usePerformanceOptimization() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    renderTime: 0,
    isLowEndDevice: false,
    prefersReducedMotion: false,
  })

  const [shouldAnimate, setShouldAnimate] = useState(true)
  const [shouldLoadImages, setShouldLoadImages] = useState(true)

  // Check if user prefers reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setShouldAnimate(!mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setShouldAnimate(!e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Detect low-end devices
  useEffect(() => {
    const detectLowEndDevice = () => {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection
      const hardwareConcurrency = navigator.hardwareConcurrency || 4
      const deviceMemory = (navigator as any).deviceMemory || 4

      // Consider it low-end if:
      // - Less than 4 CPU cores
      // - Less than 4GB RAM
      // - Slow connection (if available)
      const isLowEnd =
        hardwareConcurrency < 4 ||
        deviceMemory < 4 ||
        (connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g' || connection.effectiveType === '3g'))

      return isLowEnd
    }

    const isLowEnd = detectLowEndDevice()
    setMetrics(prev => ({ ...prev, isLowEndDevice: isLowEnd }))

    // Disable some features on low-end devices
    if (isLowEnd) {
      setShouldLoadImages(false)
      // Enable lazy loading for images
      // Reduce animation complexity
    }
  }, [])

  // Measure page load time
  useEffect(() => {
    const measureLoadTime = () => {
      if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart
        setMetrics(prev => ({ ...prev, loadTime }))
      }
    }

    if (document.readyState === 'complete') {
      measureLoadTime()
    } else {
      window.addEventListener('load', measureLoadTime)
      return () => window.removeEventListener('load', measureLoadTime)
    }
  }, [])

  // Debounced scroll handler for performance
  const useDebouncedCallback = useCallback((callback: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout
    return (...args: any[]) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => callback(...args), delay)
    }
  }, [])

  // Intersection Observer for lazy loading
  const useIntersectionObserver = useCallback((callback: IntersectionObserverCallback, options?: IntersectionObserverInit) => {
    const observer = new IntersectionObserver(callback, {
      rootMargin: '50px',
      threshold: 0.1,
      ...options,
    })
    return observer
  }, [])

  // Adaptive animation settings based on device capabilities
  const getAnimationSettings = useCallback(() => {
    const baseSettings = {
      duration: 0.6,
      ease: [0.23, 1, 0.32, 1] as const,
    }

    if (metrics.isLowEndDevice) {
      return {
        ...baseSettings,
        duration: 0.3, // Faster animations on low-end devices
      }
    }

    if (!shouldAnimate) {
      return {
        ...baseSettings,
        duration: 0, // No animations if user prefers reduced motion
      }
    }

    return baseSettings
  }, [metrics.isLowEndDevice, shouldAnimate])

  // Progressive image loading
  const shouldLoadImageProgressively = useCallback((priority: 'high' | 'medium' | 'low' = 'medium') => {
    if (!shouldLoadImages) return false

    // Always load high priority images
    if (priority === 'high') return true

    // Load medium priority on decent connections
    if (priority === 'medium' && !metrics.isLowEndDevice) return true

    // Load low priority only on good devices
    if (priority === 'low' && !metrics.isLowEndDevice && shouldAnimate) return true

    return false
  }, [shouldLoadImages, metrics.isLowEndDevice, shouldAnimate])

  return {
    metrics,
    shouldAnimate,
    shouldLoadImages,
    useDebouncedCallback,
    useIntersectionObserver,
    getAnimationSettings,
    shouldLoadImageProgressively,
  }
}

// Utility function for preloading critical resources
export const preloadCriticalResources = (resources: string[]) => {
  resources.forEach(resource => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.href = resource
    link.as = resource.endsWith('.css') ? 'style' : 'script'
    document.head.appendChild(link)
  })
}

// Utility function for prefetching non-critical resources
export const prefetchResources = (resources: string[]) => {
  resources.forEach(resource => {
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.href = resource
    document.head.appendChild(link)
  })
}