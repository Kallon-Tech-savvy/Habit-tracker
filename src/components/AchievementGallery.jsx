import { ACHIEVEMENTS } from "../utils/achievements";
import { badgeEmoji } from "../utils/achievements";

/**
 * AchievementGallery — grid of all badges, locked ones shown as silhouettes.
 */
export default function AchievementGallery({ unlockedIds }) {
    return (
        <div className="gallery">
            <h2 className="gallery-title">Achievements</h2>
            <div className="gallery-grid">
                {ACHIEVEMENTS.map((a) => {
                    const unlocked = unlockedIds.includes(a.id);
                    return (
                        <div
                            key={a.id}
                            className={`gallery-badge ${unlocked ? "unlocked" : "locked"}`}
                            title={unlocked ? `${a.name}: ${a.description}` : "???"}
                        >
                            <div className="gallery-badge-icon">
                                {unlocked ? badgeEmoji(a.id) : "🔒"}
                            </div>
                            <span className="gallery-badge-name">
                                {unlocked ? a.name : "???"}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
