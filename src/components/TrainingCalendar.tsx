import { useState, useEffect, useMemo } from "react";
import { Calendar, dayjsLocalizer } from "react-big-calendar";
import type { View } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import dayjs from "dayjs";
import "dayjs/locale/en-gb"; // 24-hour clock and weeks starting on Monday
import Paper from "@mui/material/Paper";
import type { TrainingData } from "../types";
import { getTrainings } from "../api";
import PageHeader from "./PageHeader";

// The shape of an event that the calendar understands
type CalendarEvent = {
  title: string;
  start: Date;
  end: Date;
};

// Lets react-big-calendar use Day.js for dates
const localizer = dayjsLocalizer(dayjs);

// Month, week, day and agenda views, as in the example screenshot
const calendarViews: View[] = ["month", "week", "day", "agenda"];

// Colour the events with the app's main colour
const eventStyle = () => ({
  style: { backgroundColor: "#0f766e", border: 0 },
});

// Turn a training into a calendar event: "Activity / Customer name".
// The end time is the start time plus the duration in minutes.
function toCalendarEvent(training: TrainingData): CalendarEvent {
  const customerName = training.customer
    ? `${training.customer.firstname} ${training.customer.lastname}`
    : "No customer";

  return {
    title: `${training.activity} / ${customerName}`,
    start: dayjs(training.date).toDate(),
    end: dayjs(training.date).add(training.duration, "minute").toDate(),
  };
}

// Calendar page: all trainings in a monthly, weekly and daily calendar
export default function TrainingCalendar() {
  const [trainings, setTrainings] = useState<TrainingData[]>([]);

  // The shown date and view are kept in state, so the Today, Back and Next
  // buttons and the Month, Week, Day and Agenda buttons always work
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState<View>("week");

  useEffect(() => {
    getTrainings()
      .then(data => setTrainings(data))
      .catch(err => console.error(err));
  }, []);

  // Convert only when the trainings change, not on every render
  const events = useMemo(() => trainings.map(toCalendarEvent), [trainings]);

  return (
    <>
      <PageHeader
        title="Calendar"
        subtitle="All trainings by month, week and day"
      />
      <Paper elevation={0} sx={{ p: 2, border: "1px solid #e2e8f0" }}>
        <div style={{ height: 650 }}>
          <Calendar
            localizer={localizer}
            culture="en-gb"
            events={events}
            startAccessor="start"
            endAccessor="end"
            views={calendarViews}
            view={view}
            onView={setView}
            date={date}
            onNavigate={setDate}
            eventPropGetter={eventStyle}
          />
        </div>
      </Paper>
    </>
  );
}