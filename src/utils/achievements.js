/**
 * Achievement definitions and unlock logic.
 * Each achievement has an id, name, description, icon concept, and a check function.
 */

export const ACHIEVEMENTS = [
    {
        id: "first_flame",
        name: "First Flame",
        description: "Reach a 3-day streak",
        asset: "badge_first_flame",
        check: (stats) => stats.currentStreak >= 3,
    },
    {
        id: "momentum",
        name: "Momentum",
        description: "Reach a 7-day streak",
        asset: "badge_momentum",
        check: (stats) => stats.currentStreak >= 7,
    },
    {
        id: "summit",
        name: "Summit",
        description: "Reach a 30-day streak",
        asset: "badge_summit",
        check: (stats) => stats.currentStreak >= 30,
    },
    {
        id: "diamond_habit",
        name: "Diamond Habit",
        description: "Complete any single habit 100 times",
        asset: "badge_diamond",
        check: (stats) => stats.maxHabitCompletions >= 100,
    },
    {
        id: "perfect_day",
        name: "Perfect Day",
        description: "Complete all habits in one day",
        asset: "badge_perfect_day",
        check: (stats) => stats.perfectDays >= 1,
    },
    {
        id: "sharpshooter",
        name: "Sharpshooter",
        description: "7 perfect days in a row",
        asset: "badge_sharpshooter",
        check: (stats) => stats.consecutivePerfectDays >= 7,
    },
    {
        id: "liftoff",
        name: "Liftoff",
        description: "Create your first habit",
        asset: "badge_liftoff",
        check: (stats) => stats.totalHabits >= 1,
    },
    {
        id: "centurion",
        name: "Centurion",
        description: "Earn 1,000 total XP",
        asset: "badge_centurion",
        check: (stats) => stats.totalXP >= 1000,
    },
];

/**
 * Check which achievements are newly unlocked.
 * @param {object} stats - current user stats
 * @param {string[]} alreadyUnlocked - IDs of previously unlocked achievements
 * @returns {object[]} array of newly unlocked achievement objects
 */
export function checkNewAchievements(stats, alreadyUnlocked = []) {
    return ACHIEVEMENTS.filter(
        (a) => !alreadyUnlocked.includes(a.id) && a.check(stats)
    );
}

/**
 * Get an achievement by ID.
 */
export function getAchievement(id) {
    return ACHIEVEMENTS.find((a) => a.id === id);
}
export function badgeEmoji(id) {
    const map = {
        first_flame: "🔥",
        momentum: "⚡",
        summit: "🏔️",
        diamond_habit: "💎",
        perfect_day: "🌟",
        sharpshooter: "🎯",
        liftoff: "🚀",
        centurion: "🏅",
    };
    return map[id] || "🏆";
}
