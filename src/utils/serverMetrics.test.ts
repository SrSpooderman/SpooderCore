import { describe, expect, it } from 'vitest';
import { parseMetricsSummary } from './serverMetrics';

const summary = {
  schema_version: '1.0',
  sampled_at: '2026-12-24T23:33:01Z',
  stale: false,
  host: { cpu_percent: 29, memory_percent: 47.5, storage_percent: 0 },
};

describe('parseMetricsSummary', () => {
  it('returns the values of a valid summary', () => {
    expect(parseMetricsSummary(summary)).toEqual({
      sampledAt: '2026-12-24T23:33:01Z',
      stale: false,
      cpu: 29,
      memory: 47.5,
      storage: 0,
    });
  });

  it.each([
    ['null', null],
    ['another schema version', { ...summary, schema_version: '2.0' }],
    ['a missing host', { ...summary, host: undefined }],
    ['a value that is not a number', { ...summary, host: { ...summary.host, cpu_percent: '29' } }],
    ['an invalid date', { ...summary, sampled_at: 'yesterday' }],
  ])('rejects %s', (_, data) => {
    expect(() => parseMetricsSummary(data)).toThrow();
  });
});
