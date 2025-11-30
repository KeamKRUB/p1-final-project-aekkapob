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
} from '@mui/material'
import { motion, useInView } from 'framer-motion'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function CTASection() {
  const _theme = useTheme()
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })
  const [_isClient, setIsClient] = useState(false)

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

  return (
    <Box
      ref={containerRef}
      sx={{
        py: { xs: 12, md: 20 },
        background: `linear-gradient(135deg, #8c0016 0%, #d4ad37 50%, #6b0011 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#d4ad37', 0.1)} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#8c0016', 0.08)} 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      <Container maxWidth="md">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <Box sx={{ textAlign: 'center' }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                component="h2"
                sx={{
                  mb: 3,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 300,
                  color: 'white',
                  lineHeight: 1.2,
                }}
              >
                ค้นหาบ้านในฝันของคุณ?
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  mb: 6,
                  color: alpha('#ffffff', 0.9),
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                เข้าร่วมกับผู้ลงทุนและเจ้าของบ้านที่ประสบความสำเร็จหลายพันคน
                <br />
                ที่ได้ค้นพบบ้านที่เหมาะสมกับพวกเขาผ่านแพลตฟอร์มของเรา
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  href="/user/house-viewing"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 8,
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#8c0016',
                    fontWeight: 500,
                    textDecoration: 'none',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 1)',
                      boxShadow: '0 8px 32px rgba(255, 255, 255, 0.3)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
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
                    px: 5,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 8,
                    borderColor: 'rgba(255, 255, 255, 0.6)',
                    color: 'white',
                    fontWeight: 500,
                    textDecoration: 'none',
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 1)',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      boxShadow: '0 8px 32px rgba(255, 255, 255, 0.15)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  สมัครสมาชิก
                </Button>
              </Box>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="caption"
                component="p"
                sx={{
                  mt: 6,
                  color: alpha('#ffffff', 0.7),
                  fontSize: '0.9rem',
                }}
              >
                Looking for investment opportunities? Join us today!
              </Typography>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  )
}