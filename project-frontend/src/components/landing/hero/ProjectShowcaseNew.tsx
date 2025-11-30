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
  IconButton,
  Fab,
} from '@mui/material'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useProjectList } from '@/hooks/useProjectList'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import HomeIcon from '@mui/icons-material/Home'
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord'

interface ProjectShowcaseNewProps {
  variants?: any
}

export default function ProjectShowcaseNew({ variants }: ProjectShowcaseNewProps) {
  const theme = useTheme()
  const { data: projectData } = useProjectList()
  const [projects, setProjects] = useState<any[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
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
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  useEffect(() => {
    if (projectData.items && projectData.items.length > 0) {
      setProjects(projectData.items.slice(0, 3))
    }
  }, [projectData])

  // Auto-advance slideshow
  useEffect(() => {
    if (projects.length <= 1 || isPaused) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [projects.length, isPaused])

  const loading = projectData.loading
  const error = projectData.error

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length)
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length)
  }

  const handleDotClick = (index: number) => {
    setCurrentIndex(index)
  }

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
              height: 300,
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
              กำลังโหลดโครงการ...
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

  if (error || projects.length === 0) {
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
              height: 300,
              background: 'linear-gradient(135deg, #d4ad37 0%, #8c0016 100%)',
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
              โครงการแนะนำ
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
                {error || 'ไม่พบโครงการที่แสดง'}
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
              โครงการแนะนำ
            </Typography>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 3, textAlign: 'center' }}>
              สัมผัสประสบการณ์การอยู่อาศัยในโครงการคุณภาพ
            </Typography>
            <Button
              variant="text"
              component={Link}
              href="/user/project-viewing"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                },
                width: '100%',
                mt: 2,
              }}
            >
              ดูโครงการทั้งหมด →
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
        {/* Header with gradient background (gold to red for projects) */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #d4ad37 0%, #8c0016 100%)',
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
            โครงการแนะนำ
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
              Featured Projects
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
              background: 'linear-gradient(45deg, transparent, rgba(140, 0, 22, 0.1), transparent)',
            }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </Box>

        {/* Project slideshow */}
        <CardContent
          sx={{
            p: 3,
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Slideshow container */}
          <Box
            sx={{
              flexGrow: 1,
              position: 'relative',
              minHeight: 320,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AnimatePresence mode="wait">
              {projects.map((project, index) =>
                index === currentIndex ? (
                  <motion.div
                    key={project.projectName}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    style={{
                      width: '100%',
                      position: 'absolute',
                    }}
                  >
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        minHeight: 320,
                        borderRadius: 3,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'all 0.4s ease',
                        '&:hover': {
                          transform: 'scale(1.02)',
                          boxShadow: '0 20px 60px rgba(140, 0, 22, 0.25)',
                        },
                      }}
                      onClick={() => window.open(project.projectLink, '_blank')}
                    >
                      {/* Full-frame Background Image */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {project.imageId ? (
                          <img
                            src={`http://localhost:8888/images/${project.imageId}`}
                            alt={project.projectName}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: 'center',
                            }}
                            onError={(e) => {
                              e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDgwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiNGNUY1RjUiLz48cGF0aCBkPSJNMTIwIDgwTDIxMCA0MEwyMTAgMTIwTDEyMCAxNjBMMTIwIDI0MEwyMTAgMjAwTDIxMCAzMjBMMTIwIDM2MFoiIGZpbGw9IiNEQzBEMzciLz48cmVjdCB4PSIzMjAiIHk9IjExNCIgd2lkdGg9IjEyMCIgaGVpZ2h0PSI5MCIgZmlsbD0iIzhDMDAxNiIvPjxyZWN0IHg9IjUyMCIgeT0iMTgwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iI0QwMEQzNyIvPjwvc3ZnPg==';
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
                              background: 'linear-gradient(135deg, #d4ad37 0%, #8c0016 100%)',
                            }}
                          >
                            <HomeIcon sx={{ fontSize: 120, color: 'white' }} />
                          </Box>
                        )}
                      </Box>

                      {/* Dark overlay gradient for better text readability */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)',
                        }}
                      />

                      {/* Content overlay positioned in front */}
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          p: 4,
                          textAlign: 'center',
                          zIndex: 2,
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2, duration: 0.6 }}
                        >
                          <Typography
                            variant="h4"
                            component="h2"
                            sx={{
                              fontWeight: 600,
                              color: '#d4ad37',
                              mb: 1.5,
                              fontSize: '1.5rem',
                              lineHeight: 1.3,
                            }}
                          >
                            {project.projectName}
                          </Typography>

                          <Typography
                            variant="h6"
                            sx={{
                              color: 'rgba(255, 255, 255, 0.95)',
                              fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
                              fontWeight: 400,
                              mb: 2.5,
                              textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
                              lineHeight: 1.5,
                            }}
                          >
                            คลิกเพื่อดูบ้านในโครงการนี้
                          </Typography>

                          <Box
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 1,
                              backgroundColor: 'rgba(255, 255, 255, 0.15)',
                              backdropFilter: 'blur(10px)',
                              py: 1,
                              px: 2.5,
                              borderRadius: 2,
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                            }}
                          >
                            <LocationOnIcon sx={{ fontSize: 20, color: 'white' }} />
                            <Typography
                              variant="body1"
                              sx={{
                                color: 'white',
                                fontSize: '1rem',
                                fontWeight: 500,
                                textShadow: '1px 1px 3px rgba(0,0,0,0.6)',
                              }}
                            >
                              ดูทำเลทั้งหมด
                            </Typography>
                          </Box>
                        </motion.div>
                      </Box>

                      {/* Hover overlay effect */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'linear-gradient(45deg, rgba(140, 0, 22, 0.2), rgba(212, 173, 55, 0.2))',
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                          '&:hover': {
                            opacity: 1,
                          },
                        }}
                      />
                    </Box>
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>

            {/* Navigation arrows */}
            {projects.length > 1 && (
              <>
                <IconButton
                  onClick={handlePrevious}
                  sx={{
                    position: 'absolute',
                    left: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                    color: theme.palette.primary.main,
                    width: 56,
                    height: 56,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 1)',
                      transform: 'translateY(-50%) scale(1.1)',
                      boxShadow: '0 12px 32px rgba(0,0,0,0.35)',
                    },
                    zIndex: 3,
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  <NavigateBeforeIcon sx={{ fontSize: 32 }} />
                </IconButton>

                <IconButton
                  onClick={handleNext}
                  sx={{
                    position: 'absolute',
                    right: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                    color: theme.palette.primary.main,
                    width: 56,
                    height: 56,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 1)',
                      transform: 'translateY(-50%) scale(1.1)',
                      boxShadow: '0 12px 32px rgba(0,0,0,0.35)',
                    },
                    zIndex: 3,
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  <NavigateNextIcon sx={{ fontSize: 32 }} />
                </IconButton>
              </>
            )}
          </Box>

          {/* Dots indicator */}
          {projects.length > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mb: 2 }}>
              {projects.map((_, index) => (
                <Fab
                  key={index}
                  size="small"
                  onClick={() => handleDotClick(index)}
                  sx={{
                    width: 14,
                    height: 14,
                    minHeight: 14,
                    backgroundColor: index === currentIndex
                      ? 'rgba(255, 255, 255, 0.9)'
                      : 'rgba(255, 255, 255, 0.4)',
                    backdropFilter: 'blur(10px)',
                    color: index === currentIndex
                      ? theme.palette.primary.main
                      : 'transparent',
                    boxShadow: index === currentIndex
                      ? '0 4px 16px rgba(0,0,0,0.3)'
                      : '0 2px 8px rgba(0,0,0,0.2)',
                    border: index === currentIndex
                      ? '2px solid rgba(255, 255, 255, 0.5)'
                      : '1px solid rgba(255, 255, 255, 0.3)',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 1)',
                      transform: 'scale(1.25)',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <FiberManualRecordIcon sx={{ fontSize: 8 }} />
                </Fab>
              ))}
            </Box>
          )}

          <Button
            variant="text"
            component={Link}
            href="/user/project-viewing"
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 500,
              '&:hover': {
                backgroundColor: alpha(theme.palette.primary.main, 0.04),
              },
              width: '100%',
              mt: 1,
            }}
          >
            ดูโครงการทั้งหมด →
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}