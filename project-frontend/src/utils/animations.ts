import { Variants } from 'framer-motion'

// Common animation variants
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  },
}

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  },
}

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.23, 1, 0.32, 1],
    },
  },
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const slideInFromBottom: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  },
}

// Easing functions
export const easing = {
  luxury: [0.23, 1, 0.32, 1] as const,
  smooth: [0.25, 0.1, 0.25, 1] as const,
  bounce: [0.68, -0.55, 0.265, 1.55] as const,
}

// Animation durations (in seconds)
export const durations = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
  slower: 1.2,
}

// Hover animations
export const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.98 },
  transition: { duration: durations.fast, ease: easing.luxury },
}

export const hoverLift = {
  whileHover: { y: -8, scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { duration: durations.fast, ease: easing.luxury },
}

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 20px 60px rgba(212, 175, 55, 0.3)',
    borderColor: '#d4af37',
  },
  transition: { duration: durations.fast, ease: easing.luxury },
}

// Scroll-triggered animation props
export const scrollAnimationProps = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: false, amount: 0.1 },
}

// Text animation variants
export const typewriterText = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
}

export const typewriterLetter = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: easing.luxury,
    },
  },
}

// Card entrance animations
export const cardEntrance = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: easing.luxury,
    },
  },
}

// Parallax scroll effects
export const parallaxSlow = {
  y: [0, -50],
  transition: { duration: 2, ease: 'linear', repeat: Infinity },
}

export const parallaxMedium = {
  y: [0, -100],
  transition: { duration: 1.5, ease: 'linear', repeat: Infinity },
}

// Floating animation
export const floating = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: 'easeInOut',
  },
}

// Pulse animation for highlights
export const pulse = {
  scale: [1, 1.05, 1],
  opacity: [1, 0.8, 1],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: 'easeInOut',
  },
}

// Shimmer effect
export const shimmer = {
  background: [
    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
    'linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.2) 100%, transparent 100%)',
  ],
  backgroundSize: '200% 100%',
  transition: { duration: 1.5, repeat: Infinity, ease: 'linear' },
}

// Page transition variants
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: easing.luxury },
}