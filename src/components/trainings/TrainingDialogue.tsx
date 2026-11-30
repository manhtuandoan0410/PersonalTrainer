import { useState } from "react";
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle,
  MenuItem, Stack, TextField,
} from "@mui/material";
import type { Customer } from "../../customerTypes";
import type { TrainingInfo } from "../../trainingTypes";
import type { TrainingInput } from "../../services/trainingService";

interface Props {
  training: TrainingInfo | null;
  initialDate: Date;
  customers: Customer[];
  busy: boolean;
  onClose: () => void;
  onSave: (values: TrainingInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

function localDateTime(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

export default function TrainingDialog({
  training, initialDate, customers, busy, onClose, onSave, onDelete,
}: Props) {
  const [activity, setActivity] = useState(training?.activity ?? "");
  const [date, setDate] = useState(
    localDateTime(training ? new Date(training.date) : initialDate)
  );
  const [duration, setDuration] = useState(String(training?.duration ?? 60));
  const [customer, setCustomer] = useState("");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSave({
      activity: activity.trim(),
      date: new Date(date).toISOString(),
      duration: Number(duration),
      customer,
    });
  };

  return (
    <Dialog open onClose={busy ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={submit}>
        <DialogTitle>{training ? "Edit session" : "Add session"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Activity" value={activity} required
              onChange={(event) => setActivity(event.target.value)}
            />
            <TextField
              label="Date and time" type="datetime-local" value={date} required
              slotProps={{ inputLabel: { shrink: true } }}
              onChange={(event) => setDate(event.target.value)}
            />
            <TextField
              label="Duration (minutes)" type="number" value={duration} required
              slotProps={{ htmlInput: { min: 1, step: 1 } }}
              onChange={(event) => setDuration(event.target.value)}
            />
            {!training && (
              <TextField
                select label="Customer" value={customer} required
                onChange={(event) => setCustomer(event.target.value)}
              >
                {customers.map((item) => (
                  <MenuItem key={item._links.self.href} value={item._links.self.href}>
                    {item.firstname} {item.lastname}
                  </MenuItem>
                ))}
              </TextField>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          {training && (
            <Button
              color="error"
              disabled={busy}
              onClick={() => {
                if (window.confirm("Delete this session?")) {
                  void onDelete(training.id);
                }
              }}
            >
              Delete
            </Button>
          )}
          <Button onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={busy || !activity.trim()}>
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}