import { useEffect, useState } from "react";

import {
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

import StatsCard from "../components/dashboard/StatsCard";
import Charts from "../components/dashboard/Charts";

import { getTrainings } from "../services/trainingService";

import type { TrainingInfo } from "../trainingTypes";

function DashboardPage() {
  const [trainings, setTrainings] = useState<TrainingInfo[]>([]);

  useEffect(() => {
    getTrainings().then(setTrainings).catch(console.error);
  }, []);

  const now = new Date();

  const todaysTrainings = trainings.filter(
    (training) => new Date(training.date).toDateString() === now.toDateString(),
  );

  const upcomingTrainings = [...trainings]
    .filter((training) => new Date(training.date).getTime() > now.getTime())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const nextSevenDays = new Date();

  nextSevenDays.setDate(nextSevenDays.getDate() + 7);

  const weeklyTrainings = trainings.filter((training) => {
    const trainingDate = new Date(training.date);

    return trainingDate >= now && trainingDate <= nextSevenDays;
  });

  const chartData = Object.entries(
    trainings.reduce((totals: Record<string, number>, training) => {
      totals[training.activity] =
        (totals[training.activity] || 0) + training.duration;

      return totals;
    }, {}),
  ).map(([activity, duration]) => ({
    activity,
    duration,
  }));

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={4}>
          <StatsCard title="Total Trainings" value={trainings.length} />
        </Grid>

        <Grid size={4}>
          <StatsCard title="Today's Trainings" value={todaysTrainings.length} />
        </Grid>

        <Grid size={4}>
          <StatsCard
            title="Upcoming This Week"
            value={weeklyTrainings.length}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={8}>
          <Paper
            sx={{
              p: 3,
              height: "100%",
            }}
          >
            <Typography variant="h6" gutterBottom>
              Activity Statistics
            </Typography>

            <Charts data={chartData} />
          </Paper>
        </Grid>

        <Grid size={4}>
          <Paper
            sx={{
              p: 3,
              height: "100%",
            }}
          >
            <Typography variant="h6" gutterBottom>
              Next Appointments
            </Typography>

            <List>
              {upcomingTrainings.map((training) => (
                <ListItem key={training.id} disablePadding>
                  <ListItemText
                    primary={`${training.customer.firstname} ${training.customer.lastname}`}
                    secondary={`${training.activity} • ${new Date(
                      training.date,
                    ).toLocaleString()}`}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}

export default DashboardPage;
