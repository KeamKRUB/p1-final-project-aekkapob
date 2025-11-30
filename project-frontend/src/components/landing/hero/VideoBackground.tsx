'use client'

import { useState, useEffect } from 'react'
import { Box, useTheme, alpha } from '@mui/material'
import { motion } from 'framer-motion'

export default function VideoBackground() {
  const theme = useTheme()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Animated gradient background */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '200%',
          height: '200%',
          background: `linear-gradient(45deg,
            ${alpha('#8c0016', 0.03)} 0%,
            ${alpha('#d4ad37', 0.05)} 25%,
            ${alpha('#8c0016', 0.03)} 50%,
            ${alpha('#d4ad37', 0.05)} 75%,
            ${alpha('#8c0016', 0.03)} 100%)`,
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Floating elements */}
      {isClient && [1, 2, 3, 4, 5].map((index) => (
        <motion.div
          key={index}
          style={{
            position: 'absolute',
            width: 300 + index * 50,
            height: 300 + index * 50,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(index % 2 === 0 ? '#8c0016' : '#d4ad37', 0.02)} 0%, transparent 70%)`,
            left: `${20 * index}%`,
            top: `${15 * index}%`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.5,
          }}
        />
      ))}

      {/* Subtle mesh gradient */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at 20% 50%, ${alpha(
            '#d4ad37',
            0.03
          )} 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${alpha(
            '#8c0016',
            0.02
          )} 0%, transparent 50%)`,
        }}
      />

      {/* Animated lines */}
      {isClient && [1, 2, 3].map((index) => (
        <motion.div
          key={`line-${index}`}
          style={{
            position: 'absolute',
            width: 1,
            height: '100%',
            background: `linear-gradient(180deg, transparent, ${alpha(
              theme.palette.grey[300],
              0.1
            )}, transparent)`,
            left: `${25 + index * 25}%`,
          }}
          animate={{
            opacity: [0, 0.5, 0],
            y: [-100, 100],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 1,
          }}
        />
      ))}
    </Box>
  )
}