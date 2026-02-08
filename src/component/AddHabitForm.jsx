import { useState } from "react";

function AddHabitForm({ onAddHabit }) {

  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!input.trim()) return;

    onAddHabit(input);
    setInput("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter habit..."
        value={input}
        onChange={e => setInput(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddHabitForm;
