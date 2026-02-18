import { useState, useEffect } from "react";
import HabitDays from "./HabitDays";
import { isDateSelectable } from "../utils/date";

export default function HabitItem({ habit, deleteHabit, updateHabit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(habit.name);

  // Keep local edit name in sync when the prop changes
  useEffect(() => {
    if (!isEditing) {
      setEditName(habit.name);
    }
  }, [habit.name, isEditing]);

  function saveName() {
    if (!editName.trim()) return;

    updateHabit(habit.id, {
      ...habit,
      name: editName.trim(),
    });

    setIsEditing(false);
  }

  function toggleDate(date) {
    // Defensive guard — block future and >48hr-old dates
    if (!isDateSelectable(date)) return;

    const completedDates = habit.completedDates || [];
    const isCompleted = completedDates.includes(date);

    const updatedHabit = {
      ...habit,
      completedDates: isCompleted
        ? completedDates.filter((d) => d !== date)
        : [...completedDates, date],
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
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="edit-input"
            />
            <button onClick={saveName} className="btn btn-save">Save</button>
          </>
        ) : (
          <>
            <h3 className="habit-name">{habit.name}</h3>
            <button onClick={() => setIsEditing(true)} className="btn btn-edit">Edit</button>
          </>
        )}

        <button onClick={() => deleteHabit(habit.id)} className="btn btn-delete">Delete</button>
        <button onClick={resetHabit} className="btn btn-reset">Reset</button>
      </div>

      <HabitDays
        completedDates={habit.completedDates}
        toggleDate={toggleDate}
      />
    </div>
  );
}
