import React from "react";
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Button,
  Box,
  Divider
} from "@mui/material";
import { Clear } from "@mui/icons-material";
import FilterFactory from "./FilterFactory";
import type {
  FilterSpecification,
  SelectedFilterData,
} from "@/models/dto/filter";


interface DynamicFiltersProps {
  specs: FilterSpecification[];
  selectedFilters: SelectedFilterData;
  onFilterChange: (filterName: string, data: any) => void;
  onClearFilters: () => void;
}

const DynamicFilters: React.FC<DynamicFiltersProps> = ({
  specs,
  selectedFilters,
  onFilterChange,
  onClearFilters,
}) => {
  if (specs.length === 0) {
    return null;
  }

  const renderFilter = (spec: FilterSpecification) => {
    const currentValue = selectedFilters[spec.filterName];
    const handleChange = (data: any) => {
      onFilterChange(spec.filterName, data);
    };

    return FilterFactory.renderFilter({
      spec,
      value: currentValue,
      onChange: handleChange,
    });
  };

  return (
    <Card
      variant="outlined"
      sx={{
        position: 'sticky',
        top: 16,
        maxWidth: 300,
        boxShadow: 1
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" component="h3" fontWeight={600}>
            ตัวกรอง
          </Typography>
        }
        action={
          <Button
            size="small"
            onClick={onClearFilters}
            color="error"
            startIcon={<Clear />}
            sx={{ textTransform: 'none' }}
          >
            ล้างตัวกรอง
          </Button>
        }
        sx={{ pb: 1 }}
      />
      <Divider />
      <CardContent sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {specs.map(renderFilter)}
        </Box>
      </CardContent>
    </Card>
  );
};

export default DynamicFilters;
