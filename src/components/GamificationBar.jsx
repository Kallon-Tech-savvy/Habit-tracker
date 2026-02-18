import { getLevelProgress, getCurrentTier } from "../utils/xp";

/**
 * GamificationBar — XP progress bar, level badge, and streak counter.
 */
export default function GamificationBar({ gamification, level }) {
    const { current, needed, percent } = getLevelProgress(gamification.totalXP);
    const tier = getCurrentTier(level);

    return (
        <div className="gbar">
            {/* Level badge */}
            <div className="gbar-badge-wrap">
                <div className={`gbar-badge tier-${tier.asset}`}>
                    <span className="gbar-badge-icon">{tierEmoji(tier.name)}</span>
                </div>
                <div className="gbar-badge-info">
                    <span className="gbar-tier-name">{tier.name}</span>
                    <span className="gbar-level">Lv {level}</span>
                </div>
            </div>

            {/* XP bar */}
            <div className="gbar-xp">
                <div className="gbar-xp-track">
                    <div
                        className="gbar-xp-fill"
                        style={{ width: `${percent}%` }}
                    />
                </div>
                <span className="gbar-xp-label">
                    {current} / {needed} XP
                </span>
            </div>

            {/* Stats row */}
            <div className="gbar-stats">
                <div className="gbar-stat">
                    <span className="gbar-stat-value">{gamification.totalXP}</span>
                    <span className="gbar-stat-label">Total XP</span>
                </div>
                <div className="gbar-stat">
                    <span className="gbar-stat-value gbar-streak">
                        {gamification.currentStreak > 0 && "🔥 "}
                        {gamification.currentStreak}
                    </span>
                    <span className="gbar-stat-label">Streak</span>
                </div>
                <div className="gbar-stat">
                    <span className="gbar-stat-value">{gamification.longestStreak}</span>
                    <span className="gbar-stat-label">Best</span>
                </div>
                <div className="gbar-stat">
                    <span className="gbar-stat-value">
                        {gamification.unlockedAchievements.length}
                    </span>
                    <span className="gbar-stat-label">Badges</span>
                </div>
            </div>
        </div>
    );
}

function tierEmoji(name) {
    const map = {
        Seedling: "🌱",
        Builder: "🧱",
        Warrior: "⚔️",
        Master: "👑",
        Legend: "🔮",
        Transcendent: "✨",
    };
    return map[name] || "🌱";
}
