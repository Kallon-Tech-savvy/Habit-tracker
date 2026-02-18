import { useMemo, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { getLevel } from "../utils/xp";
import { calculateGamificationState } from "../utils/gamificationEngine";
import { ACHIEVEMENTS } from "../utils/achievements";

export function useGamification(habits) {
    // 1. Calculate state from habits (Memoized for performance)
    // We use useMemo so it updates whenever habits change
    const gamification = useMemo(() => calculateGamificationState(habits), [habits]);

    // 2. Persist acknowledged achievements to avoid re-notifying on reload
    const [acknowledged, setAcknowledged] = useLocalStorage("AcknowledgedBadges", []);

    // 3. Determine newly unlocked badges
    const newlyUnlockedIds = useMemo(() => {
        return gamification.unlockedAchievements.filter(id => !acknowledged.includes(id));
    }, [gamification.unlockedAchievements, acknowledged]);

    // Map to full objects
    const newlyUnlocked = useMemo(() => {
        return newlyUnlockedIds.map(id => ACHIEVEMENTS.find(a => a.id === id)).filter(Boolean);
    }, [newlyUnlockedIds]);

    // 4. Dismiss function
    const dismissUnlocked = useCallback(() => {
        if (newlyUnlockedIds.length > 0) {
            setAcknowledged(prev => [...new Set([...prev, ...newlyUnlockedIds])]);
        }
    }, [newlyUnlockedIds, setAcknowledged]);

    // 5. Reset function (Clears acknowledged cache)
    // The gamification state itself is cleared when habits are cleared.
    const resetGamification = useCallback(() => {
        setAcknowledged([]);
    }, [setAcknowledged]);

    return {
        gamification,
        level: getLevel(gamification.totalXP),
        newlyUnlocked,
        dismissUnlocked,
        resetGamification
    };
}
