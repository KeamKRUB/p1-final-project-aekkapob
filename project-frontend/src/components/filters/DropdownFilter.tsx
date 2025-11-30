import React, { useEffect } from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import type { DropdownFilterSpec, DropdownFilterDTO } from "@/models/dto/filter";

interface DropdownFilterProps {
  spec: DropdownFilterSpec;
  value?: string;
  onChange: (data: DropdownFilterDTO) => void;
}

const DropdownFilter: React.FC<DropdownFilterProps> = ({
  spec,
  value,
  onChange,
}) => {
  // Apply default value on mount if no value provided and defaultValue exists
  useEffect(() => {
    if (value === undefined && spec.defaultValue && spec.defaultValue !== "") {
      onChange({ selectedChoice: spec.defaultValue });
    }
  }, [value, spec.defaultValue, onChange]);

  // Use value prop if provided, otherwise fall back to defaultValue from spec
  const selectedValue = value !== undefined ? value : (spec.defaultValue || "");

  const handleChange = (newValue: string) => {
    onChange({ selectedChoice: newValue });
  };

  return (
    <FormControl fullWidth variant="outlined" size="small">
      <InputLabel id={`${spec.filterName}-label`}>
        {spec.filterName}
      </InputLabel>
      <Select
        labelId={`${spec.filterName}-label`}
        value={selectedValue}
        label={spec.filterName}
        onChange={(e) => handleChange(e.target.value)}
      >
        <MenuItem value="">
          <em>ทั้งหมด</em>
        </MenuItem>
        {spec.choices.map((choice) => (
          <MenuItem key={choice} value={choice}>
            {choice}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default DropdownFilter;