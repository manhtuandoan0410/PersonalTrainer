import type { TrainingInfo } from "../trainingTypes";

export const activityStatistics = (
  trainings: TrainingInfo[]
) => {
  const counts: Record<string, number> = {};

  trainings.forEach((training) => {
    counts[training.activity] =
      (counts[training.activity] || 0) + 1;
  });

  return Object.entries(counts).map(
    ([activity, count]) => ({
      activity,
      count,
    })
  );
};