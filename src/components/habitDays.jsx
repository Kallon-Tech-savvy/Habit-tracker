import { getLast7Days, isFutureDate } from "../utils/data.js";

export default function HabitDays({ completedDates, toggleDate }) {
  const days = getLast7Days();

  return (
    <div className="habit-days">
      {days.map(date => {
        const completed = completedDates?.includes(date);
        const disabled = isFutureDate(date);

        return (
          <button
            key={date}
            disabled={disabled}
            className={completed ? "day completed" : "day"}
            onClick={() => toggleDate(date)}
          >
            {date.slice(8)}
          </button>
        );
      })}
    </div>
  );
}
