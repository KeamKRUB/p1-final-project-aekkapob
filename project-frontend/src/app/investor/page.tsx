'use client'

import { Container, Typography, Box, Button, Paper, useTheme, Card, CardContent } from '@mui/material'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import HomeIcon from '@mui/icons-material/Home'
import ConstructionIcon from '@mui/icons-material/Construction'
import HandshakeIcon from '@mui/icons-material/Handshake'
import SellIcon from '@mui/icons-material/Sell'
import FindInPageIcon from '@mui/icons-material/FindInPage'

export default function InvestorPage() {
  const theme = useTheme()
  const router = useRouter()
  const { isAuthenticated, hasRole, isLoading } = useAuth()

  // If user is logged in and has INVESTOR role, show hero section
  if (isAuthenticated && hasRole('INVESTOR') && !isLoading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decorative elements */}
        <Box
          component={motion.div}
          sx={{
            position: 'absolute',
            top: '10%',
            right: '5%',
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${theme.palette.secondary.main}20 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  mb: 3,
                  fontWeight: 300,
                  background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  letterSpacing: '0.02em',
                }}
              >
                ยินดีต้อนรับนักลงทุน
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 4,
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 400,
                  maxWidth: '800px',
                  mx: 'auto',
                  lineHeight: 1.6,
                }}
              >
                เลือกบริการที่คุณต้องการดำเนินการ
              </Typography>
            </Box>

            {/* Hero 2 Column */}
            <Container maxWidth="md">
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 4,
                  mb: 8,
                  justifyContent: 'center'
                }}
              >
                {/* Left Column - ฝากขายบ้าน */}
                <Box sx={{ flex: { xs: '1', sm: '0 0 auto' }, width: { xs: '100%', sm: 'auto' } }}>
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <Paper
                      sx={{
                        p: { xs: 4, md: 5 },
                        height: { xs: 'auto', sm: '480px' },
                        width: '100%',
                        maxWidth: { sm: '340px', md: '380px' },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: 3,
                        textAlign: 'center',
                        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                        '&:hover': {
                          transform: 'translateY(-12px)',
                          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
                        },
                      }}
                    >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mb: 3,
                        color: theme.palette.secondary.main,
                      }}
                    >
                      <SellIcon sx={{ fontSize: 64 }} />
                    </Box>
                    <Typography
                      variant="h4"
                      component="h2"
                      sx={{
                        mb: 3,
                        fontWeight: 500,
                        color: theme.palette.primary.main,
                      }}
                    >
                      ฝากขายบ้านกับเรา
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        mb: 4,
                        color: 'text.secondary',
                        lineHeight: 1.6,
                      }}
                    >
                      ลงประกาศขายบ้านของคุณบนแพลตฟอร์มของเรา
                      <br />
                      เข้าถึงผู้ซื้อที่สนใจอสังหาริมทรัพย์คุณภาพ
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => router.push('/investor/houses-management')}
                      sx={{
                        px: 4,
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        '&:hover': {
                          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                          transform: 'translateY(-2px)',
                          boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
                        },
                        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                      }}
                    >
                      เริ่มขายบ้าน
                    </Button>
                  </Paper>
                </motion.div>
              </Box>

              {/* Right Column - ดูบ้านเพื่อ Renovate */}
              <Box sx={{ flex: { xs: '1', sm: '0 0 auto' }, width: { xs: '100%', sm: 'auto' } }}>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <Paper
                    sx={{
                      p: { xs: 4, md: 5 },
                      height: { xs: 'auto', sm: '480px' },
                      width: '100%',
                      maxWidth: { sm: '340px', md: '380px' },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: 3,
                      textAlign: 'center',
                      transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                      '&:hover': {
                        transform: 'translateY(-12px)',
                        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mb: 3,
                        color: theme.palette.secondary.main,
                      }}
                    >
                      <FindInPageIcon sx={{ fontSize: 64 }} />
                    </Box>
                    <Typography
                      variant="h4"
                      component="h2"
                      sx={{
                        mb: 3,
                        fontWeight: 500,
                        color: theme.palette.primary.main,
                      }}
                    >
                      ดูบ้านเพื่อ Renovate
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        mb: 4,
                        color: 'text.secondary',
                        lineHeight: 1.6,
                      }}
                    >
                      ค้นหาบ้านที่มีศักยภาพสำหรับการ Renovate
                      <br />
                      ลงทุนเพื่อเพิ่มมูลค่าและผลตอบแทน
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => {
                        // Create filter for รีโนเวท using correct DropdownFilterDTO structure
                        const renovateFilter = {
                          'ประเภทบ้าน (รีโนเวท)': {
                            selectedChoice: 'รีโนเวท'
                          }
                        };
                        const serializedFilter = encodeURIComponent(JSON.stringify(renovateFilter));
                        router.push(`/user/house-viewing?filter=${serializedFilter}`);
                      }}
                      sx={{
                        px: 4,
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        '&:hover': {
                          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                          transform: 'translateY(-2px)',
                          boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
                        },
                        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                      }}
                    >
                      ค้นหาบ้าน
                    </Button>
                  </Paper>
                </motion.div>
              </Box>
            </Box>
            </Container>
          </motion.div>
        </Container>
      </Box>
    )
  }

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  const benefits = [
    {
      icon: <HomeIcon />,
      title: 'ฝากขายบ้าน',
      description: 'เข้าร่วมเป็นพันธมิตรกับเราเพื่อฝากขายบ้านของคุณผ่านแพลตฟอร์มที่เชื่อถือได้'
    },
    {
      icon: <ConstructionIcon />,
      title: 'ลงทุน Renovate',
      description: 'ร่วมลงทุนในการปรับปรุงบ้านเพื่อเพิ่มมูลค่าและผลตอบแทนจากการขาย'
    },
    {
      icon: <TrendingUpIcon />,
      title: 'โอกาสในการลงทุน',
      description: 'เข้าถึงโปรเจกต์อสังหาริมทรัพย์ที่มีศักยภาพสูงพร้อมการวิเคราะห์จากผู้เชี่ยวชาญ'
    },
    {
      icon: <HandshakeIcon />,
      title: 'พันธมิตรทางธุรกิจ',
      description: 'สร้างเครือข่ายกับนักลงทุนและผู้เชี่ยวชาญในอุตสาหกรรมอสังหาริมทรัพย์'
    }
  ]

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <Box
        component={motion.div}
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.palette.secondary.main}20 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
          {/* Header Section */}
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  mb: 3,
                  fontWeight: 300,
                  background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  letterSpacing: '0.02em',
                }}
              >
                นักลงทุน
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 4,
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 400,
                  maxWidth: '800px',
                  mx: 'auto',
                  lineHeight: 1.6,
                }}
              >
                สร้างบัญชีนักลงทุนกับเราเพื่อเข้าถึงโอกาสในการฝากขายบ้านและลงทุนเพื่อ Renovate อสังหาริมทรัพย์
              </Typography>
            </motion.div>
          </Box>

          {/* Benefits Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 4,
              mb: 8
            }}
          >
            {benefits.map((benefit, index) => (
              <Box key={index}>
                <motion.div variants={itemVariants}>
                  <Card
                    sx={{
                      height: '100%',
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        background: 'rgba(255, 255, 255, 0.15)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3, textAlign: 'center' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          mb: 2,
                          color: theme.palette.secondary.main,
                        }}
                      >
                        {benefit.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          mb: 2,
                          color: 'white',
                          fontWeight: 500,
                        }}
                      >
                        {benefit.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          lineHeight: 1.6,
                        }}
                      >
                        {benefit.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>
            ))}
          </Box>

          {/* Call to Action Section */}
          <motion.div variants={itemVariants}>
            <Paper
              sx={{
                p: { xs: 4, md: 6 },
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                textAlign: 'center',
                borderRadius: 2,
              }}
            >
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  mb: 3,
                  fontWeight: 500,
                  color: theme.palette.primary.main,
                }}
              >
                เข้าร่วมเป็นพันธมิตรกับเราวันนี้
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 4,
                  color: 'text.secondary',
                  maxWidth: '600px',
                  mx: 'auto',
                  lineHeight: 1.6,
                }}
              >
                สร้างบัญชีนักลงทุนเพื่อเริ่มต้นการลงทุนและการจัดการอสังหาริมทรัพย์กับ Aekkapob Real Estate
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={() => router.push('/auth/verify')}
                sx={{
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  '&:hover': {
                    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                }}
              >
                Become Business Partner
              </Button>
            </Paper>
          </motion.div>

          {/* Additional Information */}
          <motion.div variants={itemVariants}>
            <Box sx={{ mt: 8, textAlign: 'center' }}>
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  mb: 2,
                }}
              >
                ต้องการข้อมูลเพิ่มเติมหรือมีคำถาม?
              </Typography>
              <Button
                variant="text"
                sx={{
                  color: theme.palette.secondary.main,
                  textDecoration: 'underline',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                ติดต่อเรา
              </Button>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  )
}