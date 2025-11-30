"use client";

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

export default function Navbar() {
  const { isAuthenticated, logout, hasRole, isLoading } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const investorLinkHref = !isAuthenticated
    ? "/auth/login?callbackUrl=/auth/verify"
    : hasRole('INVESTOR')
      ? "/investor/houses-management"
      : "/auth/verify";

  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(null);
  const [aboutMenuAnchor, setAboutMenuAnchor] = useState<null | HTMLElement>(null);

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleAboutMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAboutMenuAnchor(event.currentTarget);
  };

  const handleAboutMenuClose = () => {
    setAboutMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    handleMobileMenuClose();
  };

  return (
    <>
      <AppBar position="fixed" sx={{ backgroundColor: '#d32f2f' }}>
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            href="/" // [NEW] เปลี่ยนจาก /landing
            sx={{
              flexGrow: 1,
              color: 'white',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: { xs: '1rem', sm: '1.25rem' }
            }}
          >
            AEKKAPOP REAL ESTATE
          </Typography>

          {/* Desktop Menu (MUI) */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                color="inherit"
                component={Link}
                href="/" // [NEW] เปลี่ยนจาก /user/house-viewing
                sx={{ textTransform: 'none' }}
              >
                ซื้อบ้าน
              </Button>

              {!isLoading && !hasRole('ADMIN') && (

                <Button
                  color="inherit"
                  component={Link}
                  href="/investor"
                  sx={{ textTransform: 'none' }}
                >
                  นักลงทุน
                </Button>
              )}

              <Button
                color="inherit"
                onMouseEnter={handleAboutMenuOpen}
                sx={{
                  textTransform: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                เกี่ยวกับเรา
                <KeyboardArrowDownIcon sx={{ fontSize: 20 }} />
              </Button>
              <Menu
                anchorEl={aboutMenuAnchor}
                open={Boolean(aboutMenuAnchor)}
                onClose={handleAboutMenuClose}
                onMouseLeave={handleAboutMenuClose}
                PaperProps={{
                  sx: {
                    mt: 1,
                    '& .MuiList-root': {
                      py: 1,
                    },
                  },
                }}
                MenuListProps={{
                  onMouseLeave: handleAboutMenuClose,
                }}
              >
                <MenuItem
                  component={Link}
                  href="/detail/about"
                  onClick={handleAboutMenuClose}
                  sx={{ '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' } }}
                >
                  About Us
                </MenuItem>
                <MenuItem
                  component={Link}
                  href="/detail/our-team"
                  onClick={handleAboutMenuClose}
                  sx={{ '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' } }}
                >
                  Our Team
                </MenuItem>
                <MenuItem
                  component={Link}
                  href="/detail/careers"
                  onClick={handleAboutMenuClose}
                  sx={{ '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' } }}
                >
                  Careers
                </MenuItem>
                <MenuItem
                  component={Link}
                  href="/detail/press"
                  onClick={handleAboutMenuClose}
                  sx={{ '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' } }}
                >
                  Press
                </MenuItem>
              </Menu>


              {!isLoading && (
                <>
                  {isAuthenticated ? (
                    <>
                      {hasRole('ADMIN') && (
                        <Button
                          color="inherit"
                          component={Link}
                          href="/admin"
                          sx={{ textTransform: 'none' }}
                        >
                          Admin
                        </Button>
                      )}

                      {!hasRole('ADMIN') && (
                        <Button
                          color="inherit"
                          component={Link}
                          href="/user/register-history"
                          sx={{ textTransform: 'none' }}
                        >
                          การลงทะเบียนของฉัน
                        </Button>
                      )}

                      <Button
                        variant="outlined"
                        onClick={handleLogout}
                        sx={{
                          color: '#ffeb3b',
                          borderColor: '#ffeb3b',
                          '&:hover': {
                            backgroundColor: '#ffeb3b',
                            color: '#d32f2f',
                            borderColor: '#ffeb3b'
                          }
                        }}
                      >
                        Logout
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outlined"
                        component={Link}
                        href="/auth/register"
                        sx={{
                          color: '#ffeb3b',
                          borderColor: '#ffeb3b',
                          '&:hover': {
                            backgroundColor: '#ffeb3b',
                            color: '#d32f2f',
                            borderColor: '#ffeb3b'
                          }
                        }}
                      >
                        Sign up
                      </Button>
                      <Button
                        variant="outlined"
                        component={Link}
                        href="/auth/login"
                        sx={{
                          color: '#ffeb3b',
                          borderColor: '#ffeb3b',
                          '&:hover': {
                            backgroundColor: '#ffeb3b',
                            color: '#d32f2f',
                            borderColor: '#ffeb3b'
                          }
                        }}
                      >
                        Login
                      </Button>
                    </>
                  )}
                </>
              )}

              {isLoading && (
                <Box sx={{ width: 120, height: 36 }} />
              )}
            </Box>
          )}

          {/* Mobile Menu Button (MUI) */}
          {isMobile && (
            <IconButton
              color="inherit"
              onClick={handleMobileMenuOpen}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Menu (MUI) */}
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
        <MenuItem component={Link} href="/" onClick={handleMobileMenuClose}> {/* [NEW] เปลี่ยนลิงก์ */}
          ซื้อบ้าน
        </MenuItem>

        <MenuItem component={Link} href="/rent" onClick={handleMobileMenuClose}>
          ลงทุน
        </MenuItem>

        <MenuItem component={Link} href="/about" onClick={handleMobileMenuClose}>
          ฝ่ายขายบ้าน
        </MenuItem>

        <MenuItem component={Link} href="/detail/about" onClick={handleMobileMenuClose}>
          About Us
        </MenuItem>
        <MenuItem component={Link} href="/detail/our-team" onClick={handleMobileMenuClose}>
          Our Team
        </MenuItem>
        <MenuItem component={Link} href="/careers" onClick={handleMobileMenuClose}>
          Careers
        </MenuItem>
        <MenuItem component={Link} href="/press" onClick={handleMobileMenuClose}>
          Press
        </MenuItem>

        {/* [NEW] เพิ่มเมนู "การลงทะเบียนของฉัน" สำหรับ mobile */}
        {isAuthenticated && !hasRole('ADMIN') && (
          <MenuItem component={Link} href="/user/register-history" onClick={handleMobileMenuClose}>
            การลงทะเบียนของฉัน
          </MenuItem>
        )}

        {isAuthenticated && hasRole('ADMIN') && (
          <MenuItem component={Link} href="/admin" onClick={handleMobileMenuClose}>
            Admin
          </MenuItem>
        )}

        {isAuthenticated ? (
          <MenuItem onClick={handleLogout}>
            Logout
          </MenuItem>
        ) : (
          <MenuItem component={Link} href="/auth/login" onClick={handleMobileMenuClose}>
            Login
          </MenuItem>
        )}
      </Menu>
    </>
  );
}