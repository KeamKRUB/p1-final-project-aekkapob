"use client";

import { Box, Typography } from "@mui/material";
import type { HouseSummary } from "@/models/dto/house";

interface HouseGridProps {
  houses: HouseSummary[];
  formatPrice: (price?: number) => string;
  onCardClick: (houseId: number) => void;
}

const HouseGrid: React.FC<HouseGridProps> = ({ houses, formatPrice, onCardClick }) => {
  return (
    <Box mb={4}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
        }}
      >
        {houses.map((house) => (
          <Box
            key={house.houseId}
            sx={{
              width: '100%',
            }}
          >
            <Box
              sx={{
                border: "2px solid #8c0016",
                borderRadius: 2,
                overflow: "hidden",
                minHeight: 400, // Increased height to ensure button visibility
                height: '100%',
                backgroundColor: "white",
                boxShadow: 2,
                cursor: "pointer",
                transition: 'all 0.2s ease-in-out',
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  boxShadow: 4,
                  transform: "translateY(-2px)",
                },
              }}
              onClick={() => onCardClick(house.houseId)}
            >
              {/* Image container */}
              <Box sx={{ position: "relative", width: "100%", height: 240, flexShrink: 0 }}>
                {house.imageId && house.imageId.length > 0 ? (
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      backgroundImage: `url(http://localhost:8888/images/${house.imageId[0]})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      backgroundColor: "grey.200",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "grey.500",
                    }}
                  >
                    No Image
                  </Box>
                )}
              </Box>

              {/* Content */}
              <Box sx={{ p: 2, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Typography variant="h6" sx={{ color: "#8c0016", mb: 1, fontWeight: 600 }}>
                  {house.houseName || `บ้าน #${house.houseId}`}
                </Typography>
                <Typography variant="body1" sx={{ mb: 1, fontWeight: 500 }}>
                  {formatPrice(house.price)}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 2,
                    flexGrow: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    minHeight: '4.2em', // Fixed height for 3 lines of text to ensure consistent card heights
                  }}
                >
                  {house.description || ''}
                </Typography>
                <Box
                  sx={{
                    backgroundColor: "#d4ad28",
                    color: "#1a1a1a",
                    p: 1.5,
                    textAlign: "center",
                    borderRadius: 1,
                    fontWeight: 600,
                    flexShrink: 0, // Prevent button from shrinking
                    transition: "all 0.2s ease-in-out",
                    cursor: "pointer",
                    "&:hover": {
                      backgroundColor: "#e0b92f",
                      transform: "scale(1.02)",
                    },
                  }}
                >
                  ดูรายละเอียด
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default HouseGrid;