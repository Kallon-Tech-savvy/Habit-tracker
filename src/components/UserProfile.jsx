import { useState } from "react";
import { THEME_LIST, ACCENT_PRESETS } from "../hooks/useProfile";

/**
 * UserProfile — collapsible panel for editing name, theme, and accent color.
 */
export default function UserProfile({ profile, updateProfile }) {
    const [open, setOpen] = useState(false);
    const [editingName, setEditingName] = useState(false);
    const [nameInput, setNameInput] = useState(profile.displayName);

    function saveName() {
        updateProfile({ displayName: nameInput.trim() });
        setEditingName(false);
    }

    const initials = getInitials(profile.displayName);

    return (
        <div className="profile-section">
            {/* Compact bar */}
            <button className="profile-bar" onClick={() => setOpen(!open)}>
                <div className="profile-avatar">{initials}</div>
                <span className="profile-name">
                    {profile.displayName || "Set your name"}
                </span>
                <span className="profile-toggle">{open ? "▲" : "▼"}</span>
            </button>

            {/* Expanded panel */}
            {open && (
                <div className="profile-panel">
                    {/* Name */}
                    <div className="profile-field">
                        <label className="profile-label">Display Name</label>
                        {editingName ? (
                            <div className="profile-name-edit">
                                <input
                                    value={nameInput}
                                    onChange={(e) => setNameInput(e.target.value)}
                                    className="profile-input"
                                    autoFocus
                                    onKeyDown={(e) => e.key === "Enter" && saveName()}
                                />
                                <button onClick={saveName} className="btn btn-save">
                                    Save
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => {
                                    setNameInput(profile.displayName);
                                    setEditingName(true);
                                }}
                                className="profile-name-display"
                            >
                                {profile.displayName || "Click to set"} ✏️
                            </button>
                        )}
                    </div>

                    {/* Theme */}
                    <div className="profile-field">
                        <label className="profile-label">Theme</label>
                        <div className="profile-theme-row">
                            {THEME_LIST.map((t) => (
                                <button
                                    key={t.id}
                                    className={`profile-theme-btn ${profile.theme === t.id ? "active" : ""
                                        }`}
                                    onClick={() => updateProfile({ theme: t.id })}
                                    title={t.name}
                                >
                                    <span
                                        className="profile-theme-swatch"
                                        style={{ background: t.preview }}
                                    />
                                    <span className="profile-theme-name">{t.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Accent Color */}
                    <div className="profile-field">
                        <label className="profile-label">Accent Color</label>
                        <div className="profile-accent-row">
                            {ACCENT_PRESETS.map((color) => (
                                <button
                                    key={color}
                                    className={`profile-accent-btn ${profile.accentColor === color ? "active" : ""
                                        }`}
                                    style={{ background: color }}
                                    onClick={() => updateProfile({ accentColor: color })}
                                    title={color}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function getInitials(name) {
    if (!name) return "?";
    return name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}
