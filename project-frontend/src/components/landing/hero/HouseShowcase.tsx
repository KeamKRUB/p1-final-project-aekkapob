'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme,
  alpha,
  Skeleton,
  Button,
} from '@mui/material'
import { motion, useInView } from 'framer-motion'
import HomeIcon from '@mui/icons-material/Home'
import { fetchHouses } from '@/services/api/user/houses/list-house/api'
import type { HouseSummary } from '@/models/dto/house'

interface HouseShowcaseProps {
  variants?: any
}

export default function HouseShowcase({ variants }: HouseShowcaseProps) {
  const theme = useTheme()
  const [houses, setHouses] = useState<HouseSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1] as const,
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  useEffect(() => {
    const fetchHouseData = async () => {
      try {
        setLoading(true)
        const response = await fetchHouses({
          page: 1,
          pageSize: 4,
        })
        setHouses(response.items || [])
        setError(null)
      } catch (err) {
        console.error('Failed to fetch houses:', err)
        setError('ไม่สามารถโหลดบ้านได้')
      } finally {
        setLoading(false)
      }
    }

    fetchHouseData()
  }, [])

  
  if (loading) {
    return (
      <motion.div variants={variants} style={{ width: '100%' }}>
        <Card
          sx={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(140, 0, 22, 0.12)',
          }}
        >
          <Box
            sx={{
              height: 400,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Skeleton variant="rectangular" width="100%" height="100%" />
            <Typography
              variant="h6"
              sx={{
                position: 'absolute',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 300,
                textAlign: 'center',
                px: 3,
              }}
            >
              กำลังโหลดบ้าน...
            </Typography>
          </Box>
          <CardContent sx={{ p: 4 }}>
            <Skeleton variant="text" width="80%" height={32} sx={{ mb: 2 }} />
            <Skeleton variant="text" width="100%" height={20} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="100%" height={20} />
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  if (error || houses.length === 0) {
    return (
      <motion.div variants={variants} style={{ width: '100%' }}>
        <Card
          sx={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(140, 0, 22, 0.12)',
          }}
        >
          <Box
            sx={{
              height: 400,
              background: 'linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 300,
                textAlign: 'center',
                px: 3,
              }}
            >
              บ้านแนะนำ
              <br />
              <Box
                component="span"
                sx={{
                  fontSize: '1rem',
                  opacity: 0.9,
                  display: 'block',
                  mt: 1,
                }}
              >
                {error || 'ไม่พบบ้านที่แสดง'}
              </Box>
            </Typography>

            {/* Animated gradient overlay */}
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, transparent, rgba(212, 175, 55, 0.1), transparent)',
              }}
              animate={{ x: ['-100%', '100%'] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </Box>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 500, textAlign: 'center' }}>
              บ้านแนะนำ
            </Typography>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 3, textAlign: 'center' }}>
              สัมผัสประสบการณ์การอยู่อาศัยระดับไฮลักซ์ซ์
            </Typography>
            <Button
              variant="text"
              component={Link}
              href="/user/house-viewing"
              sx={{
                color: theme.palette.secondary.main,
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: alpha(theme.palette.secondary.main, 0.04),
                },
                width: '100%',
                mt: 2,
              }}
            >
              ดูบ้านทั้งหมด →
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div variants={variants} style={{ width: '100%' }}>
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: 4,
          overflow: 'hidden',
          boxShadow: '0 30px 80px rgba(140, 0, 22, 0.12)',
          height: '600px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header with gradient background */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            py: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 300,
              textAlign: 'center',
              px: 3,
            }}
          >
            บ้านแนะนำ
            <br />
            <Box
              component="span"
              sx={{
                fontSize: '1rem',
                opacity: 0.9,
                display: 'block',
                mt: 1,
              }}
            >
              Featured Homes
            </Box>
          </Typography>

          {/* Animated gradient overlay */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, transparent, rgba(212, 175, 55, 0.1), transparent)',
            }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </Box>

        {/* House Grid */}
        <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 2,
              flexGrow: 1,
            }}
          >
            {houses.slice(0, 4).map((house, index) => (
              <Box
                key={house.houseId}
                component={motion.div}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                sx={{
                  aspectRatio: '4/3',
                  borderRadius: 2,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  background: alpha(theme.palette.grey[300], 0.2),
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 8px 24px rgba(140, 0, 22, 0.2)',
                    zIndex: 1,
                  },
                }}
                onClick={() => window.open(`/user/house-viewing/${house.houseId}`, '_blank')}
              >
                {house.imageId && house.imageId.length > 0 ? (
                  <img
                    src={`http://localhost:8888/images/${house.imageId[0]}`}
                    alt={house.projectName || house.houseName || `บ้าน ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyNSIgdmlld0JveD0iMCAwIDMwMCAyMjUiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIyMjUiIGZpbGw9IiNGNUY1RjUiLz48cGF0aCBkPSJNNzUgMTAwTDEyNSA1MEwxNzUgMTAwTDE3NSAxNTBMMTI1IDIwMEw3NSAxNTBaIiBmaWxsPSIjQ0NDQ0NDIi8+PHJlY3QgeD0iMTEyIiB5PSI4Ny41IiB3aWR0aD0iMjYiIGhlaWdodD0iMjUiIGZpbGw9IiM4QzAwMTYiLz48L3N2Zz4=';
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)',
                    }}
                  >
                    <HomeIcon sx={{ fontSize: 48, color: 'white' }} />
                  </Box>
                )}

                {/* Hover overlay */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    '&:hover': {
                      opacity: 1,
                    },
                  }}
                />
              </Box>
            ))}
          </Box>

          <Button
            variant="text"
            component={Link}
            href="/user/house-viewing"
            sx={{
              color: theme.palette.secondary.main,
              fontWeight: 500,
              '&:hover': {
                backgroundColor: alpha(theme.palette.secondary.main, 0.04),
              },
              width: '100%',
              mt: 2,
            }}
          >
            ดูบ้านทั้งหมด →
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}