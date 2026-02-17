import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue){
    const [value, setValue] = useState(() => {
  try {
    const stored = localStorage.getItem(key);
    const parsed = stored ? JSON.parse(stored) : initialValue;

    // normalize habits
    if (Array.isArray(parsed)) {
      return parsed.map(habit => ({
        ...habit,
        completedDates: habit.completedDates || []
      }));
    }

    return initialValue;
  } catch {
    return initialValue;
  }
});


    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] 
}