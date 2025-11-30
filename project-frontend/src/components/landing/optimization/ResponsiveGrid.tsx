'use client'

import { Grid, useTheme, useMediaQuery } from '@mui/material'
import { motion } from 'framer-motion'

interface ResponsiveGridProps {
  children: React.ReactNode
  spacing?: number
  minItemWidth?: number
  sx?: any
}

export default function ResponsiveGrid({
  children,
  spacing = 4,
  minItemWidth = 300,
  sx = {},
}: ResponsiveGridProps) {
  const theme = useTheme()
  const isXs = useMediaQuery(theme.breakpoints.down('sm'))
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md'))
  const isMd = useMediaQuery(theme.breakpoints.between('md', 'lg'))
  const isLg = useMediaQuery(theme.breakpoints.up('lg'))

  // Calculate grid columns based on screen size and minItemWidth
  const getGridColumns = () => {
    if (isXs) return 1
    if (isSm) return Math.min(2, Math.floor((theme.breakpoints.values.sm / minItemWidth)))
    if (isMd) return Math.min(3, Math.floor((theme.breakpoints.values.md / minItemWidth)))
    if (isLg) return Math.min(4, Math.floor((theme.breakpoints.values.lg / minItemWidth)))
    return Math.floor(1200 / minItemWidth) // Default for xl
  }

  const columns = getGridColumns()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
    >
      <Grid
        container
        spacing={spacing}
        sx={{
          // Dynamic grid layout based on available space
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: theme.spacing(spacing),
          [theme.breakpoints.down('sm')]: {
            gridTemplateColumns: '1fr',
            gap: theme.spacing(spacing * 0.75),
          },
          [theme.breakpoints.between('sm', 'md')]: {
            gap: theme.spacing(spacing * 0.875),
          },
          ...sx,
        }}
      >
        {Array.isArray(children) ? (
          children.map((child, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              style={{
                // Ensure each child takes full grid cell
                minWidth: 0,
                minHeight: 0,
              }}
            >
              {child}
            </motion.div>
          ))
        ) : (
          <motion.div variants={itemVariants}>
            {children}
          </motion.div>
        )}
      </Grid>
    </motion.div>
  )
}