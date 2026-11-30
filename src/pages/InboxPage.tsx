import {
  Alert,
  Box,
  Typography,
} from "@mui/material";

function InboxPage() {
  return (
    <Box>
      <Typography
        variant="h4"
        gutterBottom
      >
        Inbox
      </Typography>

      <Alert severity="info">
        This feature is currently under
        development.
      </Alert>

      <Typography sx={{ mt: 2 }}>
        The planned inbox will allow
        personal trainers to communicate
        with customers regarding:
      </Typography>

      <ul>
        <li>Training schedule changes</li>
        <li>Appointment requests</li>
        <li>Training feedback</li>
        <li>General customer inquiries</li>
      </ul>
    </Box>
  );
}

export default InboxPage;