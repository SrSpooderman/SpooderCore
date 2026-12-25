export interface ServerMetrics {
  sampledAt: string;
  stale: boolean;
  cpu: number;
  memory: number;
  storage: number;
}

interface MetricsSummary {
  schema_version: string;
  sampled_at: string;
  stale: boolean;
  host: { cpu_percent: number; memory_percent: number; storage_percent: number };
}

/**
 * Validates the metrics summary published by the homelab.
 *
 * Why it exists: the publisher is deployed separately, so its format can change
 * without this site. Only schema version 1.0 is accepted.
 *
 * @param data - Decoded JSON body.
 * @throws Error when the version, a field or the sample date is not valid.
 */
export function parseMetricsSummary(data: unknown): ServerMetrics {
  const summary = data as Partial<MetricsSummary> | null;
  const host = summary?.host;
  const values = [host?.cpu_percent, host?.memory_percent, host?.storage_percent];
  if (
    summary?.schema_version !== '1.0' ||
    typeof summary.stale !== 'boolean' ||
    typeof summary.sampled_at !== 'string' ||
    !values.every((value) => typeof value === 'number' && Number.isFinite(value))
  ) {
    throw new Error('Invalid metrics response');
  }
  if (Number.isNaN(Date.parse(summary.sampled_at))) throw new Error('Invalid sample timestamp');

  const [cpu, memory, storage] = values as number[];
  return { sampledAt: summary.sampled_at, stale: summary.stale, cpu, memory, storage };
}
