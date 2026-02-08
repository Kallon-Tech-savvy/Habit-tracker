import { useState } from "react";

function HabitDays() {

  const [days, setDays] = useState([
    { id: 1, label: "Today", completed: false },
    { id: 2, label: "Tomorrow", completed: false },
    { id: 3, label: "Wed", completed: false }
  ]);

  function toggleDay(id) {
    setDays(prev =>
      prev.map(day =>
        day.id === id
          ? { ...day, completed: !day.completed }
          : day
      )
    );
  }

  return (
    <div style={{ display: "flex", gap: "12px" }}>
      {days.map(day => (
        <button
          key={day.id}
          onClick={() => toggleDay(day.id)}
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            border: "2px solid purple",
            background: day.completed ? "purple" : "transparent",
            color: day.completed ? "white" : "purple",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease"
          }}
        >
          {day.completed ? "✓" : day.label}
        </button>
      ))}
    </div>
  );
}

export default HabitDays;
