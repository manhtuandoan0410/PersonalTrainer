import { Calendar, dayjsLocalizer } from "react-big-calendar";
import dayjs from "dayjs";
import "react-big-calendar/lib/css/react-big-calendar.css";
import type { TrainingInfo } from "../../trainingTypes";

const localizer = dayjsLocalizer(dayjs);

interface Props {
  trainings: TrainingInfo[];
  onAdd: (date: Date) => void;
  onEdit: (training: TrainingInfo) => void;
}

export default function TrainingCalendar({ trainings, onAdd, onEdit }: Props) {
  const events = trainings.map((training) => {
    const start = new Date(training.date);
    return {
      id: training.id,
      title: `${training.customer?.firstname ?? ""} ${training.customer?.lastname ?? ""} - ${training.activity}`,
      start,
      end: new Date(start.getTime() + training.duration * 60_000),
      training,
    };
  });

  return (
    <Calendar
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 800 }}
      views={["month", "week", "day"]}
      defaultView="week"
      selectable
      onSelectSlot={({ start }) => onAdd(start)}
      onSelectEvent={(event) => onEdit(event.training)}
    />
  );
}