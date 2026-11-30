import type {
  Training,
} from "../trainingTypes";

export const getUpcomingTrainings = (
  trainings: Training[],
  limit = 5,
) => {
  const now = new Date();

  return trainings
    .filter(
      (training) =>
        new Date(training.date) > now,
    )
    .sort(
      (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime(),
    )
    .slice(0, limit);
};