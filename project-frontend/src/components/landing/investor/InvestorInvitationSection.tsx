'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Box,
  Container,
  Typography,
  Button,
  useTheme,
  alpha,
  Card,
  CardContent,
  Avatar,
} from '@mui/material'
import { motion, useInView } from 'framer-motion'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import GroupsIcon from '@mui/icons-material/Groups'
import SellIcon from '@mui/icons-material/Sell'
import ConstructionIcon from '@mui/icons-material/Construction'

export default function InvestorInvitationSection() {
  const theme = useTheme()
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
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
    hidden: { opacity: 0, y: 50, scale: 0.95 },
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

  const investmentBenefits = [
    {
      icon: <SellIcon sx={{ fontSize: 40 }} />,
      title: 'ฝากขายบ้าน',
      titleEn: 'List Property for Sale',
      description: 'ลงประกาศขายบ้านของคุณบนแพลตฟอร์มของเรา เข้าถึงผู้ซื้อที่สนใจอสังหาริมทรัพย์คุณภาพ',
      descriptionEn: 'List your property for sale on our platform and reach interested buyers',
    },
    {
      icon: <ConstructionIcon sx={{ fontSize: 40 }} />,
      title: 'ลงทุนเพื่อ Renovate',
      titleEn: 'Invest for Renovation',
      description: 'ค้นหาบ้านที่มีศักยภาพสำหรับการ Renovate ลงทุนเพื่อเพิ่มมูลค่าและผลตอบแทน',
      descriptionEn: 'Find properties with renovation potential and invest to increase value',
    },
    {
      icon: <ConstructionIcon sx={{ fontSize: 40 }} />,
      title: 'เราจะดูแลบ้านให้คุณ',
      titleEn: 'We Manage Your Property',
      description: 'ทีมงานมืออาชีพของเราจะดูแลบ้านที่คุณลงทุน ให้คุณมั่นใจในผลตอบแทนระยะยาว',
      descriptionEn: 'Our professional team manages your invested properties for long-term returns',
    }
  ]

  return (
    <Box
      ref={containerRef}
      sx={{
        py: { xs: 12, md: 16 },
        background: `linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '15%',
          right: '10%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#d4ad37', 0.05)} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '5%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#8c0016', 0.08)} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <motion.div variants={itemVariants}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: `linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)`,
                    boxShadow: '0 8px 32px rgba(140, 0, 22, 0.3)',
                  }}
                >
                  <GroupsIcon sx={{ fontSize: 40, color: 'white' }} />
                </Avatar>
              </Box>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                component="h2"
                sx={{
                  mb: 2,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 300,
                  background: `linear-gradient(135deg, #d4ad37 0%, #ffffff 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1.2,
                }}
              >
                สนใจลงทุน?
              </Typography>
              <Typography
                variant="h4"
                component="h3"
                sx={{
                  mb: 4,
                  fontSize: { xs: '1.8rem', md: '2.2rem' },
                  fontWeight: 400,
                  color: alpha('#ffffff', 0.9),
                  lineHeight: 1.3,
                }}
              >
                Investment Opportunities
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  mb: 6,
                  color: alpha('#ffffff', 0.8),
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 300,
                  lineHeight: 1.6,
                  maxWidth: '800px',
                  mx: 'auto',
                }}
              >
                เข้าร่วมกับผู้ลงทุนมืออาชีพและพันธมิตรด้านอสังหาริมทรัพย์ของเรา
                <br />
                ค้นพบโอกาสการลงทุนที่น่าเชื่อถือและมีศักยภาพสูง
              </Typography>
            </motion.div>
          </Box>

          {/* Investment Benefits Cards */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 4,
              mb: 8,
              justifyContent: 'center'
            }}
          >
            {investmentBenefits.map((benefit, index) => (
              <Box key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
                <motion.div variants={cardVariants}>
                  <Card
                    sx={{
                      height: '320px',
                      width: '100%',
                      maxWidth: '380px',
                      mx: 'auto',
                      background: `rgba(255, 255, 255, 0.03)`,
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${alpha('#d4ad37', 0.2)}`,
                      borderRadius: 3,
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      '&:hover': {
                        background: `rgba(255, 255, 255, 0.06)`,
                        transform: 'translateY(-5px)',
                        boxShadow: `0 20px 40px rgba(212, 173, 55, 0.15)`,
                        border: `1px solid ${alpha('#d4ad37', 0.4)}`,
                      },
                    }}
                  >
                    <CardContent sx={{
                      p: 4,
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      height: '100%'
                    }}>
                      <Box sx={{ color: '#d4ad37', mb: 3 }}>
                        {benefit.icon}
                      </Box>
                      <Typography
                        variant="h5"
                        component="h4"
                        sx={{
                          mb: 1,
                          color: '#ffffff',
                          fontWeight: 500,
                          fontSize: '1.3rem',
                        }}
                      >
                        {benefit.title}
                      </Typography>
                      <Typography
                        variant="subtitle2"
                        component="p"
                        sx={{
                          mb: 3,
                          color: alpha('#d4ad37', 0.9),
                          fontSize: '0.95rem',
                          fontWeight: 400,
                        }}
                      >
                        {benefit.titleEn}
                      </Typography>
                      <Typography
                        variant="body2"
                        component="p"
                        sx={{
                          color: alpha('#ffffff', 0.7),
                          fontSize: '0.95rem',
                          lineHeight: 1.5,
                          flexGrow: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {isClient ? benefit.description : benefit.descriptionEn}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>
            ))}
          </Box>

          {/* Call to Action */}
          <motion.div variants={itemVariants}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant="h5"
                component="p"
                sx={{
                  mb: 4,
                  color: alpha('#ffffff', 0.9),
                  fontSize: { xs: '1.3rem', md: '1.5rem' },
                  fontWeight: 300,
                }}
              >
                มารวมเป็นส่วนหนึ่งของเครือข่ายนักลงทุนที่ประสบความสำเร็จ
                <br />
                <Typography
                  component="span"
                  sx={{
                    color: alpha('#d4ad37', 0.9),
                    fontSize: { xs: '1.1rem', md: '1.2rem' },
                  }}
                >
                  Join our successful investor network today
                </Typography>
              </Typography>

              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  href="/investor"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 6,
                    py: 2.5,
                    fontSize: '1.2rem',
                    borderRadius: 3,
                    background: `linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)`,
                    color: 'white',
                    fontWeight: 500,
                    textDecoration: 'none',
                    boxShadow: '0 8px 32px rgba(140, 0, 22, 0.3)',
                    '&:hover': {
                      background: `linear-gradient(135deg, #6b0011 0%, #b8941f 100%)`,
                      boxShadow: '0 12px 40px rgba(140, 0, 22, 0.4)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  เข้าร่วมเป็นนักลงทุน
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  href="/auth/login"
                  sx={{
                    px: 6,
                    py: 2.5,
                    fontSize: '1.2rem',
                    borderRadius: 3,
                    borderColor: alpha('#d4ad37', 0.6),
                    color: '#d4ad37',
                    fontWeight: 500,
                    textDecoration: 'none',
                    '&:hover': {
                      borderColor: alpha('#d4ad37', 1),
                      backgroundColor: alpha('#d4ad37', 0.05),
                      boxShadow: '0 8px 32px rgba(212, 173, 55, 0.2)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  เป็นสมาชิกอยู่แล้ว? เข้าสู่ระบบ
                </Button>
              </Box>

              <Typography
                variant="caption"
                component="p"
                sx={{
                  mt: 6,
                  color: alpha('#ffffff', 0.6),
                  fontSize: '0.9rem',
                }}
              >
                พร้อมสิทธิประโยชน์พิเศษสำหรับนักลงทุนของเรา | Exclusive benefits for our investors
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  )
}