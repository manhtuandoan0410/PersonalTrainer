import { useCallback, useEffect, useState } from "react";
import { Alert, Box, Button, CircularProgress, Typography } from "@mui/material";
import TrainingTable from "../components/trainings/TrainingTable";
import TrainingDialog from "../components/trainings/TrainingDialogue";
import {
  addTraining,
  deleteTraining,
  getTrainingCustomers,
  getTrainings,
} from "../services/trainingService";
import type { TrainingInput } from "../services/trainingService";
import type { Customer } from "../customerTypes";
import type { TrainingInfo } from "../trainingTypes";

export default function TrainingPage() {
  const [trainings, setTrainings] = useState<TrainingInfo[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  // Reload the table after a successful add or delete
  const refresh = useCallback(async () => {
    setTrainings(await getTrainings());
  }, []);

  // `active` stops state updates if the page unmounts before the requests finish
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
        if (active) setError("Could not load trainings.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Add a training, close the dialog and reload the table
  const handleSave = async (values: TrainingInput) => {
    setBusy(true);
    setError("");
    try {
      await addTraining(values);
      setOpen(false);
      await refresh();
    } catch {
      setError("Could not add or refresh the training. Please retry.");
    } finally {
      setBusy(false);
    }
  };

  // Ask for confirmation, delete by id, then reload the table
  const handleDelete = async (training: TrainingInfo) => {
    if (!window.confirm("Delete this training?")) return;
    setError("");
    try {
      await deleteTraining(training.id);
      await refresh();
    } catch {
      setError("Could not delete or refresh the training. Please retry.");
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Trainings
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading ? (
        <CircularProgress />
      ) : (
        <>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <Button variant="contained" onClick={() => setOpen(true)}>
              Add Training
            </Button>
          </Box>
          <TrainingTable trainings={trainings} onDelete={handleDelete} />
        </>
      )}
      {open && (
        <TrainingDialog
          training={null}
          initialDate={new Date()}
          customers={customers}
          busy={busy}
          onClose={() => setOpen(false)}
          onSave={handleSave}
          onDelete={async () => {}}
        />
      )}
    </Box>
  );
}