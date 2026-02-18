/**
 * Unified date utilities — all functions use LOCAL time consistently.
 */

/** 48 hours in milliseconds */
export const MS48 = 48 * 60 * 60 * 1000;

/**
 * Format a Date (or the current date) as "YYYY-MM-DD" in local time.
 */
export function formatISODate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Return the last 7 days as an array of "YYYY-MM-DD" strings (oldest first).
 */
export function getLast7Days() {
  const today = new Date();
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(formatISODate(d));
  }

  return days;
}

/**
 * Returns true if `isoDate` is after today (local time).
 */
export function isFutureDate(isoDate) {
  return isoDate > formatISODate(new Date());
}

/**
 * Returns true if `isoDate` is older than 48 hours from now.
 */
export function isOlderThan48h(isoDate) {
  const dateStart = new Date(isoDate + "T00:00:00");
  const now = new Date();
  return now - dateStart > MS48;
}

/**
 * Returns true if a date can be toggled:
 * - NOT in the future
 * - NOT older than 48 hours
 */
export function isDateSelectable(isoDate) {
  return !isFutureDate(isoDate) && !isOlderThan48h(isoDate);
}

/**
 * Zero-out the time portion of a Date, returning a new Date at midnight local time.
 */
export function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

/**
 * Return the short weekday label for a "YYYY-MM-DD" string (e.g. "Mon").
 */
export function weekdayShort(dateISO) {
  const d = new Date(dateISO + "T00:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short" });
}
