import { useState } from "react";
import AddHabitForm from "./component/AddHabitForm";
import HabitList from "./component/HabitList";
import HabitDays from "./component/HabitDays";

function App() {

  const [habits, setHabits] = useState([]);

  function addHabit(name) {
    const newHabit = {
      id: crypto.randomUUID(),
      name,
      completedToday: false
    };

    setHabits(prev => [...prev, newHabit]);
  }

  function toggleHabit(id) {
    setHabits(prev =>
      prev.map(habit =>
        habit.id === id
          ? { ...habit, completedToday: !habit.completedToday }
          : habit
      )
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Habit Tracker</h1>

      <AddHabitForm onAddHabit={addHabit} />
      <HabitDays />
      <HabitList habits={habits} onToggle={toggleHabit} />
    </div>
  );
}

export default App;
