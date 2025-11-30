'use client'

import { useState, useEffect, useRef } from 'react'
import { Box, Typography, useTheme, alpha } from '@mui/material'
import { motion, useInView } from 'framer-motion'

interface PropertyStatsProps {
  stats: Array<{
    icon: React.ReactNode
    value: string
    label: string
  }>
}

// Animated number component
interface AnimatedNumberProps {
  value: string
  isInView: boolean
}

function AnimatedNumber({ value, isInView }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0)

  // Extract numeric value from string
  const getNumericValue = (str: string): number => {
    const num = parseInt(str.replace(/\D/g, ''))
    return isNaN(num) ? 0 : num
  }

  const targetValue = getNumericValue(value)
  const suffix = value.includes('%') ? '%' : value.includes('+') ? '+' : ''

  useEffect(() => {
    if (!isInView) {
      setDisplayValue(0)
      return
    }

    const duration = 1000 // 1 seconds
    const steps = 60
    const stepValue = targetValue / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.round(stepValue * step)

      if (step >= steps) {
        setDisplayValue(targetValue)
        clearInterval(timer)
      } else {
        setDisplayValue(current)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, targetValue])

  return (
    <span>
      {displayValue}{suffix}
    </span>
  )
}

export default function PropertyStats({ stats }: PropertyStatsProps) {
  const theme = useTheme()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.5 })

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1] as const,
        staggerChildren: 0.15,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 0.8,
      transition: {
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      exit="exit"
    >
      <Box sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
        justifyContent: 'center'
      }}>
        {stats.map((stat, index) => (
          <Box sx={{
            width: { xs: '100%', sm: '240px' },
            height: { xs: '120px', sm: '120px' },
            maxWidth: { xs: '100%', sm: '240px' }
          }} key={index}>
            <motion.div
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  p: 3,
                  borderRadius: 2,
                  background: alpha(theme.palette.background.paper, 0.8),
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${alpha(theme.palette.grey[200], 0.5)}`,
                  transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 40px rgba(140, 0, 22, 0.08)',
                    background: alpha(theme.palette.background.paper, 0.95),
                  },
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: alpha(theme.palette.secondary.main, 0.1),
                    flexShrink: 0,
                  }}
                >
                  {stat.icon}
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 600,
                      color: theme.palette.primary.main,
                      lineHeight: 1.2,
                      mb: 0.5,
                    }}
                  >
                    <AnimatedNumber value={stat.value} isInView={isInView} />
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: theme.palette.text.secondary,
                      fontWeight: 400,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Box>
        ))}
      </Box>
    </motion.div>
  )
}