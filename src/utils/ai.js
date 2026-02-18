/**
 * Local AI Pattern Analysis
 * Analyzes habit history to find patterns in timing and consistency.
 */

export function analyzeHabit(habit) {
    const dates = habit.completedDates || [];
    const history = habit.completionTimestamps || {};

    if (dates.length < 3) return null; // Need some data

    const dayCounts = [0, 0, 0, 0, 0, 0, 0];
    const hourCounts = Array(24).fill(0);
    let hasTimeData = false;

    dates.forEach((date) => {
        // Day of week analysis (0-6 Sun-Sat)
        // Note: ISO string "2023-10-27" works with new Date() to get UTC day
        // But for local analysis, let's assume the date string is YYYY-MM-DD
        // and just parse it manually to handle timezones robustly?
        // Actually, new Date(date) is usually treated as UTC midnight.
        // Let's rely on the date string itself.
        const d = new Date(date + "T12:00:00"); // Force noon to avoid timezone shifts
        const dayOfWeek = d.getDay();
        dayCounts[dayOfWeek]++;

        // Time analysis (if available)
        const timestamp = history[date];
        if (timestamp) {
            const hour = new Date(timestamp).getHours();
            hourCounts[hour]++;
            hasTimeData = true;
        }
    });

    // Find best day
    const maxDayCount = Math.max(...dayCounts);
    const bestDays = dayCounts
        .map((count, day) => (count === maxDayCount ? day : -1))
        .filter((d) => d !== -1);

    // Find best time (simple mode)
    let bestHour = -1;
    let bestHourCount = 0;

    if (hasTimeData) {
        bestHourCount = Math.max(...hourCounts);
        bestHour = hourCounts.indexOf(bestHourCount);
    }

    // Generate insight
    const insights = [];

    // Time insight
    if (bestHour !== -1 && bestHourCount >= 2) {
        const ampm = bestHour >= 12 ? "PM" : "AM";
        const hour12 = bestHour % 12 || 12;
        insights.push({
            type: "time",
            text: `You usually do this around ${hour12} ${ampm}`,
            icon: "clock",
        });
    }

    // Day insight (only if not daily)
    if (habit.frequency !== "daily" && bestDays.length === 1 && maxDayCount >= 3) {
        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        insights.push({
            type: "day",
            text: `You're most consistent on ${dayNames[bestDays[0]]}s`,
            icon: "calendar",
        });
    }

    // Streak/Consistency insight
    // Let's refine consistency later. For now, basic insights.

    return insights.length > 0 ? insights[0] : null;
}
