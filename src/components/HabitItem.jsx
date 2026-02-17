import { useState } from "react";
import HabitDays from "./HabitDays";

export default function HabitItem({ habit, deleteHabit, updateHabit }) {
const [isEditing, setIsEditing] = useState(false);
const [name, setName] = useState(habit.name);

function saveName() {
  if (!name.trim()) return;

  updateHabit(habit.id, {
    ...habit,
    name: name.trim()
  });

  setIsEditing(false);
}


function toggleDate(date) {
  const completedDates = habit.completedDates || [];

  const isCompleted = completedDates.includes(date);

  const updatedHabit = {
    ...habit,
    completedDates: isCompleted
      ? completedDates.filter(d => d !== date)
      : [...completedDates, date]
  };

  updateHabit(habit.id, updatedHabit);
}



  function resetHabit() {
    updateHabit(habit.id, { ...habit, completedDates: [] });
  }

  return (
    <div className="habit-item">
      <div className="habit-header">
        {isEditing ? (
  <>
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
    <button onClick={saveName}>Save</button>
  </>
) : (
  <>
    <h3>{habit.name}</h3>
    <button onClick={() => setIsEditing(true)}>Edit</button>
  </>
)}


        <button onClick={() => deleteHabit(habit.id)}>Delete</button>
        <button onClick={resetHabit}>Reset</button>
      </div>

      <HabitDays
        completedDates={habit.completedDates}
        toggleDate={toggleDate}
      />
    </div>
  );
}
