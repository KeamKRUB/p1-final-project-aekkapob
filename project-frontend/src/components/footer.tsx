'use client'

import { Box, Container, Typography, Link, useTheme, alpha } from '@mui/material'
import { motion } from 'framer-motion'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'

export default function Footer() {
  const theme = useTheme()

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1] as const,
        staggerChildren: 0.1,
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

  const footerSections = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/detail/about' },
        { name: 'Our Team', href: '/detail/our-team' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' }
      ],
    },
    {
      title: 'Services',
      links: [
        { name: 'Property Search', href: '/user/house-viewing' },
        { name: 'Investment', href: '/investor' }
      ],
    },
      {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/detail/privacy-policy' },
        { name: 'Terms of Service', href: '/detail/terms-of-service' },
        { name: 'Cookie Policy', href: '/detail/cookie-policy' },
        { name: 'Compliance', href: '/detail/compliance' }
      ],
    },
  ]

  const socialLinks = [
    { icon: <FacebookIcon />, label: 'Facebook' },
    { icon: <TwitterIcon />, label: 'Twitter' },
    { icon: <InstagramIcon />, label: 'Instagram' },
    { icon: <LinkedInIcon />, label: 'LinkedIn' },
  ]

  return (
    <Box
      component="footer"
      sx={{
        background: `linear-gradient(180deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
        color: 'white',
        py: { xs: 8, md: 12 },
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
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(theme.palette.secondary.main, 0.05)} 0%, transparent 70%)`,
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

      <Container maxWidth="xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            mb: 8
          }}>
            {/* Brand Section */}
            <Box sx={{
              flex: { xs: '0 0 100%', md: '0 0 calc(33.333% - 24px)' },
              maxWidth: { xs: '100%', md: 'calc(33.333% - 24px)' }
            }}>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h4"
                  component="div"
                  sx={{
                    mb: 3,
                    fontWeight: 200,
                    letterSpacing: '0.02em',
                    background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Aekkapob
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 4,
                    color: alpha('#ffffff', 0.8),
                    lineHeight: 1.6,
                  }}
                >
                  Your trusted partner in luxury real estate. Discover exceptional properties
                  and investment opportunities worldwide.
                </Typography>

                {/* Contact Information */}
                <Box sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOnIcon sx={{ mr: 2, color: theme.palette.secondary.main }} />
                    <Typography variant="body2" color={alpha('#ffffff', 0.8)}>
                      Aekkapob Real Estate, 123 Luxury St, Dream City, Country
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <PhoneIcon sx={{ mr: 2, color: theme.palette.secondary.main }} />
                    <Typography variant="body2" color={alpha('#ffffff', 0.8)}>
                      +1 (555) 123-4567
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <EmailIcon sx={{ mr: 2, color: theme.palette.secondary.main }} />
                    <Typography variant="body2" color={alpha('#ffffff', 0.8)}>
                      contact@aekkapob.com
                    </Typography>
                  </Box>
                </Box>

                {/* Social Links */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {socialLinks.map((social, index) => (
                    <motion.div
                      key={social.label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: alpha('#ffffff', 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                          '&:hover': {
                            background: alpha(theme.palette.secondary.main, 0.2),
                          },
                        }}
                      >
                        {social.icon}
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </Box>

            {/* Footer Links */}
            {footerSections.map((section, sectionIndex) => (
              <Box sx={{
                flex: { xs: '0 0 100%', sm: '0 0 calc(50% - 24px)', md: '0 0 calc(16.667% - 24px)' },
                maxWidth: { xs: '100%', sm: 'calc(50% - 24px)', md: 'calc(16.667% - 24px)' }
              }} key={section.title}>
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      mb: 3,
                      fontWeight: 500,
                      color: theme.palette.secondary.main,
                    }}
                  >
                    {section.title}
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {section.links.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        sx={{
                          color: alpha('#ffffff', 0.8),
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                          '&:hover': {
                            color: theme.palette.secondary.main,
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </Box>
                </motion.div>
              </Box>
            ))}
          </Box>

          {/* Bottom Bar */}
          <motion.div variants={itemVariants}>
            <Box
              sx={{
                pt: 4,
                borderTop: `1px solid ${alpha('#ffffff', 0.1)}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexDirection: { xs: 'column', md: 'row' },
                gap: { xs: 2, md: 0 },
              }}
            >
              <Typography variant="body2" color={alpha('#ffffff', 0.6)}>
                © 2025 Aekkapob. All rights reserved.
              </Typography>
              <Typography variant="body2" color={alpha('#ffffff', 0.6)}>
                Designed with ❤️ for Aekkapob
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  )
}