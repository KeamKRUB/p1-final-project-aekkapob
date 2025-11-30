import React from "react";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";
import type {
  SingleSelectionFilterSpec,
  SingleSelectionFilterDTO,
} from "@/models/dto/filter";

interface SingleSelectionFilterProps {
  spec: SingleSelectionFilterSpec;
  value?: string;
  onChange: (data: SingleSelectionFilterDTO) => void;
}

const SingleSelectionFilter: React.FC<SingleSelectionFilterProps> = ({
  spec,
  value,
  onChange,
}) => {
  const handleChange = (choice: string) => {
    onChange({ selectedChoices: choice });
  };

  return (
    <FormControl component="fieldset" fullWidth>
      <Typography variant="subtitle2" component="label" gutterBottom>
        {spec.filterName}
      </Typography>
      <RadioGroup
        value={value || ""}
        onChange={(e) => handleChange(e.target.value)}
      >
        {spec.choices.map((choice) => (
          <FormControlLabel
            key={choice}
            value={choice}
            control={<Radio size="small" />}
            label={choice}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
};

export default SingleSelectionFilter;
