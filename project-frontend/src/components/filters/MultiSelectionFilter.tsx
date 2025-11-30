import React, { useEffect } from "react";
import {
  FormControl,
  FormGroup,
  FormControlLabel,
  Checkbox as MuiCheckbox,
  Typography
} from "@mui/material";
import type {
  MultiSelectionFilterSpec,
  MultiSelectionDTO,
} from "@/models/dto/filter";

interface MultiSelectionFilterProps {
  spec: MultiSelectionFilterSpec;
  value?: MultiSelectionDTO;
  onChange: (data: MultiSelectionDTO) => void;
}

const MultiSelectionFilter: React.FC<MultiSelectionFilterProps> = ({
  spec,
  value,
  onChange,
}) => {
  // Apply default value on mount if no value provided and defaultChoices exist
  useEffect(() => {
    if (!value && spec.defaultChoices && spec.defaultChoices.length > 0) {
      onChange({
        selectedChoices: spec.defaultChoices.map(choice => ({ value: choice }))
      });
    }
  }, [value, spec.defaultChoices, onChange]);

  const selectedChoices =
    value?.selectedChoices?.map((c) => c.value) || spec.defaultChoices || [];

  const handleToggle = (choice: string) => {
    const isSelected = selectedChoices.includes(choice);
    const newSelected = isSelected
      ? selectedChoices.filter((c) => c !== choice)
      : [...selectedChoices, choice];

    // Backend expects format: { selectedChoices: [{ value: "..." }, ...] }
    onChange({
      selectedChoices: newSelected.map((c) => ({ value: c })),
    });
  };

  return (
    <FormControl component="fieldset" fullWidth>
      <Typography variant="subtitle2" component="label" gutterBottom>
        {spec.filterName}
      </Typography>
      <FormGroup>
        {spec.choices.map((choice) => (
          <FormControlLabel
            key={choice}
            control={
              <MuiCheckbox
                checked={selectedChoices.includes(choice)}
                onChange={() => handleToggle(choice)}
                size="small"
              />
            }
            label={choice}
          />
        ))}
      </FormGroup>
    </FormControl>
  );
};

export default MultiSelectionFilter;
