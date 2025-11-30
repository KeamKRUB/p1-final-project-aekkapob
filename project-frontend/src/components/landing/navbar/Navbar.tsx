'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  useTheme,
  alpha,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material'
import { motion, useScroll } from 'framer-motion'
import MenuIcon from '@mui/icons-material/Menu'

export default function Navbar() {
  const theme = useTheme()
  const { scrollY } = useScroll()
  const { isAuthenticated, logout, hasRole, isLoading } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(null)

  const investorLinkHref = !isAuthenticated
    ? "/auth/login"
    : hasRole('INVESTOR')
      ? "/investor/houses-management"
      : "/auth/verify"

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setScrolled(latest > 50)
    })
    return unsubscribe
  }, [scrollY])

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchor(event.currentTarget)
  }

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null)
  }

  const handleLogout = () => {
    logout()
    handleMobileMenuClose()
  }

  const navItems = [
    { label: 'ซื้อบ้าน', labelEn: 'Buy Home', href: '/' },
    { label: 'ฝากขายบ้าน', labelEn: 'List Property', href: investorLinkHref },
    { label: 'เกี่ยวกับเรา', labelEn: 'About Us', href: '/contact' },
    { label: 'ฝ่ายขายบ้าน', labelEn: 'Sales Team', href: '/about' },
  ]

  return (
    <AppBar
      component={motion.div}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      sx={{
        backgroundColor: scrolled
          ? alpha(theme.palette.background.paper, 0.95)
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled
          ? '0 1px 0 rgba(0, 0, 0, 0.05)'
          : 'none',
        borderBottom: scrolled
          ? `1px solid ${alpha(theme.palette.grey[200], 0.5)}`
          : 'none',
        py: 1,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', px: 0 }}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Typography
              variant="h6"
              component={Link}
              href="/"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '1rem', sm: '1.25rem' },
                color: scrolled
                  ? theme.palette.text.primary
                  : 'white',
                textDecoration: 'none',
                letterSpacing: '0.02em',
              }}
            >
              AEKKAPOP REAL ESTATE
            </Typography>
          </motion.div>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1,
            }}
          >
            {navItems.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  component={Link}
                  href={item.href}
                  sx={{
                    color: scrolled
                      ? theme.palette.text.primary
                      : 'white',
                    fontWeight: 400,
                    fontSize: '0.875rem',
                    textTransform: 'none',
                    position: 'relative',
                    '&:hover': {
                      color: theme.palette.secondary.main,
                      backgroundColor: 'transparent',
                    },
                    '&:after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -2,
                      left: 0,
                      width: 0,
                      height: 2,
                      background: theme.palette.secondary.main,
                      transition: 'width 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                    },
                    '&:hover:after': {
                      width: '100%',
                    },
                  }}
                >
                  {item.label}
                </Button>
              </motion.div>
            ))}

            {!isLoading && (
              <>
                {isAuthenticated ? (
                  <>
                    {hasRole('ADMIN') && (
                      <motion.div
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          component={Link}
                          href="/admin"
                          sx={{
                            color: scrolled
                              ? theme.palette.text.primary
                              : 'white',
                            fontWeight: 400,
                            fontSize: '0.875rem',
                            textTransform: 'none',
                          }}
                        >
                          Admin
                        </Button>
                      </motion.div>
                    )}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant="outlined"
                        onClick={handleLogout}
                        sx={{
                          color: theme.palette.secondary.main,
                          borderColor: theme.palette.secondary.main,
                          '&:hover': {
                            backgroundColor: theme.palette.secondary.main,
                            color: 'white',
                            borderColor: theme.palette.secondary.main
                          }
                        }}
                      >
                        Logout
                      </Button>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant="outlined"
                        component={Link}
                        href="/auth/register"
                        sx={{
                          color: theme.palette.secondary.main,
                          borderColor: theme.palette.secondary.main,
                          '&:hover': {
                            backgroundColor: theme.palette.secondary.main,
                            color: 'white',
                            borderColor: theme.palette.secondary.main
                          }
                        }}
                      >
                        Sign up
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant="outlined"
                        component={Link}
                        href="/auth/login"
                        sx={{
                          color: theme.palette.secondary.main,
                          borderColor: theme.palette.secondary.main,
                          '&:hover': {
                            backgroundColor: theme.palette.secondary.main,
                            color: 'white',
                            borderColor: theme.palette.secondary.main
                          }
                        }}
                      >
                        Login
                      </Button>
                    </motion.div>
                  </>
                )}
              </>
            )}

            {isLoading && (
              <Box sx={{ width: 120, height: 36 }} />
            )}
          </Box>

          {/* Mobile Menu Button */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={handleMobileMenuOpen}
              sx={{
                color: scrolled ? theme.palette.text.primary : 'white',
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Menu */}
      <Menu
        anchorEl={mobileMenuAnchor}
        open={Boolean(mobileMenuAnchor)}
        onClose={handleMobileMenuClose}
        PaperProps={{
          sx: {
            width: '100%',
            maxWidth: '100%',
            mt: 1,
          }
        }}
      >
        {navItems.map((item) => (
          <MenuItem
            key={item.label}
            component={Link}
            href={item.href}
            onClick={handleMobileMenuClose}
            sx={{
              color: theme.palette.text.primary,
              fontWeight: 400,
            }}
          >
            {item.label}
          </MenuItem>
        ))}

        {isAuthenticated && (
          <MenuItem
            component={Link}
            href="/admin"
            onClick={handleMobileMenuClose}
          >
            Admin
          </MenuItem>
        )}

        {isAuthenticated ? (
          <MenuItem onClick={handleLogout}>
            Logout
          </MenuItem>
        ) : (
          <>
            <MenuItem
              component={Link}
              href="/auth/register"
              onClick={handleMobileMenuClose}
            >
              Sign up
            </MenuItem>
            <MenuItem
              component={Link}
              href="/auth/login"
              onClick={handleMobileMenuClose}
            >
              Login
            </MenuItem>
          </>
        )}
      </Menu>
    </AppBar>
  )
}