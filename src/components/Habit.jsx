import HabitItem from "./HabitItem";

export default function HabitList({ habits, deleteHabit, updateHabit }) {
  if (!habits.length) {
    return <p>No habits yet.</p>;
  }

  return (
    <div>
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          deleteHabit={deleteHabit}
          updateHabit={updateHabit}
        />
      ))}
    </div>
  );
}
