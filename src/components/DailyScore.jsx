import { formatISODate } from "../utils/date";

/**
 * DailyScore — circular progress ring showing today's completion percentage.
 */
export default function DailyScore({ habits }) {
    const todayISO = formatISODate();
    const total = habits.length;
    const done = habits.filter((h) =>
        h.completedDates?.includes(todayISO)
    ).length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;

    // SVG circle math
    const size = 72;
    const stroke = 4;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    return (
        <div className="daily-score">
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="daily-score-ring"
            >
                {/* Track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={stroke}
                />
                {/* Progress */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={percent === 100 ? "var(--success)" : "var(--accent)"}
                    strokeWidth={stroke}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${size / 2} ${size / 2})`}
                    style={{ transition: "stroke-dashoffset 0.6s ease" }}
                />
            </svg>
            <div className="daily-score-text">
                <span className="daily-score-pct">{percent}%</span>
                <span className="daily-score-label">
                    {done}/{total}
                </span>
            </div>
        </div>
    );
}
