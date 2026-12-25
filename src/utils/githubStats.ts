export interface StreakStats {
  totalContributions: number;
  firstContribution: string;
  longestStreak: { start: string; end: string; length: number };
}

export interface ActivityDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export const ACTIVITY_DAYS = 28;
const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
const dayFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function isDayKey(value: unknown): value is string {
  return typeof value === 'string' && DAY_KEY.test(value);
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

/**
 * Validates the response of the streak statistics service.
 *
 * Why it exists: the data comes from a third party that may change its format or
 * answer with an error document. Returning `null` lets the page omit the figures
 * instead of showing wrong ones. It never throws.
 *
 * @param data - Decoded JSON body.
 * @returns The statistics, or `null` when any required field is missing or invalid.
 */
export function parseStreakStats(data: unknown): StreakStats | null {
  const stats = data as Partial<StreakStats> | null;
  const streak = stats?.longestStreak;
  if (
    !isCount(stats?.totalContributions) ||
    !isDayKey(stats?.firstContribution) ||
    !isCount(streak?.length) ||
    !isDayKey(streak?.start) ||
    !isDayKey(streak?.end)
  ) {
    return null;
  }
  return {
    totalContributions: stats.totalContributions,
    firstContribution: stats.firstContribution,
    longestStreak: { start: streak.start, end: streak.end, length: streak.length },
  };
}

/** Returns the `YYYY-MM-DD` day of an instant in the Europe/Madrid time zone. */
export function madridDay(date: Date): string {
  const parts = Object.fromEntries(
    dayFormatter.formatToParts(date).map((part) => [part.type, part.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function activityLevel(count: number): ActivityDay['level'] {
  if (count === 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  return count <= 6 ? 3 : 4;
}

/**
 * Groups event timestamps into the last {@link ACTIVITY_DAYS} days, oldest first.
 *
 * Why it exists: days are counted in Europe/Madrid, not in the visitor's time zone,
 * so everyone sees the same grid. The calendar is walked at 12:00 UTC because adding
 * 24-hour steps to a local midnight skips or repeats a day when the clock changes.
 * Invalid timestamps are ignored. It does not throw.
 *
 * @param timestamps - ISO 8601 dates of the events.
 * @param now - Instant that determines the last day of the range.
 */
export function buildActivityDays(timestamps: string[], now: Date): ActivityDay[] {
  const counts = new Map<string, number>();
  for (const timestamp of timestamps) {
    const date = new Date(timestamp);
    if (Number.isNaN(date.valueOf())) continue;
    const day = madridDay(date);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  const today = new Date(`${madridDay(now)}T12:00:00Z`);
  return Array.from({ length: ACTIVITY_DAYS }, (_, index) => {
    const date = new Date(today);
    date.setUTCDate(today.getUTCDate() - (ACTIVITY_DAYS - 1 - index));
    const day = date.toISOString().slice(0, 10);
    const count = counts.get(day) ?? 0;
    return { date: day, count, level: activityLevel(count) };
  });
}
