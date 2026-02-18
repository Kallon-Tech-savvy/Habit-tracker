import { useLocalStorage } from "./hooks/useLocalStorage";
import HabitList from "./components/Habit";
import Clock3D from "./components/Clock3D";
import { formatISODate } from "./utils/date";
import { useState } from "react";

function App() {
  const [habits, setHabits] = useLocalStorage("Habits", []);
  const [newHabitName, setNewHabitName] = useState("");

  function addHabit(e) {
    e.preventDefault();
    if (!newHabitName.trim()) return;

    const newHabit = {
      id: crypto.randomUUID(),
      name: newHabitName.trim(),
      createdAt: formatISODate(),
      completedDates: [],
    };

    setHabits((prev) => [...prev, newHabit]);
    setNewHabitName("");
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  function updateHabit(id, updatedHabit) {
    setHabits((prev) => prev.map((h) => (h.id === id ? updatedHabit : h)));
  }

  function resetAll() {
    if (confirm("Reset all progress?")) {
      setHabits([]);
    }
  }

  return (
    <div className="app">
      <Clock3D />

      <h1 className="app-title">
        <span>A.Kallon</span> Habit Tracker
      </h1>

      <form onSubmit={addHabit} className="add-form">
        <input
          type="text"
          placeholder="New habit..."
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          className="add-input"
        />
        <button type="submit" className="btn-add">
          Add
        </button>
      </form>

      <HabitList
        habits={habits}
        deleteHabit={deleteHabit}
        updateHabit={updateHabit}
      />

      {habits.length > 0 && (
        <button onClick={resetAll} className="reset-all">
          Reset All Progress
        </button>
      )}
    </div>
  );
}

export default App;