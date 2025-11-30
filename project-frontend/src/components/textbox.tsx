import React from 'react';
import { TextField } from '@mui/material';

export interface TextBoxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'placeholder'> {
  /** Placeholder/Hint text shown when the input is empty */
  hintText?: string;
  /** When true, the input masks characters like a password field */
  isPassword?: boolean;
  /** Optional additional class names for styling */
  className?: string;
  /** When true, shows the input in error state */
  error?: boolean;
  /** Helper text to display below the input */
  helperText?: string;
  /** Label for the input field */
  label?: string;
}

const TextBox: React.FC<TextBoxProps> = ({
  hintText = '',
  isPassword = false,
  className,
  type,
  error = false,
  helperText,
  label,
  ...rest
}) => {
  // If isPassword is provided, override the type accordingly, otherwise fall back to provided `type` or 'text'
  const resolvedType = isPassword ? 'password' : type ?? 'text';

  // Filter out props that are incompatible with TextField
  const { color, ...filteredRest } = rest as any;

  return (
    <TextField
      type={resolvedType}
      placeholder={hintText}
      label={label}
      helperText={helperText}
      error={error}
      variant="outlined"
      fullWidth
      className={className}
      {...filteredRest}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          '&.Mui-focused fieldset': {
            borderColor: '#d4ad28',
          },
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: '#d4ad28',
        },
        '& .MuiInputBase-input': {
          py: 1.5,
        },
      }}
      {...rest}
    />
  );
};

export default TextBox;
