import HabitItem from "./HabitItem";

function HabitList({ habits, onToggle }) {

  return (
    <div>
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default HabitList;
