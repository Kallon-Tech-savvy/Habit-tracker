# 🟣 Simple Habit Tracker (Production-Grade Learning Project)

A minimal yet production-minded Habit Tracker built with React.
This project is designed not just to *work*, but to **teach you how real-world React apps are structured, scaled, and reasoned about**.

---

## 🎯 Project Goals

* Learn React by building a real product
* Apply production-grade patterns early
* Understand state, immutability, and data flow
* Avoid toy examples and fragile architecture
* Build confidence in frontend system thinking

This is a **learning-first, production-aware** project.

---

## ✨ Features

* Add new habits
* Toggle daily completion (check / uncheck)
* Visual feedback for completed habits
* Clean component separation
* Immutable state updates
* Accessible, keyboard-friendly UI

> Persistence, streaks, and calendar views will be added incrementally.

---

## 🧠 What You’ll Learn

By working through this project, you will learn:

* Controlled form inputs
* State lifting and single source of truth
* Immutable state updates (`map`, `filter`, spread)
* Component composition
* Event handling in React
* Production naming conventions
* Scalable data modeling
* UI driven by state (not DOM hacks)

---

## 🏗️ Tech Stack

* **React** (functional components + hooks)
* **Vite** (fast dev server)
* **JavaScript (ES6+)**
* Optional: Tailwind CSS (future phase)

---

## 📁 Project Structure

```text
src/
├── App.jsx                # Root component (single source of truth)
├── AddHabitForm.jsx       # Controlled input form
├── HabitList.jsx          # Renders list of habits
├── HabitItem.jsx          # Individual habit toggle UI
├── main.jsx               # App entry point
```

Each component has **one responsibility**. This mirrors real production codebases.

---

## 🧩 Data Model

Habits are represented as plain objects:

```js
{
  id: string,
  name: string,
  completedToday: boolean
}
```

Why this matters:

* Easy to extend (dates, streaks, analytics)
* Predictable rendering
* Backend-friendly structure

---

## 🔁 State Flow (Critical Concept)

```
App (owns habits state)
 ├── AddHabitForm (adds habits)
 └── HabitList
      └── HabitItem (toggles completion)
```

* All data lives in **App**
* Child components communicate via callbacks
* No component mutates state directly

This is how scalable React apps are built.

---

## ▶️ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Open in browser

```
http://localhost:5173
```

---

## ✅ Example Usage

* Type a habit name (e.g. `Read`, `Exercise`)
* Click **Add**
* Click the habit button to mark it complete
* Click again to unmark

UI always reflects application state.

---

## ♿ Accessibility Notes

* Uses semantic HTML (`button`, `form`, `input`)
* Keyboard accessible by default
* Visual state matches interaction state

Accessibility is treated as a **baseline**, not an afterthought.

---

## 🧪 Known Limitations (Intentional)

This version intentionally avoids:

* Databases
* External state libraries
* Premature optimization
* Over-engineering

These will be introduced **step-by-step** in later phases.

---

## 🚀 Roadmap (Next Learning Phases)

Planned enhancements:

* Daily completion by date
* LocalStorage persistence
* Habit streak calculation
* Calendar / weekly view
* Animated checkmark SVG
* Reducer-based state management
* Backend integration (Supabase)

Each feature will introduce **one new concept at a time**.

---

## 🧠 Engineering Philosophy

* Code should be readable before clever
* State should be explicit, not implicit
* UI is a function of state
* Small components scale better
* Learning is more important than shortcuts

---

## 🤝 Contribution / Learning Use

This project is ideal for:

* React beginners leveling up
* Intermediate devs fixing fundamentals
* Portfolio learning projects
* Teaching React concepts step-by-step

Fork it. Break it. Improve it.

---

## 📌 Final Note

If you understand *why* this project is structured the way it is, you are already thinking like a **professional frontend engineer**.

The goal is not just to build a habit tracker — it’s to build **engineering judgment**.

---

**Next Step:** Add date-based tracking and persistence.
