import React, { useEffect } from "react";
import {
  Typography,
  Box,
  Slider,
  FormControl
} from "@mui/material";
import type {
  IntegerRangeFilterSpec,
  IntegerNumberRangeDTO,
} from "@/models/dto/filter";

interface IntegerRangeFilterProps {
  spec: IntegerRangeFilterSpec;
  value?: IntegerNumberRangeDTO;
  onChange: (data: IntegerNumberRangeDTO) => void;
}

const IntegerRangeFilter: React.FC<IntegerRangeFilterProps> = ({
  spec,
  value,
  onChange,
}) => {
  // Apply default value on mount if no value provided and defaults are different from full range
  useEffect(() => {
    if (!value && (
      spec.defaultMinValue !== spec.minValue ||
      spec.defaultMaxValue !== spec.maxValue
    )) {
      onChange({
        minValue: spec.defaultMinValue,
        maxValue: spec.defaultMaxValue
      });
    }
  }, [value, spec, onChange]);

  const currentMinValue = value?.minValue ?? spec.defaultMinValue;
  const currentMaxValue = value?.maxValue ?? spec.defaultMaxValue;

  const handleChange = (event: Event, newValue: number | number[]) => {
    const [newMin, newMax] = newValue as [number, number];
    onChange({
      minValue: newMin,
      maxValue: newMax,
    });
  };

  const valueDisplay = [currentMinValue, currentMaxValue];

  return (
    <FormControl component="fieldset" fullWidth>
      <Typography variant="subtitle2" component="label" gutterBottom>
        {spec.filterName}
      </Typography>

      <Box sx={{ px: 1, pt: 1 }}>
        {/* Display current range */}
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ mb: 2, fontWeight: 500 }}
        >
          {currentMinValue.toLocaleString()} - {currentMaxValue.toLocaleString()}{" "}
          {spec.valueUnitName}
        </Typography>

        {/* Range Slider */}
        <Slider
          value={valueDisplay}
          onChange={handleChange}
          valueLabelDisplay="auto"
          min={spec.minValue}
          max={spec.maxValue}
          step={1}
          disableSwap
          sx={{
            '& .MuiSlider-track': {
              backgroundColor: 'rgb(185, 28, 28)', // red-800
            },
            '& .MuiSlider-thumb': {
              backgroundColor: 'white',
              border: '2px solid rgb(185, 28, 28)',
              '&:hover, &.Mui-focusVisible': {
                boxShadow: '0 0 0 8px rgba(211, 47, 47, 0.16)',
              },
            },
          }}
          getAriaLabel={() => spec.filterName}
          getAriaValueText={(value) => `${value} ${spec.valueUnitName}`}
        />

        {/* Range limits and labels */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {spec.minValueLabel}: {spec.minValue.toLocaleString()}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {spec.maxValueLabel}: {spec.maxValue.toLocaleString()}
          </Typography>
        </Box>
      </Box>
    </FormControl>
  );
};

export default IntegerRangeFilter;
