/**
 * XP calculation formulas and level thresholds.
 */

// ── XP Awards ──
export const XP_HABIT_COMPLETE = 10;
export const XP_STREAK_BONUS_PER_DAY = 5;
export const XP_STREAK_BONUS_CAP = 50;
export const XP_PERFECT_DAY = 25;
export const XP_COMEBACK = 15;

/**
 * Level thresholds — XP needed to reach each level.
 * Level N requires LEVEL_THRESHOLDS[N] total XP.
 */
const BASE = 50;
const GROWTH = 1.4;

export function xpForLevel(level) {
    if (level <= 1) return 0;
    return Math.floor(BASE * Math.pow(GROWTH, level - 2));
}

/**
 * Determine level from total XP.
 */
export function getLevel(totalXP) {
    let level = 1;
    let xpNeeded = 0;
    while (true) {
        const next = xpForLevel(level + 1);
        if (totalXP < xpNeeded + next) break;
        xpNeeded += next;
        level++;
    }
    return level;
}

/**
 * Get progress within current level: { current, needed, percent }
 */
export function getLevelProgress(totalXP) {
    const level = getLevel(totalXP);
    // XP consumed by previous levels
    let consumed = 0;
    for (let i = 2; i <= level; i++) {
        consumed += xpForLevel(i);
    }
    const current = totalXP - consumed;
    const needed = xpForLevel(level + 1);
    return {
        level,
        current,
        needed,
        percent: needed > 0 ? Math.min((current / needed) * 100, 100) : 100,
    };
}

/**
 * Calculate XP for completing a habit.
 * @param {number} streakDays - current streak length
 * @param {boolean} isPerfectDay - did user complete ALL habits today
 * @param {boolean} isComeback - returning after >24h absence
 */
export function calculateXP({ streakDays = 0, isPerfectDay = false, isComeback = false }) {
    let xp = XP_HABIT_COMPLETE;

    // Streak bonus
    if (streakDays > 0) {
        xp += Math.min(streakDays * XP_STREAK_BONUS_PER_DAY, XP_STREAK_BONUS_CAP);
    }

    // Perfect day bonus
    if (isPerfectDay) {
        xp += XP_PERFECT_DAY;
    }

    // Comeback bonus
    if (isComeback) {
        xp += XP_COMEBACK;
    }

    return xp;
}

/**
 * Level tier info for badge display.
 */
export const LEVEL_TIERS = [
    { min: 1, max: 5, name: "Seedling", asset: "tier_seedling" },
    { min: 6, max: 10, name: "Builder", asset: "tier_builder" },
    { min: 11, max: 20, name: "Warrior", asset: "tier_warrior" },
    { min: 21, max: 35, name: "Master", asset: "tier_master" },
    { min: 36, max: 50, name: "Legend", asset: "tier_legend" },
    { min: 51, max: 999, name: "Transcendent", asset: "tier_transcendent" },
];

export function getCurrentTier(level) {
    return LEVEL_TIERS.find(t => level >= t.min && level <= t.max) || LEVEL_TIERS[0];
}
