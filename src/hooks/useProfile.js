import { useLocalStorage } from "./useLocalStorage";
import { useEffect } from "react";

const DEFAULTS = {
    displayName: "",
    theme: "dark",
    accentColor: "#4dd0e1",
};

/**
 * Theme presets — each overrides the CSS custom properties on :root.
 */
const THEMES = {
    dark: {
        "--bg": "#0a0a0f",
        "--surface": "#14141f",
        "--surface-hover": "#1c1c2e",
        "--text": "#e0e0e8",
        "--text-muted": "#6b6b80",
    },
    light: {
        "--bg": "#f5f5f8",
        "--surface": "#ffffff",
        "--surface-hover": "#eeeef2",
        "--text": "#1a1a2e",
        "--text-muted": "#8888a0",
    },
    midnight: {
        "--bg": "#0d1b2a",
        "--surface": "#1b2838",
        "--surface-hover": "#253648",
        "--text": "#d0dde8",
        "--text-muted": "#607080",
    },
    forest: {
        "--bg": "#0a120a",
        "--surface": "#13201a",
        "--surface-hover": "#1c2e24",
        "--text": "#d0e8d8",
        "--text-muted": "#5a7a64",
    },
    sunset: {
        "--bg": "#150a0a",
        "--surface": "#201414",
        "--surface-hover": "#2e1c1c",
        "--text": "#e8d8d0",
        "--text-muted": "#806060",
    },
};

export const THEME_LIST = [
    { id: "dark", name: "Dark", preview: "#0a0a0f" },
    { id: "light", name: "Light", preview: "#f5f5f8" },
    { id: "midnight", name: "Midnight", preview: "#0d1b2a" },
    { id: "forest", name: "Forest", preview: "#0a120a" },
    { id: "sunset", name: "Sunset", preview: "#150a0a" },
];

export const ACCENT_PRESETS = [
    "#4dd0e1", // Cyan (default)
    "#7c4dff", // Purple
    "#ff6e40", // Orange
    "#69f0ae", // Green
    "#ff4081", // Pink
    "#ffd740", // Gold
    "#448aff", // Blue
    "#ea80fc", // Lavender
];

/**
 * useProfile — manages user preferences and applies them to the DOM.
 */
export function useProfile() {
    const [profile, setProfile] = useLocalStorage("UserProfile", DEFAULTS);

    // Apply theme + accent color to :root whenever they change
    useEffect(() => {
        const root = document.documentElement;
        const themeVars = THEMES[profile.theme] || THEMES.dark;

        // Apply theme colors
        Object.entries(themeVars).forEach(([prop, value]) => {
            root.style.setProperty(prop, value);
        });

        // Apply accent color and derived values
        const accent = profile.accentColor || DEFAULTS.accentColor;
        root.style.setProperty("--accent", accent);
        root.style.setProperty("--accent-dim", hexToRGBA(accent, 0.15));
        root.style.setProperty("--border", hexToRGBA(accent, 0.12));
        root.style.setProperty("--border-glow", hexToRGBA(accent, 0.25));
    }, [profile.theme, profile.accentColor]);

    function updateProfile(updates) {
        setProfile((prev) => ({ ...prev, ...updates }));
    }

    return { profile, updateProfile };
}

/**
 * Convert hex color to rgba string.
 */
function hexToRGBA(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
