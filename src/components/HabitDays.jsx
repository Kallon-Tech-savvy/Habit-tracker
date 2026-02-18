import { getLast7Days, isDateSelectable, formatISODate, weekdayShort } from "../utils/date.js";

export default function HabitDays({ completedDates, toggleDate }) {
  const days = getLast7Days();
  const todayISO = formatISODate();

  return (
    <div className="habit-days">
      {days.map((date) => {
        const completed = completedDates?.includes(date);
        const selectable = isDateSelectable(date);
        const isToday = date === todayISO;

        return (
          <button
            key={date}
            disabled={!selectable}
            className={[
              "day-btn",
              completed && "completed",
              !selectable && "disabled",
              isToday && "today",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => toggleDate(date)}
            title={
              !selectable
                ? "This date is locked"
                : completed
                  ? "Unmark"
                  : "Mark complete"
            }
          >
            <span className="day-label">{weekdayShort(date)}</span>
            <span className="day-number">{date.slice(8)}</span>
            {isToday && <span className="today-dot" />}
          </button>
        );
      })}
    </div>
  );
}
