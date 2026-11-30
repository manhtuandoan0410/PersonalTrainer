import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

interface StatsCardProps {
  title: string;
  value: string | number;
}

function StatsCard({
  title,
  value,
}: StatsCardProps) {
  return (
    <Card elevation={3}>
      <CardContent>
        <Typography
          variant="body2"
          color="text.secondary"
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          sx={{ mt: 1 }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default StatsCard;