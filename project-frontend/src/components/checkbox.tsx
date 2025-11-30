import React from 'react';
import { Checkbox as MuiCheckbox, FormControlLabel, Box } from '@mui/material';

export interface CheckboxProps {
  id?: string;
  name?: string;
  label?: React.ReactNode;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'default';
  size?: 'small' | 'medium';
  containerClassName?: string;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  name,
  label,
  checked,
  onChange,
  disabled = false,
  required = false,
  color = 'primary',
  size = 'medium',
  containerClassName,
  className,
}) => {
  return (
    <Box className={containerClassName}>
      <FormControlLabel
        control={
          <MuiCheckbox
            id={id}
            name={name} 
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            required={required}
            color={color}
            size={size}
            className={className}
            sx={{
              color: '#8c0016',
              '&.Mui-checked': {
                color: '#8c0016',
              },
              '&.MuiCheckbox-root': {
                borderRadius: 1,
              },
            }}
          />
        }
        label={label}
        sx={{
          '.MuiFormControlLabel-label': {
            color: 'text.primary',
          },
        }}
      />
    </Box>
  );
};

export default Checkbox;
