import { useState } from "react";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import type { TrainingFormValues } from "../types";

type TrainingDialogProps = {
  customerName: string; // shown in the dialog title
  onSave: (values: TrainingFormValues) => void;
  onClose: () => void;
};

// Dialog for adding a training to a customer.
// The parent renders it only while it is open, so the form starts fresh.
export default function TrainingDialog({ customerName, onSave, onClose }: TrainingDialogProps) {
  // The picker works with Day.js objects; default to the current time
  const [date, setDate] = useState<Dayjs | null>(dayjs());
  const [activity, setActivity] = useState("");
  // Kept as a string while typing; converted to a number on save
  const [duration, setDuration] = useState("");

  const isValid =
    date !== null && date.isValid() && activity.trim() !== "" && Number(duration) > 0;

  const handleSave = () => {
    if (!date) {
      return;
    }
    onSave({
      // The API requires an ISO-8601 date string
      date: date.toISOString(),
      activity: activity.trim(),
      duration: Number(duration),
    });
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>New training for {customerName}</DialogTitle>
      <DialogContent>
        <DateTimePicker
          label="Date and time"
          value={date}
          onChange={setDate}
          ampm={false} // 24-hour clock
          format="DD.MM.YYYY HH:mm"
          slotProps={{ textField: { fullWidth: true, margin: "dense" } }}
        />
        <TextField
          required
          fullWidth
          margin="dense"
          label="Activity"
          value={activity}
          onChange={e => setActivity(e.target.value)}
        />
        <TextField
          required
          fullWidth
          margin="dense"
          label="Duration (min)"
          type="number"
          value={duration}
          onChange={e => setDuration(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} disabled={!isValid} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}