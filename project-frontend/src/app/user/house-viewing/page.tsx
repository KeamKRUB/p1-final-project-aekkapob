"use client";

import { Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useHouseList } from "@/hooks/useHouseList";
import Pagination from "@/components/ui/pagination";
import HouseStatistics from "@/components/ui/house-statistics";
import EmptyHouseState from "@/components/ui/empty-house-state";
import {
  Box,
  Container,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TuneIcon from '@mui/icons-material/Tune';
import PageHeader from "./components/PageHeader";
import HouseGrid from "./components/HouseGrid";
import FiltersSection from "./components/FiltersSection";
import LoadingStates from "./components/LoadingStates";
import ErrorDisplay from "./components/ErrorDisplay";
import { DynamicFilters } from "@/components/filters";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, MotionConfig } from 'framer-motion';

// Animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
      staggerChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 }
  }
};

const headerVariants = {
  initial: { opacity: 0, y: -30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1] as const
    }
  }
};

const filterVariants = {
  initial: { opacity: 0, x: -50 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
      delay: 0.2
    }
  }
};

const contentVariants = {
  initial: { opacity: 0, x: 50 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
      delay: 0.3
    }
  }
};

const statsVariants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
      delay: 0.4
    }
  }
};

const accordionVariants = {
  initial: { opacity: 0, height: 0 },
  animate: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1] as const
    }
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3 }
  }
};

const loadingVariants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: [0.4, 0, 0.2, 1] as const
    }
  }
};

const HouseViewingContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data, search, pagination, filters } = useHouseList(
    searchParams,
    router
  );

  // Scroll-based animations
  const { scrollYProgress } = useScroll();
  const headerY = useTransform(scrollYProgress, [0, 0.1], [0, -20]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);
  const _scaleSpring = useSpring(scrollYProgress, { stiffness: 400, damping: 40 });

  // Refs for elements
  const headerRef = useRef(null);
  const contentRef = useRef(null);

  const formatPrice = (price?: number) => {
    if (!price) return "ไม่ระบุราคา";
    return new Intl.NumberFormat("th-TH").format(price) + " บาท";
  };

  const handleCardClick = (houseId: number) => {
    router.push(`/user/house-viewing/${houseId}`);
  };

  const handleRetry = () => {
    window.location.reload();
  };

  const handleClearSearch = () => {
    search.setQuery("");
    search.handleSearchSubmit();
  };

  return (
    <MotionConfig transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}>
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
          {/* Animated Header and Search Section */}
          <motion.div
            style={{ y: headerY, opacity: headerOpacity }}
            ref={headerRef}
          >
            <motion.div variants={headerVariants} initial="initial" animate="animate">
              <Box mb={4}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <PageHeader
                    searchQuery={search.query}
                    onSearchChange={search.setQuery}
                    onSearchSubmit={search.handleSearchSubmit}
                  />
                </motion.div>
              </Box>
            </motion.div>
          </motion.div>

          {/* Two-Column Layout with Staggered Animations */}
          <motion.div
            variants={contentVariants}
            initial="initial"
            animate="animate"
            ref={contentRef}
          >
            <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', lg: 'row' } }}>

              {/* Animated Left Column - Filters */}
                          <Box
                sx={{
                  display: { xs: 'none', lg: 'block' },
                  width: { lg: '280px' },
                  flexShrink: 0
                }}
              >
                <motion.div
                  variants={filterVariants}
                  initial="initial"
                  animate="animate"
                  style={{ width: '100%' }}
                >
                <motion.div
                  whileHover={{
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    transition: { duration: 0.3 }
                  }}
                  style={{ borderRadius: '8px', overflow: 'hidden' }}
                >
                  <FiltersSection
                    specs={filters.specs}
                    specsLoading={filters.specsLoading}
                    specsError={filters.specsError}
                    selectedFilters={filters.selectedFilters}
                    onFilterChange={filters.handleFilterChange}
                    onClearFilters={filters.handleClearFilters}
                    isMobile={false}
                  />
                </motion.div>
                </motion.div>
              </Box>

              {/* Animated Right Column - Main Content */}
              <Box sx={{ flexGrow: 1, width: '100%' }}>

                {/* Mobile Filters with Smooth Accordion Animation */}
                <Box sx={{ display: { xs: 'block', lg: 'none' }, mb: 3 }}>
                  <AnimatePresence mode="wait">
                    <motion.div variants={accordionVariants}>
                      <Accordion>
                        <AccordionSummary
                          expandIcon={
                            <motion.div
                              whileHover={{ rotate: 180 }}
                              transition={{ duration: 0.3 }}
                            >
                              <ExpandMoreIcon />
                            </motion.div>
                          }
                          aria-controls="mobile-filters-content"
                          id="mobile-filters-header"
                          sx={{
                            backgroundColor: 'white',
                            border: '1px solid #e0e0e0',
                            borderRadius: 1,
                            '&:hover': {
                              backgroundColor: '#f5f5f5',
                            }
                          }}
                        >
                          <motion.div
                            style={{ display: 'flex', alignItems: 'center', gap: 1 }}
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 400 }}
                          >
                            <motion.div
                              animate={{ rotate: [0, 10, -10, 0] }}
                              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                            >
                              <TuneIcon sx={{ color: '#8c0016' }} />
                            </motion.div>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                              ตัวกรอง
                            </Typography>
                          </motion.div>
                        </AccordionSummary>
                        <AccordionDetails sx={{ pt: 2 }}>
                          <AnimatePresence>
                            {filters.specsLoading && (
                              <motion.div variants={loadingVariants} animate="animate">
                                <LoadingStates type="filters" />
                              </motion.div>
                            )}
                            {filters.specsError && (
                              <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <ErrorDisplay type="filters" error={filters.specsError} />
                              </motion.div>
                            )}
                            {!filters.specsLoading && !filters.specsError && filters.specs && (
                              <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                              >
                                <DynamicFilters
                                  specs={filters.specs}
                                  selectedFilters={filters.selectedFilters}
                                  onFilterChange={filters.handleFilterChange}
                                  onClearFilters={filters.handleClearFilters}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </AccordionDetails>
                      </Accordion>
                    </motion.div>
                  </AnimatePresence>
                </Box>

                {/* Loading and Error States with Animation */}
                <AnimatePresence mode="wait">
                  {data.loading && (
                    <motion.div
                      variants={loadingVariants}
                      animate="animate"
                      style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}
                    >
                      <LoadingStates type="page" />
                    </motion.div>
                  )}
                  {data.error && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ErrorDisplay
                        type="page"
                        error={data.error}
                        onRetry={handleRetry}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main Content with Staggered Animation */}
                <AnimatePresence mode="wait">
                  {!data.loading && !data.error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      {/* Animated Statistics */}
                      <motion.div variants={statsVariants} initial="initial" animate="animate">
                        <Box mb={3}>
                          <motion.div
                            whileHover={{
                              scale: 1.02,
                              boxShadow: "0 8px 25px rgba(0,0,0,0.08)"
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <HouseStatistics
                              itemsCount={data.items.length}
                              currentPage={pagination.page}
                              totalPages={pagination.totalPages}
                            />
                          </motion.div>
                        </Box>
                      </motion.div>

                      {/* Houses Grid with Staggered Entrance */}
                      <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <HouseGrid
                          houses={data.items}
                          formatPrice={formatPrice}
                          onCardClick={handleCardClick}
                        />
                      </motion.div>

                      {/* Empty State Animation */}
                      <AnimatePresence>
                        {data.items.length === 0 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.4 }}
                          >
                            <Box mb={4}>
                              <EmptyHouseState
                                hasSearchQuery={!!search.query}
                                onClearSearch={handleClearSearch}
                              />
                            </Box>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Animated Pagination */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                      >
                        <Box display="flex" justifyContent="center" mt={4}>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 400 }}
                          >
                            <Pagination
                              page={pagination.page}
                              totalPages={pagination.totalPages}
                              canPrev={pagination.canPrev}
                              canNext={pagination.canNext}
                              onPrev={pagination.handlePrev}
                              onNext={pagination.handleNext}
                            />
                          </motion.div>
                        </Box>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </motion.div>
    </MotionConfig>
  );
};

const HouseViewingPage: React.FC = () => {
  return (
    <Suspense fallback={
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <LoadingStates type="page" />
      </motion.div>
    }>
      <HouseViewingContent />
    </Suspense>
  );
};

export default HouseViewingPage;