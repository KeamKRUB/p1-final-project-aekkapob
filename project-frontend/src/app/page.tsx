
'use client'

import { Box, ThemeProvider, CssBaseline } from '@mui/material'
import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'
import theme from '@/theme/theme'
import HeroSection from '@/components/landing/hero/HeroSection'
import FeaturesSection from '@/components/landing/features/FeaturesSection'
import InvestorInvitationSection from '@/components/landing/investor/InvestorInvitationSection'
import { pageTransition } from '@/utils/animations'

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ overflow: 'hidden', minHeight: '100vh' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key="home-landing-page"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageTransition}
          >
            <HeroSection />
            <FeaturesSection />
            <InvestorInvitationSection />
            {/* <Footer /> */}
          </motion.div>
        </AnimatePresence>
      </Box>
    </ThemeProvider>
  )
}