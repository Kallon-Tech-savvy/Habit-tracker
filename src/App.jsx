import { useState, useEffect, useRef } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useGamification } from "./hooks/useGamification";
import { useProfile } from "./hooks/useProfile";
import HabitList from "./components/Habit";
import Clock3D from "./components/Clock3D";
import GamificationBar from "./components/GamificationBar";
import DailyScore from "./components/DailyScore";
import AchievementPopup from "./components/AchievementPopup";
import AchievementGallery from "./components/AchievementGallery";
import UserProfile from "./components/UserProfile";
import HabitEditor from "./components/HabitEditor";
import { formatISODate } from "./utils/date";
import { Plus } from "lucide-react";
import confetti from "canvas-confetti";
import { playLevelUpSound, playAchievementSound } from "./utils/sound";

function App() {
  const [habits, setHabits] = useLocalStorage("Habits", []);
  const [showGallery, setShowGallery] = useState(false);

  // Editor State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  // Gamification (Derived from habits)
  const { gamification, level, newlyUnlocked, dismissUnlocked, resetGamification } =
    useGamification(habits);

  const { profile, updateProfile } = useProfile();
  const prevLevel = useRef(level);

  // Effect: Level Up Celebration
  useEffect(() => {
    if (level > prevLevel.current) {
      playLevelUpSound();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#6366f1", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"]
      });
    }
    prevLevel.current = level;
  }, [level]);

  // Effect: Achievement Sound
  useEffect(() => {
    if (newlyUnlocked.length > 0) {
      playAchievementSound();
    }
  }, [newlyUnlocked]);

  function openCreator() {
    setEditingHabit(null);
    setIsEditorOpen(true);
  }

  function openEditor(habit) {
    setEditingHabit(habit);
    setIsEditorOpen(true);
  }

  function closeEditor() {
    setIsEditorOpen(false);
    setEditingHabit(null);
  }

  function handleSaveHabit(habitData) {
    if (editingHabit) {
      // Update existing
      updateHabit(editingHabit.id, { ...editingHabit, ...habitData });
    } else {
      // Create new
      const newHabit = {
        id: crypto.randomUUID(),
        createdAt: formatISODate(),
        completedDates: [],
        ...habitData,
      };

      setHabits((prev) => {
        const updated = [...prev, newHabit];
        return updated;
      });
    }
    closeEditor();
  }

  function deleteHabit(id) {
    if (confirm("Are you sure you want to delete this habit?")) {
      setHabits((prev) => prev.filter((h) => h.id !== id));
    }
  }

  function updateHabit(id, updatedHabit) {
    setHabits((prev) => {
      const updated = prev.map((h) => (h.id === id ? updatedHabit : h));
      return updated;
    });
  }

  function resetAll() {
    if (confirm("Reset all progress? This will clear habits, XP, and achievements.")) {
      setHabits([]);
      resetGamification();
    }
  }

  const greeting = profile.displayName
    ? `${profile.displayName}'s`
    : "A.Kallon";

  return (
    <div className="app">
      {/* Achievement unlock popup */}
      <AchievementPopup
        achievements={newlyUnlocked}
        onDismiss={dismissUnlocked}
      />

      {/* Editor Modal */}
      {isEditorOpen && (
        <HabitEditor
          key={editingHabit ? editingHabit.id : "new-habit"}
          initialData={editingHabit}
          onSave={handleSaveHabit}
          onCancel={closeEditor}
          isNew={!editingHabit}
        />
      )}

      {/* Header: Clock + Title */}
      <Clock3D />
      <h1 className="app-title">
        <span>{greeting}</span> Habit Tracker
      </h1>

      {/* User profile / settings */}
      <UserProfile profile={profile} updateProfile={updateProfile} />

      {/* Gamification bar */}
      <GamificationBar gamification={gamification} level={level} />

      {/* Daily progress + add button */}
      <div className="top-row">
        <DailyScore habits={habits} />
        <button className="btn-create-habit" onClick={openCreator}>
          <div className="btn-create-icon">
            <Plus size={24} />
          </div>
          <span>Add New Habit</span>
        </button>
      </div>

      {/* Habit list */}
      <HabitList
        habits={habits}
        onDelete={deleteHabit}
        onUpdate={updateHabit}
        onEdit={openEditor}
        onCreate={openCreator}
      />

      {/* Footer actions */}
      <div className="app-footer">
        <button
          onClick={() => setShowGallery(!showGallery)}
          className="btn-gallery"
        >
          {showGallery ? "Hide" : "Show"} Achievements
        </button>

        {habits.length > 0 && (
          <button onClick={resetAll} className="reset-all">
            Reset All
          </button>
        )}
      </div>

      {/* Achievement gallery */}
      {showGallery && (
        <AchievementGallery
          unlockedIds={gamification.unlockedAchievements}
        />
      )}
    </div>
  );
}

export default App;
