import type { TrainingInfo } from "../../trainingTypes";
import TrainingTable from "./TrainingTable";
import { getTrainingsWithCustomers } from "../../services/trainingService";
import { useEffect, useState } from "react";
import ErrorMessage from "../common/ErrorMessage";
import LoadingSpinner from "../common/LoadingSpinner";

// Fetch trainings on mount; show a spinner, then an error or the table
function TrainingList() {
  const [trainings, setTrainings] = useState<TrainingInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTrainingsWithCustomers()
      .then(setTrainings)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return <TrainingTable trainings={trainings} />;
}

export default TrainingList;
