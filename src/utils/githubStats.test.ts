import { describe, expect, it } from 'vitest';
import { ACTIVITY_DAYS, buildActivityDays, madridDay, parseStreakStats } from './githubStats';

const validStats = {
  totalContributions: 324,
  firstContribution: '2021-01-14',
  longestStreak: { start: '2025-02-06', end: '2025-02-14', length: 9 },
};

describe('parseStreakStats', () => {
  it('keeps the required fields and drops the rest', () => {
    expect(parseStreakStats({ ...validStats, mode: 'daily' })).toEqual(validStats);
  });

  it.each([
    ['null', null],
    ['an error document', { error: 'User not found' }],
    ['a total that is not a number', { ...validStats, totalContributions: '324' }],
    ['an invalid date', { ...validStats, firstContribution: 'Jan 14' }],
    ['a missing streak', { ...validStats, longestStreak: undefined }],
  ])('rejects %s', (_, data) => {
    expect(parseStreakStats(data)).toBeNull();
  });
});

describe('madridDay', () => {
  it('uses the Madrid day instead of the UTC day', () => {
    expect(madridDay(new Date('2026-12-24T23:30:00Z'))).toBe('2026-12-25');
    expect(madridDay(new Date('2026-07-01T21:59:00Z'))).toBe('2026-07-01');
  });
});

describe('buildActivityDays', () => {
  const now = new Date('2026-12-25T10:00:00Z');

  it('returns consecutive days that end today', () => {
    const days = buildActivityDays([], now);
    expect(days).toHaveLength(ACTIVITY_DAYS);
    expect(days[0].date).toBe('2026-11-28');
    expect(days.at(-1)).toEqual({ date: '2026-12-25', count: 0, level: 0 });
  });

  it('does not skip or repeat days when the clock changes', () => {
    const days = buildActivityDays([], new Date('2026-11-05T10:00:00Z'));
    expect(new Set(days.map((day) => day.date)).size).toBe(ACTIVITY_DAYS);
    expect(days.map((day) => day.date)).toContain('2026-10-25');
  });

  it('ignores events outside the range and invalid dates', () => {
    const days = buildActivityDays(['2026-11-27T12:00:00Z', 'invalid'], now);
    expect(days.every((day) => day.count === 0)).toBe(true);
  });

  it.each([
    [1, 1],
    [3, 2],
    [6, 3],
    [7, 4],
  ])('gives %i events level %i', (count, level) => {
    const events = Array.from({ length: count }, () => '2026-12-20T12:00:00Z');
    expect(buildActivityDays(events, now).find((day) => day.date === '2026-12-20')).toEqual({
      date: '2026-12-20',
      count,
      level,
    });
  });
});
