import { useState, useId } from "react";
import plusIcon from "../assets/plus.svg";

function AddHabit() {
  const [habit, setHabit] = useState("");
  const [habitList, setHabitList] = useState([]);
  const habitId = useId();

  function handleAddHabit(e) {
    e.preventDefault();

    if (!habit.trim()) return;

    setHabitList(prev => [...prev, habit]);
    setHabit("");
  }

  return (
    <>
      <form onSubmit={handleAddHabit}>
        <label htmlFor={habitId}>Add Habit</label>

        <input
          type="text"
          id={habitId}
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
        />

        <button type="submit" style={{
          marginLeft: "4px",
          background: "transparent",
          border: "hotpink 1px inset",
          borderRadius: "6px"
        }}>
          <img
            src={plusIcon}
            alt="Add habit"
            style={{ width: 16, height: 16 }}
          />
        </button>
      </form>

      {habitList.map((h, index) => (
        <p key={index}>{h}</p>
      ))}
    </>
  );
}

export default AddHabit;
