"use client";

import React from 'react';
import { Container, Typography, Box, Card, CardContent, Button, useTheme, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import DashboardPage from "./dashboard/page";

// Admin dashboard items configuration
const adminItems = [
  {
    title: "Projects",
    description: "Manage and monitor real estate projects",
    href: "/admin/management/project-management",
    icon: "🏗️",
    color: "#8c0016"
  },
  {
    title: "Manage Banner",
    description: "Create and manage promotional banners",
    href: "/admin/management/banner-management",
    icon: "🎨",
    color: "#8c0016"
  },
  {
    title: "House Requests",
    description: "Review and process house viewing requests",
    href: "/admin/management/house-request-management",
    icon: "🏠",
    color: "#8c0016"
  },
  {
    title: "House Register",
    description: "Manage registered property listings",
    href: "/admin/management/house-register-management",
    icon: "📋",
    color: "#8c0016"
  },
  {
    title: "User Verify Requests",
    description: "Verify and approve user registration requests",
    href: "/admin/management/verify-user-management",
    icon: "✅",
    color: "#8c0016"
  },
  {
    title: "Promotions",
    description: "Create and manage promotional campaigns",
    href: "/admin/management/promotion-management",
    icon: "🎯",
    color: "#8c0016"
  }
];

export default function AdminPage() {
  const theme = useTheme();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{
            mb: 2,
            fontWeight: 700,
            color: theme.palette.primary.main,
            textAlign: 'center'
          }}
        >
          Admin Dashboard
        </Typography>
        <Typography
          variant="h6"
          component="p"
          sx={{
            mb: 6,
            color: 'text.secondary',
            textAlign: 'center'
          }}
        >
          Manage your real estate platform
        </Typography>

        {/* Admin Navigation Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: 3,
              mb: 8
            }}
          >
            {adminItems.map((item, index) => (
              <motion.div key={index} variants={cardVariants}>
                <Card
                  component={Link}
                  href={item.href}
                  sx={{
                    height: '100%',
                    textDecoration: 'none',
                    transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${alpha(item.color, 0.2)}`,
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 20px 40px ${alpha(item.color, 0.3)}`,
                      background: `linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, ${alpha(item.color, 0.05)} 100%)`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box
                      sx={{
                        fontSize: '3rem',
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center'
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        mb: 2,
                        fontWeight: 600,
                        color: item.color,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.6,
                        mb: 3
                      }}
                    >
                      {item.description}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        background: `linear-gradient(135deg, ${item.color} 0%, ${alpha(item.color, 0.8)} 100%)`,
                        '&:hover': {
                          background: `linear-gradient(135deg, ${alpha(item.color, 0.8)} 0%, ${item.color} 100%)`,
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      Manage →
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Dashboard Stats */}
        <Box sx={{ mt: 8 }}>
          <DashboardPage />
        </Box>
      </motion.div>
    </Container>
  );
}
