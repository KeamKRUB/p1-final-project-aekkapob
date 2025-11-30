'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#8c0016', // Deep Maroon (matches existing theme)
      light: '#a01a2e',
      dark: '#6b0011',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#d4ad37', // Luxury Gold (matches existing)
      light: '#e4be47',
      dark: '#c49d27',
      contrastText: '#ffffff',
    },
    background: {
      default: '#fafafa', // Ivory white
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#666666',
    },
    grey: {
      50: '#f8f8f8',
      100: '#f0f0f0',
      200: '#e0e0e0',
      300: '#d0d0d0',
      400: '#b0b0b0',
      500: '#888888',
      600: '#666666',
      700: '#444444',
      800: '#2d2d2d',
      900: '#1a1a1a',
    },
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '3.5rem',
      fontWeight: 300,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      color: '#1a1a1a',
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 400,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
      color: '#1a1a1a',
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 400,
      lineHeight: 1.4,
      color: '#1a1a1a',
    },
    h4: {
      fontSize: '1.75rem',
      fontWeight: 500,
      lineHeight: 1.4,
      color: '#1a1a1a',
    },
    h5: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.4,
      color: '#1a1a1a',
    },
    h6: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.4,
      color: '#1a1a1a',
    },
    body1: {
      fontSize: '1.125rem',
      lineHeight: 1.6,
      color: '#666666',
    },
    body2: {
      fontSize: '1rem',
      lineHeight: 1.5,
      color: '#666666',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
      fontSize: '1rem',
      letterSpacing: '0.02em',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 1px -1px rgba(0,0,0,0.04), 0px 1px 1px 0px rgba(0,0,0,0.06), 0px 1px 3px 0px rgba(0,0,0,0.04)',
    '0px 4px 6px -1px rgba(0,0,0,0.06), 0px 2px 4px 1px rgba(0,0,0,0.06)',
    '0px 10px 15px -3px rgba(0,0,0,0.08), 0px 4px 6px 2px rgba(0,0,0,0.05)',
    '0px 20px 25px -5px rgba(0,0,0,0.08), 0px 10px 10px -5px rgba(0,0,0,0.04)',
    '0px 25px 50px -12px rgba(0,0,0,0.12)',
    '0px 35px 60px -15px rgba(0,0,0,0.15)',
    '0px 50px 100px -20px rgba(0,0,0,0.2)',
    '0px 75px 150px -25px rgba(0,0,0,0.25)',
    // Additional shadows to reach 25 total
    '0px 100px 200px -30px rgba(0,0,0,0.3)',
    '0px 125px 250px -35px rgba(0,0,0,0.35)',
    '0px 150px 300px -40px rgba(0,0,0,0.4)',
    '0px 175px 350px -45px rgba(0,0,0,0.45)',
    '0px 200px 400px -50px rgba(0,0,0,0.5)',
    '0px 225px 450px -55px rgba(0,0,0,0.55)',
    '0px 250px 500px -60px rgba(0,0,0,0.6)',
    '0px 275px 550px -65px rgba(0,0,0,0.65)',
    '0px 300px 600px -70px rgba(0,0,0,0.7)',
    '0px 325px 650px -75px rgba(0,0,0,0.75)',
    '0px 350px 700px -80px rgba(0,0,0,0.8)',
    '0px 375px 750px -85px rgba(0,0,0,0.85)',
    '0px 400px 800px -90px rgba(0,0,0,0.9)',
    '0px 425px 850px -95px rgba(0,0,0,0.95)',
    '0px 450px 900px -100px rgba(0,0,0,1)',
    '0px 500px 1000px -120px rgba(0,0,0,1)',
  ],
  transitions: {
    easing: {
      easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 400,
      enteringScreen: 500,
      leavingScreen: 400,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '0.875rem',
          fontWeight: 500,
          letterSpacing: '0.02em',
          transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
          textTransform: 'none',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 16px rgba(140, 0, 22, 0.2)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)',
          color: '#ffffff',
          '&:hover': {
            background: 'linear-gradient(135deg, #6b0011 0%, #c49d27 100%)',
            boxShadow: '0 4px 16px rgba(140, 0, 22, 0.3)',
          },
        },
        outlined: {
          borderColor: '#d4ad37',
          color: '#8c0016',
          background: 'linear-gradient(135deg, rgba(140, 0, 22, 0.05) 0%, rgba(212, 173, 55, 0.05) 100%)',
          '&:hover': {
            borderColor: '#8c0016',
            backgroundColor: 'rgba(140, 0, 22, 0.1)',
            color: '#6b0011',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(140, 0, 22, 0.1)',
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(250, 250, 250, 0.95) 100%)',
          transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(140, 0, 22, 0.15)',
            borderColor: 'rgba(212, 173, 55, 0.3)',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(250, 250, 250, 1) 100%)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 1px 0 rgba(0, 0, 0, 0.05)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        h1: {
          background: 'linear-gradient(135deg, #8c0016 0%, #d4ad37 50%, #8c0016 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        h2: {
          background: 'linear-gradient(135deg, #8c0016 0%, #6b0011 50%, #d4ad37 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        h3: {
          background: 'linear-gradient(135deg, #8c0016 0%, #d4ad37 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
      },
    },
  },
})


export default theme;