import { useState } from "react";
import { Box, Button, MenuItem, Stack, TextField } from "@mui/material";
import type { Customer } from "../../customerTypes";
import type { NewTraining } from "../../hooks/useTrainings";

interface Props {
  customers: Customer[];
  onSave: (training: NewTraining) => Promise<void>;
}

export default function TrainingForm({ customers, onSave }: Props) {
  const [activity, setActivity] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [customer, setCustomer] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    try {
      await onSave({
        activity,
        date: new Date(date).toISOString(),
        duration: Number(duration),
        customer,
      });
      setActivity("");
      setDate("");
      setDuration("");
      setCustomer("");
    } catch {
      // The hook displays the error.
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Activity"
          value={activity}
          onChange={(event) => setActivity(event.target.value)}
          required
        />
        <TextField
          label="Date and time"
          type="datetime-local"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          required
        />
        <TextField
          label="Duration in minutes"
          type="number"
          value={duration}
          onChange={(event) => setDuration(event.target.value)}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          required
        />
        <TextField
          select
          label="Customer"
          value={customer}
          onChange={(event) => setCustomer(event.target.value)}
          required
        >
          {customers.map((item) => (
            <MenuItem key={item._links.self.href} value={item._links.self.href}>
              {item.firstname} {item.lastname}
            </MenuItem>
          ))}
        </TextField>
        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? "Saving..." : "Add training"}
        </Button>
      </Stack>
    </Box>
  );
}