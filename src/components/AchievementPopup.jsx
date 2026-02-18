import { useEffect } from "react";
import { badgeEmoji } from "../utils/achievements";

/**
 * AchievementPopup — animated toast that slides in when achievements unlock.
 */
export default function AchievementPopup({ achievements, onDismiss }) {
    useEffect(() => {
        if (achievements.length === 0) return;

        const timer = setTimeout(() => {
            onDismiss();
        }, 4000);

        return () => clearTimeout(timer);
    }, [achievements, onDismiss]);

    if (achievements.length === 0) return null;

    return (
        <div className="achievement-popup-overlay">
            {achievements.map((a) => (
                <div key={a.id} className="achievement-popup">
                    <div className="achievement-popup-glow" />
                    <div className="achievement-popup-icon">{badgeEmoji(a.id)}</div>
                    <div className="achievement-popup-content">
                        <span className="achievement-popup-title">🏆 Achievement Unlocked!</span>
                        <span className="achievement-popup-name">{a.name}</span>
                        <span className="achievement-popup-desc">{a.description}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
