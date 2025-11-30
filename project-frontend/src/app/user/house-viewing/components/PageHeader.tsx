"use client";

import { Box, Typography } from "@mui/material";
import SearchForm from "@/components/ui/search-form";

interface PageHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}) => {
  return (
    <>
      {/* Header */}
      <Box textAlign="center" mb={{ xs: 3, sm: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          fontWeight={600}
          sx={{
            fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.5rem" },
          }}
        >
          ชมบ้านและอสังหาริมทรัพย์
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={2}>
          ค้นหาและชมบ้านที่คุณสนใจ พร้อมลงทะเบียนเข้าชมได้ทันที
        </Typography>
      </Box>

      {/* Search */}
      <Box mb={4}>
        <SearchForm
          value={searchQuery}
          onChange={onSearchChange}
          onSubmit={onSearchSubmit}
          placeholder="ค้นหาชื่อบ้าน, โครงการ, หรือคำอธิบาย..."
          buttonText="ค้นหา"
        />
      </Box>
    </>
  );
};

export default PageHeader;