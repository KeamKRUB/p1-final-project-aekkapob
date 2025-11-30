'use client'

import { Container, Typography, Box, Paper, Avatar, useTheme } from '@mui/material'
import { motion } from 'framer-motion'

export default function OurTeamPage() {
  const theme = useTheme()

  const leadershipTeam = [
    {
      name: 'คุณฐาพล',
      position: 'CEO & Founder',
      role: 'ผู้ก่อตั้งและผู้บริหาร',
      description: 'ด้วยประสบการณ์กว่า 20 ปีในวงการอสังหาฯ คุณฐาพลคือผู้อยู่เบื้องหลังวิสัยทัศน์ One Stop Service',
      image: '/images/team/thaphol-ceo.jpg',
      order: 1
    },
    {
      name: 'คุณภวัฐ',
      position: 'CPO',
      role: 'หัวหน้าฝ่ายผลิตภัณฑ์',
      description: 'ผู้เชี่ยวชาญด้านการพัฒนาผลิตภัณฑ์อสังหาฯ ที่เข้าใจความต้องการของลูกค้าเป็นอย่างดี',
      image: '/images/team/pawat-sales.jpg',
      order: 2
    },
    {
      name: 'คุณธีร์',
      position: 'CTO',
      role: 'หัวหน้าฝ่ายเทคโนโลยี',
      description: 'ผู้นำด้านเทคโนโลยีที่มุ่งมั่นพัฒนาแพลตฟอร์มให้ทันสมัยและปลอดภัย ด้วยประสบการณ์ในวงการไอที',
      image: '/images/team/teer-renovation.jpg',
      order: 3
    },
    {
      name: 'คุณศิริสุข',
      position: 'CFO',
      role: 'หัวหน้าฝ่ายการเงิน',
      description: 'ผู้เชี่ยวชาญด้านการวางแผนการเงินและการบริหารความเสี่ยง บริหารงบประมาณและควบคุมคุณภาพอย่างมืออาชีพ',
      image: '/images/team/sirisuk-finance.jpg',
      order: 4
    }
  ]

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
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1] as const,
      },
    },
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${theme.palette.grey[50]} 0%, ${theme.palette.grey[100]} 100%)`,
        py: { xs: 6, md: 10 },
        position: 'relative',
      }}
    >
      {/* Background decorative elements */}
      <Box
        component={motion.div}
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.palette.primary.main}10 0%, transparent 70%)`,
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

      <Container maxWidth="md">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  mb: 3,
                  fontWeight: 600,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                }}
              >
                ทีมผู้บริหารของเรา
              </Typography>
            </motion.div>
          </Box>

          {/* Team Layout - Simple Box approach */}
          
          {/* CEO - Top Box, centered */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Box sx={{ width: { xs: '100%', sm: '70%', md: '400px' } }}>
              <motion.div variants={itemVariants}>
                <Box sx={{ mb: 2, textAlign: 'center' }}>
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      fontWeight: 500,
                      color: theme.palette.secondary.main,
                    }}
                  >
                    รูปภาพของ {leadershipTeam[0].name}
                  </Typography>
                </Box>
                <Paper
                  sx={{
                    p: { xs: 3, md: 4 },
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 3,
                    textAlign: 'center',
                    transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  {/* Avatar */}
                  <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
                    <Avatar
                      src={leadershipTeam[0].image}
                      alt={leadershipTeam[0].name}
                      sx={{
                        width: { xs: 120, md: 140 },
                        height: { xs: 120, md: 140 },
                        border: `3px solid ${theme.palette.primary.main}`,
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h4"
                    component="h2"
                    sx={{
                      mb: 1,
                      fontWeight: 600,
                      color: theme.palette.primary.main,
                    }}
                  >
                    {leadershipTeam[0].name}
                  </Typography>

                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      mb: 1,
                      fontWeight: 500,
                      color: theme.palette.secondary.main,
                    }}
                  >
                    {leadershipTeam[0].position}
                  </Typography>

                  <Typography
                    variant="body2"
                    component="h4"
                    sx={{
                      mb: 2,
                      fontWeight: 500,
                      color: 'text.secondary',
                    }}
                  >
                    {leadershipTeam[0].role}
                  </Typography>

                  <Box sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.7,
                      }}
                    >
                      {leadershipTeam[0].description}
                    </Typography>
                  </Box>
                </Paper>
              </motion.div>
            </Box>
          </Box>

          {/* Other 3 Members - Bottom Box with Flex */}
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              justifyContent: 'center',
              alignItems: { xs: 'center', md: 'flex-start' }
            }}
          >
            {leadershipTeam.slice(1).map((member, index) => (
              <Box 
                key={member.name} 
                sx={{ 
                  width: { xs: '100%', sm: '70%', md: '320px' },
                  flex: { md: '0 0 auto' }
                }}
              >
                <motion.div variants={itemVariants}>
                  <Box sx={{ mb: 2, textAlign: 'center' }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        fontWeight: 500,
                        color: theme.palette.secondary.main,
                      }}
                    >
                      รูปภาพของ {member.name}
                    </Typography>
                  </Box>
                  <Paper
                    sx={{
                      p: { xs: 3, md: 4 },
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: 3,
                      textAlign: 'center',
                      transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                      },
                    }}
                  >
                    {/* Avatar */}
                    <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
                      <Avatar
                        src={member.image}
                        alt={member.name}
                        sx={{
                          width: { xs: 120, md: 140 },
                          height: { xs: 120, md: 140 },
                          border: `3px solid ${theme.palette.primary.main}`,
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                        }}
                      />
                    </Box>

                    <Typography
                      variant="h4"
                      component="h2"
                      sx={{
                        mb: 1,
                        fontWeight: 600,
                        color: theme.palette.primary.main,
                      }}
                    >
                      {member.name}
                    </Typography>

                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        mb: 1,
                        fontWeight: 500,
                        color: theme.palette.secondary.main,
                      }}
                    >
                      {member.position}
                    </Typography>

                    <Typography
                      variant="body2"
                      component="h4"
                      sx={{
                        mb: 2,
                        fontWeight: 500,
                        color: 'text.secondary',
                      }}
                    >
                      {member.role}
                    </Typography>

                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="body1"
                        sx={{
                          color: 'text.secondary',
                          lineHeight: 1.7,
                        }}
                      >
                        {member.description}
                      </Typography>
                    </Box>
                  </Paper>
                </motion.div>
              </Box>
            ))}
          </Box>

          {/* Bottom decorative element */}
          <motion.div variants={itemVariants}>
            <Box
              sx={{
                mt: 8,
                textAlign: 'center',
                p: 4,
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  mb: 2,
                  fontWeight: 500,
                  color: theme.palette.primary.main,
                }}
              >
                มาร่วมเป็นส่วนหนึ่งกับเรา
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  maxWidth: '600px',
                  mx: 'auto',
                }}
              >
                ทีมผู้เชี่ยวชาญของเราพร้อมให้บริการคุณด้วยประสบการณ์และความเชี่ยวชาญในวงการอสังหาริมทรัพย์
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  )
}