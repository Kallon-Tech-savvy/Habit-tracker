function HabitItem({ habit, onToggle }) {

  return (
    <div style={{ marginTop: "10px" }}>
      <button
        onClick={() => onToggle(habit.id)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "2px solid purple",
          background: habit.completedToday ? "purple" : "transparent",
          color: habit.completedToday ? "white" : "purple",
          cursor: "pointer"
        }}
      >
        {habit.completedToday ? "✓ " : ""} {habit.name}
      </button>
    </div>
  );
}

export default HabitItem;
