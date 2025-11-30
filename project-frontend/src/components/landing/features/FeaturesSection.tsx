'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  useTheme,
  alpha,
} from '@mui/material'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import SearchIcon from '@mui/icons-material/Search'
import HomeWorkIcon from '@mui/icons-material/HomeWork'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import SecurityIcon from '@mui/icons-material/Security'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'

export default function FeaturesSection() {
  const theme = useTheme()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const isInView = useInView(containerRef, { once: false, amount: 0.1 })
  const [isClient, setIsClient] = useState(false)

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  useEffect(() => {
    setIsClient(true)
  }, [])

  const features = [
    {
      icon: <SearchIcon sx={{ fontSize: 40 }} />,
      title: 'ค้นหาบ้านอัจฉริยะ',
      description: 'ระบบค้นหาที่ทันสมัย ช่วยให้คุณหาบ้านที่ตรงกับความต้องการได้ง่ายๆ',
      color: theme.palette.primary.main,
    },
    {
      icon: <HomeWorkIcon sx={{ fontSize: 40 }} />,
      title: 'บ้านคุณภาพดี',
      description: 'คัดสรรบ้านและคอนโดมิเนียมคุณภาพดีในทำเลทองทั่วประเทศ',
      color: theme.palette.secondary.main,
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      title: 'วิเคราะห์ตลาด',
      description: 'ข้อมูลตลาดแบบเรียลไทม์ ช่วยให้คุณตัดสินใจลงทุนได้อย่างมั่นใจ',
      color: theme.palette.primary.main,
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: 'ธุรกรรมปลอดภัย',
      description: 'ระบบความปลอดภัยระดับธนาคาร ปกป้องข้อมูลและการลงทุนของคุณ',
      color: theme.palette.secondary.main,
    },
    {
      icon: <SupportAgentIcon sx={{ fontSize: 40 }} />,
      title: 'ทีมผู้เชี่ยวชาญ',
      description: 'ทีมงานมืออาชีพพร้อมให้คำปรึกษาและช่วยเหลือคุณตลอดเวลา',
      color: theme.palette.primary.main,
    },
    {
      icon: <VerifiedUserIcon sx={{ fontSize: 40 }} />,
      title: 'ข้อมูลยืนยัน',
      description: 'ทุกโครงการได้รับการตรวจสอบและยืนยันความถูกต้อง',
      color: theme.palette.secondary.main,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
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
    hidden: { opacity: 0, scale: 0.9, y: 30 },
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

  return (
    <Box
      ref={containerRef}
      sx={{
        py: { xs: 12, md: 20 },
        background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.grey[50]} 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(theme.palette.secondary.main, 0.05)} 0%, transparent 70%)`,
          y: isClient ? y : 0,
          opacity: isClient ? opacity : 1,
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.03)} 0%, transparent 70%)`,
          y: isClient ? y : 0,
          opacity: isClient ? opacity : 1,
        }}
      />

      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3, lg: 4 } }}>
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
                คุณสมบัติพิเศษ | Premium Features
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
                }}
              >
                ทำไมต้องเลือกแพลตฟอร์มของเรา
                <br />
                <Typography
                  component="span"
                  sx={{
                    fontSize: { xs: '1.8rem', md: '2.2rem' },
                    fontWeight: 400,
                    opacity: 0.8,
                  }}
                >
                  Why Choose Our Platform
                </Typography>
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
                สัมผัสประสบการณ์อสังหาริมทรัพย์ในอนาคตด้วยเทคโนโลยีชั้นนำ
                <br />
                และบริการที่เหนือกว่าสำหรับลูกค้าที่มีคุณภาพ
              </Typography>
            </motion.div>
          </Box>

          {/* Features Grid */}
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: 'center',
            maxWidth: 1200,
            mx: 'auto'
          }}>
            {features.map((feature, index) => (
              <Box sx={{
                flex: { xs: '0 0 100%', sm: '0 0 calc(50% - 16px)', md: '0 0 calc(33.333% - 16px)' },
                maxWidth: { xs: '100%', sm: 'calc(50% - 16px)', md: 'calc(33.333% - 16px)' },
                display: 'flex',
                justifyContent: 'center'
              }} key={index}>
                <motion.div variants={cardVariants} style={{ width: '100%', maxWidth: '380px' }}>
                  <Card
                    component={motion.div}
                    whileHover={{
                      y: -8,
                      scale: 1.02,
                      transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
                    }}
                    sx={{
                      width: '100%',
                      height: '100%',
                      minHeight: { xs: 196, md: 224 },
                      maxHeight: { xs: 280, md: 294 },
                      display: 'flex',
                      flexDirection: 'column',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: 4,
                      transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                      cursor: 'pointer',
                      '&:hover': {
                        boxShadow: '0 30px 80px rgba(26, 26, 26, 0.12)',
                        background: 'rgba(255, 255, 255, 0.95)',
                      },
                    }}
                  >
                    <CardContent
                    sx={{
                      p: { xs: 2, md: 2 },
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      flexGrow: 1,
                    }}
                  >
                      <Box>
                        <Box
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: alpha(feature.color, 0.1),
                            mb: 2,
                            color: feature.color,
                          }}
                        >
                          <Box sx={{ fontSize: 28 }}>
                            {feature.icon}
                          </Box>
                        </Box>

                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{
                            mb: 1,
                            fontWeight: 500,
                            color: theme.palette.primary.main,
                            fontSize: { xs: '1.2rem', md: '1.3rem' },
                            lineHeight: 1.3,
                          }}
                        >
                          {feature.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.text.secondary,
                            lineHeight: 1.6,
                            fontSize: '1rem',
                            flexGrow: 1,
                          }}
                        >
                          {feature.description}
                        </Typography>
                      </Box>

                      {/* Animated underline */}
                      <motion.div
                        style={{
                          height: 2,
                          background: `linear-gradient(90deg, ${feature.color} 0%, transparent 100%)`,
                          marginTop: 2,
                          scaleX: 0,
                          originX: 0,
                        }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>
            ))}
          </Box>
        </motion.div>
      </Container>
    </Box>
  )
}