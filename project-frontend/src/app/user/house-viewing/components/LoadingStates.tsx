"use client";

import { Box, CircularProgress, Typography } from "@mui/material";

interface LoadingStatesProps {
  type: "page" | "filters";
}

const LoadingStates: React.FC<LoadingStatesProps> = ({ type }) => {
  if (type === "page") {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (type === "filters") {
    return (
      <Typography variant="body2" color="text.secondary" textAlign="center" py={2}>
        กำลังโหลดตัวกรอง...
      </Typography>
    );
  }

  return null;
};

export default LoadingStates;