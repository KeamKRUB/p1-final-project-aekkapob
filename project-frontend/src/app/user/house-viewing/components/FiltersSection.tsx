"use client";

import { Box } from "@mui/material";
import { DynamicFilters } from "@/components/filters";
import LoadingStates from "./LoadingStates";
import ErrorDisplay from "./ErrorDisplay";
import type { FilterSpecification } from "@/models/dto/filter";

interface FiltersSectionProps {
  specs: FilterSpecification[] | null;
  specsLoading: boolean;
  specsError: string | null;
  selectedFilters: any;
  onFilterChange: (filterName: string, filterData: any) => void;
  onClearFilters: () => void;
  isMobile?: boolean;
}

const FiltersSection: React.FC<FiltersSectionProps> = ({
  specs,
  specsLoading,
  specsError,
  selectedFilters,
  onFilterChange,
  onClearFilters,
  isMobile = false,
}) => {
  const containerProps = isMobile
    ? {
        sx: { display: { xs: "block", lg: "none" }, mb: 3 },
      }
    : {
        sx: { display: { xs: "none", lg: "block" } },
      };

  return (
    <Box {...containerProps}>
      {specsLoading && <LoadingStates type="filters" />}
      {specsError && (
        <ErrorDisplay type="filters" error={specsError} />
      )}
      {!specsLoading && !specsError && specs && (
        <DynamicFilters
          specs={specs}
          selectedFilters={selectedFilters}
          onFilterChange={onFilterChange}
          onClearFilters={onClearFilters}
        />
      )}
    </Box>
  );
};

export default FiltersSection;