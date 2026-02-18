import { ICONS, CATEGORIES, PRIORITIES } from "../utils/icons";
import { isDateSelectable } from "../utils/date";
import { analyzeHabit } from "../utils/ai";
import { playCheckSound } from "../utils/sound";
import HabitDays from "./HabitDays";
import { Sparkles } from "lucide-react";

export default function HabitItem({ habit, onEdit, onDelete, onUpdate }) {
  function toggleDate(date) {
    if (!isDateSelectable(date)) return;

    const completedDates = habit.completedDates || [];
    const isCompleted = completedDates.includes(date);
    const completionTimestamps = habit.completionTimestamps || {};

    let updatedDates;
    let updatedTimestamps = { ...completionTimestamps };

    if (isCompleted) {
      updatedDates = completedDates.filter((d) => d !== date);
      delete updatedTimestamps[date];
    } else {
      updatedDates = [...completedDates, date];
      updatedTimestamps[date] = new Date().toISOString();
      playCheckSound(); // Play sound!
    }

    const updatedHabit = {
      ...habit,
      completedDates: updatedDates,
      completionTimestamps: updatedTimestamps,
    };

    onUpdate(habit.id, updatedHabit);
  }

  const Icon = ICONS[habit.icon] || ICONS.activity;
  const category =
    CATEGORIES.find((c) => c.id === habit.category) || CATEGORIES[0];
  const priority =
    PRIORITIES.find((p) => p.id === habit.priority) || PRIORITIES[1];

  const insight = analyzeHabit(habit);

  return (
    <div
      className="habit-item"
      style={{
        borderLeft: `4px solid ${category.color}`,
      }}
    >
      <div className="habit-header">
        <div className="habit-icon-wrapper" style={{ color: category.color }}>
          <Icon size={20} />
        </div>

        <div className="habit-info">
          <h3 className="habit-name">{habit.name}</h3>
          <div className="habit-meta">
            <span className="habit-category" style={{ color: category.color }}>
              {category.name}
            </span>
            {priority.id !== "medium" && (
              <span
                className="habit-priority"
                style={{ color: priority.color }}
              >
                {priority.name} Priority
              </span>
            )}
            <span className="habit-freq">{habit.frequency || "Daily"}</span>
          </div>
          {insight && (
            <div className="habit-insight">
              <Sparkles size={12} className="insight-icon" />
              <span>{insight.text}</span>
            </div>
          )}
        </div>

        <div className="habit-actions">
          <button onClick={() => onEdit(habit)} className="btn btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(habit.id)} className="btn btn-delete">
            Delete
          </button>
        </div>
      </div>

      <HabitDays
        completedDates={habit.completedDates}
        toggleDate={toggleDate}
      />
    </div>
  );
}
