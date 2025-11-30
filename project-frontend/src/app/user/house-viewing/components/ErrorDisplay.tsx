"use client";

import { Box, Alert, Button } from "@mui/material";

interface ErrorDisplayProps {
  type: "page" | "filters";
  error: string;
  onRetry?: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ type, error, onRetry }) => {
  if (type === "page") {
    return (
      <Box textAlign="center" py={4}>
        <Alert severity="error" sx={{ mb: 2 }}>
          เกิดข้อผิดพลาด: {error}
        </Alert>
        {onRetry && (
          <Button variant="outlined" onClick={onRetry}>
            ลองใหม่
          </Button>
        )}
      </Box>
    );
  }

  if (type === "filters") {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        ไม่สามารถโหลดตัวกรองได้: {error}
      </Alert>
    );
  }

  return null;
};

export default ErrorDisplay;