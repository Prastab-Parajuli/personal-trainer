import _ from "lodash";
import type { TrainingData } from "../types";

// One bar in the chart: an activity and its total minutes
export type ActivityStat = {
  activity: string;
  minutes: number;
};

// Groups the trainings by activity and sums the durations of each group,
// e.g. [{ activity: "Spinning", minutes: 240 }, ...] with the biggest first
export function getMinutesByActivity(trainings: TrainingData[]): ActivityStat[] {
  // { "Spinning": [training, training], "Zumba": [training], ... }
  const trainingsByActivity = _.groupBy(trainings, training =>
    training.activity.trim(),
  );

  const stats = _.map(trainingsByActivity, (activityTrainings, activity) => ({
    activity,
    minutes: _.sumBy(activityTrainings, "duration"),
  }));

  return _.orderBy(stats, "minutes", "desc");
}