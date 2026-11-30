import { Box, CircularProgress, Typography } from "@mui/material";

export default function LoadingSpinner() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "50vh",
        gap: 2,
      }}
    >
      <CircularProgress />

      <Typography
        variant="body2"
        color="text.secondary"
      >
        Loading...
      </Typography>
    </Box>
  );
}