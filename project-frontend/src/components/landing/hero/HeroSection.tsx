'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Box,
  Container,
  Typography,
  Button,
  useTheme,
  alpha,
} from '@mui/material'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import HomeIcon from '@mui/icons-material/Home'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import VideoBackground from './VideoBackground'
import PropertyStats from './PropertyStats'
import HouseShowcase from './HouseShowcase'
import ProjectShowcaseNew from './ProjectShowcaseNew'

export default function HeroSection() {
  const theme = useTheme()
  const { scrollY } = useScroll()
  const [isClient, setIsClient] = useState(false)

  // Parallax effects
  const yTitle = useSpring(useTransform(scrollY, [0, 1000], [0, 300]))
  const ySubtitle = useSpring(useTransform(scrollY, [0, 1000], [0, 200]))
  const opacity = useSpring(useTransform(scrollY, [0, 300], [1, 0]))

  useEffect(() => {
    setIsClient(true)
  }, [])

  const stats = [
    {
      icon: <HomeIcon sx={{ fontSize: 32, color: theme.palette.secondary.main }} />,
      value: '100+',
      label: 'บ้านว่าง',
    },
    {
      icon: <LocationOnIcon sx={{ fontSize: 32, color: theme.palette.secondary.main }} />,
      value: '20+',
      label: 'ทำเลทอง',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 32, color: theme.palette.secondary.main }} />,
      value: '98%',
      label: 'ความพึงพอใจ',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #fafafa 0%, #f0f0f0 100%)',
        pt: { xs: 8, sm: 9 }, // Account for fixed navbar
      }}
    >
      {/* Video Background */}
      <VideoBackground />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.9)} 0%, ${alpha(
            theme.palette.background.default,
            0.7
          )} 100%)`,
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          py: { xs: 4, md: 6 },
          px: { xs: 2, md: 3 },
          width: '100%',
          maxWidth: '1400px',
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isClient ? 'visible' : 'hidden'}
        >
          <Box
            sx={{
              minHeight: { xs: 'auto', md: '70vh' },
              display: 'flex',
              flexDirection: 'column',
              textAlign: 'center',
              gap: 4,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Hero Title and Description */}
            <Box sx={{ mb: { xs: 2, md: 3 } }}>
              <motion.div style={{ y: isClient ? yTitle : 0, opacity: isClient ? opacity : 1 }}>
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
                    fontWeight: 300,
                    lineHeight: 1.2,
                    mb: 3,
                    textAlign: 'center',
                  }}
                >
                  ค้นหาบ้านในฝันของคุณ
                  <br />
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 400,
                      fontSize: { xs: '2rem', md: '2.8rem', lg: '3.2rem' },
                      display: { xs: 'block', md: 'inline' },
                    }}
                  >
                    Find Your Dream Home
                  </Box>
                </Typography>
              </motion.div>

              <motion.div style={{ y: isClient ? ySubtitle : 0, opacity: isClient ? opacity : 1 }}>
                <Typography
                  variant="h5"
                  component="p"
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 4,
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    fontWeight: 300,
                    lineHeight: 1.6,
                    textAlign: 'center',
                  }}
                >
                  สัมผัสประสบการณ์การอยู่อาศัยที่ลงตัวกับคอลเลกชันบ้านและคอนโดพรีเมียม
                  <br />
                  ในทำเลที่ดีที่สุดที่เหมาะกับคุณ
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 0, justifyContent: 'center' }}>
                  <Button
                    variant="contained"
                    size="large"
                    component={Link}
                    href="/user/house-viewing"
                    sx={{
                      '&:hover': {
                        transform: 'translateY(-1px)',
                      },
                      transition: 'transform 0.2s ease',
                    }}
                  >
                    ดูบ้านว่าง
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={Link}
                    href="/auth/register"
                    sx={{
                      '&:hover': {
                        transform: 'translateY(-1px)',
                      },
                      transition: 'transform 0.2s ease',
                    }}
                  >
                    ลงทะเบียน
                  </Button>
                </Box>
              </motion.div>
            </Box>

            {/* Stats Section */}
            <Box sx={{ mb: { xs: 1, md: 2 } }}>
              <motion.div variants={itemVariants}>
                <PropertyStats stats={stats} />
              </motion.div>
            </Box>

            {/* Side-by-side Showcases Row */}
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 4,
                justifyContent: 'center',
                alignItems: 'stretch',
                maxWidth: 1200,
                mx: 'auto',
                width: '100%'
              }}
            >
              {/* Project Showcase - Left */}
              <Box
                sx={{
                  flex: { xs: '0 0 100%', md: '0 0 calc(50% - 16px)' },
                  maxWidth: { xs: '100%', md: 'calc(50% - 16px)' },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'stretch',
                }}
              >
                <ProjectShowcaseNew variants={cardVariants} />
              </Box>

              {/* House Showcase - Right */}
              <Box
                sx={{
                  flex: { xs: '0 0 100%', md: '0 0 calc(50% - 16px)' },
                  maxWidth: { xs: '100%', md: 'calc(50% - 16px)' },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'stretch',
                }}
              >
                <HouseShowcase variants={cardVariants} />
              </Box>
            </Box>
          </Box>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          x: '-50%',
          zIndex: 2,
        }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <KeyboardArrowDownIcon
          sx={{
            fontSize: 40,
            color: theme.palette.text.secondary,
            opacity: 0.6,
          }}
        />
      </motion.div>
    </Box>
  )
}