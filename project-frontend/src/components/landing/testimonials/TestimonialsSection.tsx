'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  useTheme,
  alpha,
  IconButton,
} from '@mui/material'
import { motion, useInView } from 'framer-motion'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import StarIcon from '@mui/icons-material/Star'
import FormatQuoteIcon from '@mui/icons-material/FormatQuote'

export default function TestimonialsSection() {
  const theme = useTheme()
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.1 })
  const [isClient, setIsClient] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const testimonials = [
    {
      id: 1,
      name: 'Alexander Chen',
      role: 'Real Estate Investor',
      avatar: 'AC',
      company: 'Chen Properties Group',
      content: 'This platform has transformed how I identify and acquire premium properties. The AI-powered search and market analytics give me a significant competitive advantage in the luxury real estate market.',
      rating: 5,
      property: 'Manhattan Penthouse',
    },
    {
      id: 2,
      name: 'Sophia Rodriguez',
      role: 'Property Developer',
      avatar: 'SR',
      company: 'Rodriguez Developments',
      content: 'The quality of properties and the level of service are exceptional. Every investment made through this platform has exceeded expectations, with ROI consistently above market averages.',
      rating: 5,
      property: 'Beverly Hills Estate',
    },
    {
      id: 3,
      name: 'Marcus Williams',
      role: 'Private Equity',
      avatar: 'MW',
      company: 'Williams Capital Partners',
      content: 'As an institutional investor, I need reliable data and exclusive opportunities. This platform delivers both, with verified properties and comprehensive market insights that inform our investment strategy.',
      rating: 5,
      property: 'Miami Beachfront Portfolio',
    },
  ]

  const statistics = [
    { value: '$2.5B+', label: 'Property Transactions' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '15+', label: 'Years of Excellence' },
    { value: '50+', label: 'Global Markets' },
  ]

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

  const testimonialVariants = {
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

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext()
    }, 5000)
    return () => clearInterval(timer)
  }, [activeIndex])

  return (
    <Box
      ref={containerRef}
      sx={{
        py: { xs: 12, md: 20 },
        background: `linear-gradient(180deg, ${theme.palette.grey[50]} 0%, ${theme.palette.background.default} 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.secondary.main, 0.2)}, transparent)`,
        }}
      />

      <Container maxWidth="xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <Box sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="overline"
                component="div"
                sx={{
                  color: theme.palette.secondary.main,
                  fontSize: '1rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  mb: 2,
                }}
              >
                Client Success Stories
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                component="h2"
                sx={{
                  mb: 4,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 300,
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #666666 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                What Our Clients Say
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  color: theme.palette.text.secondary,
                  maxWidth: 600,
                  mx: 'auto',
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                Join thousands of satisfied clients who have transformed their real estate
                investment strategy with our platform.
              </Typography>
            </motion.div>
          </Box>

          {/* Testimonials Carousel */}
          <Box sx={{ mb: 12, position: 'relative' }}>
            <motion.div variants={testimonialVariants}>
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: 4,
                  boxShadow: '0 30px 80px rgba(26, 26, 26, 0.12)',
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                <CardContent sx={{ p: { xs: 4, md: 8 } }}>
                  {/* Quote icon */}
                  <motion.div
                    style={{
                      position: 'absolute',
                      top: -20,
                      left: 40,
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: theme.palette.secondary.main,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <FormatQuoteIcon sx={{ fontSize: 30 }} />
                  </motion.div>

                  <Box sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 4,
                    alignItems: 'center'
                  }}>
                    <Box sx={{
                      flex: { xs: '0 0 100%', md: '0 0 calc(66.667% - 16px)' },
                      maxWidth: { xs: '100%', md: 'calc(66.667% - 16px)' }
                    }}>
                      <Typography
                        variant="h5"
                        component="blockquote"
                        sx={{
                          mb: 3,
                          fontSize: { xs: '1.25rem', md: '1.5rem' },
                          fontWeight: 300,
                          lineHeight: 1.6,
                          fontStyle: 'italic',
                          color: theme.palette.text.primary,
                        }}
                      >
                        "{testimonials[activeIndex].content}"
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        {[...Array(testimonials[activeIndex].rating)].map((_, index) => (
                          <StarIcon
                            key={index}
                            sx={{
                              fontSize: 20,
                              color: theme.palette.secondary.main,
                            }}
                          />
                        ))}
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: theme.palette.text.secondary,
                          fontSize: '1rem',
                        }}
                      >
                        Property: {testimonials[activeIndex].property}
                      </Typography>
                    </Box>

                    <Box sx={{
                      flex: { xs: '0 0 100%', md: '0 0 calc(33.333% - 16px)' },
                      maxWidth: { xs: '100%', md: 'calc(33.333% - 16px)' }
                    }}>
                      <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                        <Avatar
                          sx={{
                            width: 80,
                            height: 80,
                            mb: 2,
                            mx: { xs: 'auto', md: 'inherit' },
                            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                            color: 'white',
                            fontSize: '1.5rem',
                            fontWeight: 500,
                          }}
                        >
                          {testimonials[activeIndex].avatar}
                        </Avatar>

                        <Typography
                          variant="h6"
                          component="div"
                          sx={{
                            fontWeight: 500,
                            color: theme.palette.primary.main,
                            mb: 0.5,
                          }}
                        >
                          {testimonials[activeIndex].name}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{ color: theme.palette.text.secondary, mb: 0.5 }}
                        >
                          {testimonials[activeIndex].role}
                        </Typography>

                        <Typography
                          variant="caption"
                          sx={{
                            color: theme.palette.text.secondary,
                            fontStyle: 'italic',
                          }}
                        >
                          {testimonials[activeIndex].company}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>

            {/* Navigation arrows */}
            <IconButton
              onClick={handlePrev}
              sx={{
                position: 'absolute',
                left: { xs: -20, md: -40 },
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'white',
                boxShadow: '0 8px 32px rgba(26, 26, 26, 0.12)',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                },
                zIndex: 1,
              }}
            >
              <ChevronLeftIcon />
            </IconButton>

            <IconButton
              onClick={handleNext}
              sx={{
                position: 'absolute',
                right: { xs: -20, md: -40 },
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'white',
                boxShadow: '0 8px 32px rgba(26, 26, 26, 0.12)',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                },
                zIndex: 1,
              }}
            >
              <ChevronRightIcon />
            </IconButton>

            {/* Dots indicator */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
              {testimonials.map((_, index) => (
                <motion.div
                  key={index}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: activeIndex === index ? theme.palette.secondary.main : theme.palette.grey[300],
                    cursor: 'pointer',
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </Box>
          </Box>

          {/* Statistics Grid */}
          <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <Box sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 4,
              justifyContent: 'center',
              alignItems: 'center',
              maxWidth: 1000
            }}>
              {statistics.map((stat, index) => (
                <Box sx={{
                  flex: { xs: '0 0 100%', sm: '0 0 calc(50% - 16px)', md: '0 0 calc(25% - 24px)' },
                  maxWidth: { xs: '100%', sm: 'calc(50% - 16px)', md: 'calc(25% - 24px)' }
                }} key={index}>
                <motion.div variants={itemVariants}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 3,
                      borderRadius: 2,
                      background: alpha(theme.palette.background.paper, 0.8),
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${alpha(theme.palette.grey[200], 0.5)}`,
                    }}
                  >
                    <Typography
                      variant="h3"
                      component="div"
                      sx={{
                        fontWeight: 600,
                        color: theme.palette.primary.main,
                        mb: 1,
                        fontSize: { xs: '2rem', md: '2.5rem' },
                      }}
                    >
                      {stat.value}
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
                </motion.div>
              </Box>
                ))}
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  )
}