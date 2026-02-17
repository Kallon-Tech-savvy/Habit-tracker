import { useLocalStorage } from "./hooks/useLocalStorage";
import HabitList from "./components/Habit";
import { formatISODate } from "./utils/data";
import { useState } from 'react';

function App(){
  const [habits, setHabits] = useLocalStorage("Habits", []);
  const [newHabitName, setNewHabitName] = useState("");

  function addHabit(e){
    e.preventDefault();
    if (!newHabitName.trim()) return;

    const newHabit = {
      id: crypto.randomUUID(),
      name: newHabitName.trim(),
      createdAt: formatISODate(),
      completeDates: []
    };

    setHabits(prev => [...prev, newHabit]);
    setNewHabitName("");
  }

  function deleteHabit(id){
    setHabits(prev => prev.filter(habits => habits.id !== id));
  }

  function updateHabit(id, updatedHabit){
    setHabits(prev => prev.map(
      h => (h.id === id ? updatedHabit : h)
    ));
  }

  function resetAll(){
    if(confirm("Reset all progress?")){
      setHabits([]);
    }
  }

  return (
    <div className="app">
      <h1>A.Kallon Habit Tracker</h1>

      <form onSubmit={addHabit}>
        <input type="text"
                placeholder="New Habit..."
                value={newHabitName}
                onChange={e => setNewHabitName(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <HabitList habits={habits}
                  deleteHabit={deleteHabit}
                  updateHabit={updateHabit}
      />

      {habits.length > 0 && (
        <button onClick={resetAll} className="reset">
          Reset All
        </button>
      )}
    </div>
  )
}

export default App;