import HabitItem from "./HabitItem";
import EmptyState from "./EmptyState";

export default function HabitList({ habits, onDelete, onUpdate, onEdit, onCreate }) {
  if (!habits.length) {
    return <EmptyState onCreate={onCreate} />;
  }

  return (
    <div>
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
