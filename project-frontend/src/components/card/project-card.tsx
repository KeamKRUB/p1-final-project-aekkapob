"use client";
import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Box,
  Typography,
} from '@mui/material';

export type ProjectCardProps = {
  imageSrc?: string;
  title: string;
  priceRange: string; // e.g. "3.5 - 4 ล้านบาท"
  ctaText?: string; // default: "สนใจโครงการ"
  onClick?: () => void;
  className?: string;
};

/**
 * ProjectCard
 * - Big image on top
 * - White info area with title (red) + price (gray)
 * - Yellow bar with CTA that slides up on hover (initially hidden)
 */
const ProjectCard: React.FC<ProjectCardProps> = ({
  imageSrc,
  title,
  priceRange,
  ctaText = "สนใจโครงการ",
  onClick,
  className = "",
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: 320,
        overflow: 'hidden',
        borderRadius: 3,
        border: '2px solid #8c0016',
        p: 0.5,
      }}
      className={className}
    >
      <Card
        sx={{
          position: 'relative',
          borderRadius: 2,
          overflow: 'hidden',
          backgroundColor: 'white',
        }}
      >
        <CardActionArea onClick={onClick}>
          {/* Image */}
          {imageSrc ? (
            <CardMedia
              component="div"
              sx={{
                height: 220,
                width: '100%',
                backgroundImage: `url(${imageSrc})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              aria-label={title}
            />
          ) : (
            <Box
              sx={{
                height: 220,
                width: '100%',
                backgroundColor: 'grey.300',
              }}
              aria-hidden
            />
          )}

          {/* Info area */}
          <CardContent
            sx={{
              px: 3,
              py: 2,
              textAlign: 'center',
              transition: 'transform 0.3s ease-out',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: '#8c0016',
                fontWeight: 600,
                fontSize: '1.25rem',
                mb: 1,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'text.secondary',
                fontSize: '1.125rem',
                mt: 1,
              }}
            >
              {priceRange}
            </Typography>
          </CardContent>

          {/* Yellow CTA bar */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 56,
              backgroundColor: '#d4ad28',
              color: '#1a1a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              transform: 'translateY(100%)',
              transition: 'transform 0.3s ease-out',
              '&:hover': {
                backgroundColor: '#e0b92f',
                transform: 'translateY(100%) scaleY(1.05)',
              },
            }}
          >
            {ctaText}
          </Box>
        </CardActionArea>
      </Card>
    </Box>
  );
};

export default ProjectCard;
