import { formatISODate } from "./date";
import { calculateXP } from "./xp";
import { checkNewAchievements } from "./achievements";

/**
 * Recalculates the entire gamification state based on habit history.
 * Ensures strict consistency: if a habit is deleted or unchecked, XP/Streak updates immediately.
 */
export function calculateGamificationState(habits) {
    let totalXP = 0;
    let currentStreak = 0;
    let longestStreak = 0;
    let perfectDays = 0;
    let consecutivePerfectDays = 0;
    let lastCompletionDate = null;

    // 1. Gather all completion dates
    const allDates = new Set();
    habits.forEach(h => {
        (h.completedDates || []).forEach(d => allDates.add(d));
    });

    if (allDates.size === 0) {
        return {
            totalXP: 0,
            currentStreak: 0,
            longestStreak: 0,
            perfectDays: 0,
            consecutivePerfectDays: 0,
            lastCompletionDate: null,
            unlockedAchievements: [],
        };
    }

    // 2. Sort dates chronologically
    const sortedDates = Array.from(allDates).sort();
    const firstDate = sortedDates[0];
    const lastDate = sortedDates[sortedDates.length - 1]; // Use actual last completion, not today

    // 3. Replay history day by day
    // We iterator from firstDate to lastDate (continuous timeline)
    // To verify streaks, we need to check every calendar day in between

    const startDate = new Date(firstDate + "T12:00:00");
    const endDate = new Date(lastDate + "T12:00:00");

    let iterDate = new Date(startDate);

    // Track consecutive perfect days for that specific statistic
    let tempConsecutivePerfect = 0;

    while (iterDate <= endDate) {
        const isoDate = formatISODate(iterDate);

        // Check completions for this day
        const habitsCompletedToday = habits.filter(h =>
            (h.completedDates || []).includes(isoDate)
        );
        const count = habitsCompletedToday.length;

        // Streak Logic
        if (count > 0) {
            currentStreak++;
            longestStreak = Math.max(longestStreak, currentStreak);
            lastCompletionDate = isoDate;
        } else {
            currentStreak = 0;
        }

        // Perfect Day Logic (Approximation: assumes current habits existed back then)
        // Only counts if habits.length > 0 to avoid free XP on empty list
        const isPerfect = count === habits.length && habits.length > 0;
        if (isPerfect) {
            perfectDays++;
            tempConsecutivePerfect++;
            consecutivePerfectDays = Math.max(consecutivePerfectDays, tempConsecutivePerfect);
        } else {
            tempConsecutivePerfect = 0;
        }

        // XP Calculation
        // We can use the utility, but we need to match the params
        // calculateXP adds:
        // - Base (10) per completion? No, the utility returns XP *for the event*.
        // But here we are aggregating per day.

        // Let's deduce XP per habit completion event on this day
        // Note: The original logic awarded XP per completion event.
        // Streak bonus is applied per completion based on CURRENT streak.
        // So if I have 3 habits, and streak is 5:
        // Habit 1: 10 + (5*5) = 35
        // Habit 2: 10 + (5*5) = 35 ...
        // Actually, usually streak bonus is capped or applied once?
        // Looking at previous `awardCompletion`:
        // It calculated `newStreak` then called `calculateXP`.
        // So EVERY completion gets the streak bonus.

        if (count > 0) {
            // For each completion today, add XP
            // The streak for ALL of them is `currentStreak` (calculated above)
            const xpPerHabit = calculateXP({
                streakDays: currentStreak,
                isPerfectDay: isPerfect, // This might be double-dipping if we award perfect day bonus to EACH habit?
                // In `awardCompletion`, we passed `isPerfectDay`.
                // `calculateXP` adds `XP_PERFECT_DAY` (25).
                // If 3 habits, we add 25 * 3 = 75 XP? 
                // Previous logic: `const xpEarned = calculateXP(...)`.
                // It was called ONCE per `awardCompletion` call (single toggle).
                // So yes, every completion on a perfect day got the bonus.
                // That seems generous but consistent with previous code.
                isComeback: false // ignoring comeback logic for simplicity in recalculation
            });

            totalXP += xpPerHabit * count;
        }

        // Next day
        iterDate.setDate(iterDate.getDate() + 1);
    }

    // 4. Check Achievements
    const maxHabitCompletions = Math.max(0, ...habits.map(h => (h.completedDates || []).length));

    const stats = {
        totalXP,
        currentStreak,
        longestStreak,
        perfectDays,
        consecutivePerfectDays,
        lastCompletionDate, // This might be old if user hasn't done anything recently
        totalHabits: habits.length,
        maxHabitCompletions
    };

    // We need to determine unlocked achievements
    // We pass empty list as "previously unlocked" to get ALL currently valid ones
    const unlocked = checkNewAchievements(stats, []);

    return {
        ...stats,
        unlockedAchievements: unlocked.map(a => a.id)
    };
}
