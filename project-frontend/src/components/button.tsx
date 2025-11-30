import React from 'react';
import { Button as MuiButton } from '@mui/material';

interface ButtonProps {
    onClick: () => void;
    onHover?: () => void;
    children: React.ReactNode;
    isBackgroundWhite?: boolean;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
    onClick,
    onHover,
    children,
    isBackgroundWhite = false,
    disabled = false,
    type = 'button'
}) => {
    return (
        <MuiButton
            variant={isBackgroundWhite ? "contained" : "outlined"}
            onClick={onClick}
            onMouseEnter={onHover}
            disabled={disabled}
            type={type}
            sx={{
                backgroundColor: isBackgroundWhite ? '#8c0016' : 'transparent',
                color: isBackgroundWhite ? 'white' : '#8c0016',
                borderColor: isBackgroundWhite ? 'transparent' : '#8c0016',
                '&:hover': {
                    backgroundColor: '#d4ad28',
                    color: '#1a1a1a',
                    borderColor: '#d4ad28',
                },
                '&:disabled': {
                    backgroundColor: 'grey.300',
                    color: 'grey.500',
                    borderColor: 'grey.300',
                }
            }}
        >
            {children}
        </MuiButton>
    );
};

export default Button;