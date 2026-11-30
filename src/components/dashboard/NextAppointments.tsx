import {
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

import type {
  TrainingInfo,
} from "../../trainingTypes";

interface Props {
  trainings: TrainingInfo[];
}

function NextAppointments({
  trainings,
}: Props) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
      >
        Upcoming Sessions
      </Typography>

      <List>
        {trainings.map(
          (training) => (
            <ListItem
              key={training.id}
            >
              <ListItemText
                primary={
                  `${training.customer.firstname} ${training.customer.lastname}`
                }
                secondary={
                  `${training.activity} • ${new Date(
                    training.date,
                  ).toLocaleString()}`
                }
              />
            </ListItem>
          ),
        )}
      </List>
    </Paper>
  );
}

export default NextAppointments;