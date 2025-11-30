import React from "react";
import { Typography, Paper } from "@mui/material";

interface HouseStatisticsProps {
  itemsCount: number;
  currentPage: number;
  totalPages: number;
}

const HouseStatistics: React.FC<HouseStatisticsProps> = ({
  itemsCount,
  currentPage,
  totalPages,
}) => {
  return (
    <Paper
      sx={{
        p: 2,
        backgroundColor: 'white',
        boxShadow: 1,
        border: '1px solid #e0e0e0',
        borderRadius: 2,
        width: '100%'
      }}
    >
      <Typography
        variant="body2"
        sx={{
          color: 'text.secondary',
          fontWeight: 500,
          textAlign: 'center'
        }}
      >
        แสดง {itemsCount} บ้าน (หน้า {currentPage} จาก {totalPages})
      </Typography>
    </Paper>
  );
};

export default HouseStatistics;