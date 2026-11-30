import { useEffect, useState } from "react";
import { Alert, Box, Button, CircularProgress, Stack, Typography } from "@mui/material";
import TrainingCalendar from "../components/trainings/TrainingCalendar";
import TrainingDialog from "../components/trainings/TrainingDialogue";
import {
  addTraining, deleteTraining, getTrainingCustomers, getTrainings, updateTraining,
} from "../services/trainingService";
import type { TrainingInput } from "../services/trainingService";
import type { Customer } from "../customerTypes";
import type { TrainingInfo } from "../trainingTypes";

type DialogState = { training: TrainingInfo | null; date: Date } | null;

export default function CalendarPage() {
  const [trainings, setTrainings] = useState<TrainingInfo[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dialog, setDialog] = useState<DialogState>(null);

  useEffect(() => {
    let active = true;
    Promise.all([getTrainings(), getTrainingCustomers()])
      .then(([sessions, people]) => {
        if (active) {
          setTrainings(sessions);
          setCustomers(people);
        }
      })
      .catch(() => {
        if (active) setError("Could not load calendar data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const save = async (values: TrainingInput) => {
    setBusy(true);
    setError("");
    try {
      if (dialog?.training) {
        const { customer: _customer, ...changes } = values;
        void _customer;
        await updateTraining(dialog.training.id, changes);
      } else {
        await addTraining(values);
      }
      setDialog(null);
      setTrainings(await getTrainings());
    } catch {
      setError("Could not save or refresh the session. Please check and retry.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: number) => {
    setBusy(true);
    setError("");
    try {
      await deleteTraining(id);
      setDialog(null);
      setTrainings(await getTrainings());
    } catch {
      setError("Could not delete or refresh the session. Please check and retry.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="h4">Calendar</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {loading ? <CircularProgress /> : (
          <>
            <Box sx={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
              <Button
                variant="contained"
                onClick={() => setDialog({ training: null, date: new Date() })}
              >
                Add session
              </Button>
            </Box>
            <TrainingCalendar
              trainings={trainings}
              onAdd={(date) => setDialog({ training: null, date })}
              onEdit={(training) => setDialog({ training, date: new Date(training.date) })}
            />
          </>
        )}
      </Stack>
      {dialog && (
        <TrainingDialog
          training={dialog.training}
          initialDate={dialog.date}
          customers={customers}
          busy={busy}
          onClose={() => setDialog(null)}
          onSave={save}
          onDelete={remove}
        />
      )}
    </Box>
  );
}