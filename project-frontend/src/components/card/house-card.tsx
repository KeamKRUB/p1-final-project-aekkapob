"use client";
import React from "react";
import type { HouseStatus } from "@/models/dto/house";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
} from '@mui/material';

export type HouseCardProps = {
  imageSrc?: string;
  houseName: string;
  priceText?: string;
  description?: string;
  status?: HouseStatus;
  ctaText?: string;
  onClick?: () => void;
  className?: string;
};

const statusLabel: Record<HouseStatus, string> = {
  INVEST: "ลงทุน",
  RENTAL: "ปล่อยเช่า",
  BOTH: "ลงทุน/เช่า",
  NONE: "ทั่วไป",
};

const statusColor: Record<HouseStatus, "success" | "primary" | "secondary" | "default"> = {
  INVEST: "success",
  RENTAL: "primary",
  BOTH: "secondary",
  NONE: "default",
};

const HouseCard: React.FC<HouseCardProps> = ({
  imageSrc,
  houseName,
  priceText,
  description,
  status,
  ctaText = "ดูรายละเอียด",
  onClick,
  className = "",
}) => {
  return (
    <Card
      sx={{
        position: 'relative',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: 2,
        transition: 'all 0.2s ease-in-out',
        border: '2px solid #8c0016',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-2px)',
        }
      }}
      className={className}
      onClick={onClick}
    >
      {/* Image container */}
      <Box sx={{ position: 'relative', width: '100%', height: 240 }}>
        {imageSrc ? (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              backgroundImage: `url(${imageSrc})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            aria-label={houseName}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              backgroundColor: 'grey.200',
            }}
            aria-hidden
          />
        )}

        {/* Status badge */}
        {status && (
          <Chip
            label={statusLabel[status]}
            color={statusColor[status]}
            size="small"
            sx={{
              position: 'absolute',
              left: 8,
              top: 8,
              fontSize: '0.75rem',
              fontWeight: 600,
              zIndex: 1,
            }}
          />
        )}
      </Box>

      {/* Content */}
      <CardContent sx={{ px: 2, py: 1.5, minHeight: 320, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Typography
          variant="h6"
          sx={{
            color: '#8c0016',
            fontWeight: 600,
            mb: 1,
            fontSize: '1.1rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: '2.6em',
          }}
        >
          {houseName}
        </Typography>
        {priceText && (
          <Typography
            variant="h6"
            sx={{
              color: 'text.secondary',
              mb: 1,
              fontWeight: 500,
              fontSize: '1rem',
            }}
          >
            {priceText}
          </Typography>
        )}
        {/* Always render description area with fixed height for consistency */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            minHeight: '4.2em', // Fixed height for 3 lines to ensure consistent card heights
            mb: 2,
            flexGrow: 1,
          }}
        >
          {description || ''}
        </Typography>

        {/* CTA button */}
        <Box
          sx={{
            backgroundColor: '#d4ad28',
            color: '#1a1a1a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            py: 1.2,
            borderRadius: 1,
            transition: 'all 0.2s ease-in-out',
            cursor: 'pointer',
            mt: 'auto',
            flexShrink: 0, // Prevent button from shrinking
            '&:hover': {
              backgroundColor: '#e0b92f',
            },
          }}
        >
          {ctaText}
        </Box>
      </CardContent>
    </Card>
  );
};

export default HouseCard;
