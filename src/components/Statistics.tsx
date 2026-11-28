import { useState, useEffect, useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { TrainingData } from "../types";
import { getTrainings } from "../api";
import { getMinutesByActivity } from "../utils/activityStats";
import PageHeader from "./PageHeader";

// Statistics page: bar chart of the total minutes of each activity
export default function Statistics() {
  const [trainings, setTrainings] = useState<TrainingData[]>([]);

  useEffect(() => {
    getTrainings()
      .then(data => setTrainings(data))
      .catch(err => console.error(err));
  }, []);

  // Recalculate only when the trainings change, not on every render
  const stats = useMemo(() => getMinutesByActivity(trainings), [trainings]);

  return (
    <>
      <PageHeader
        title="Statistics"
        subtitle="Total minutes of training by activity"
      />
      <Paper elevation={0} sx={{ p: 2, border: "1px solid #e2e8f0" }}>
        {stats.length === 0 ? (
          <Typography color="text.secondary">No trainings to show yet.</Typography>
        ) : (
          <div style={{ height: 500 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats} margin={{ top: 16, right: 16, left: 16, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="activity" />
                <YAxis
                  label={{
                    value: "Duration (min)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip />
                <Bar
                  dataKey="minutes"
                  name="Minutes"
                  fill="#0f766e"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Paper>
    </>
  );
}