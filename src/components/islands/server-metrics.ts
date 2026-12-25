import { LitElement, html, nothing } from 'lit';
import { parseMetricsSummary, type ServerMetrics } from '../../utils/serverMetrics';

const METRICS = ['cpu', 'memory', 'storage'] as const;
type Metric = (typeof METRICS)[number];

/**
 * `<server-metrics>`: usage of the homelab server and the state of its last sample.
 *
 * Why it exists: the page is static and the metrics change constantly, so they are
 * requested on load. A failed or invalid response is shown as offline, never as zero.
 * It renders without shadow DOM so that the global styles and themes apply.
 */
export class ServerMetricsPanel extends LitElement {
  static override properties = {
    messages: { type: Object },
    status: { state: true },
    metrics: { state: true },
  };

  declare messages: Record<string, string>;
  declare status: 'loading' | 'ready' | 'offline';
  declare metrics: ServerMetrics | null;

  constructor() {
    super();
    this.messages = {};
    this.status = 'loading';
    this.metrics = null;
  }

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  protected override firstUpdated(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const response = await fetch('/api/metrics/summary', { cache: 'no-store' });
      if (!response.ok) throw new Error('Metrics endpoint unavailable');
      this.metrics = parseMetricsSummary(await response.json());
      this.status = 'ready';
    } catch {
      this.status = 'offline';
    }
  }

  private renderMetric(metric: Metric) {
    const t = this.messages;
    const value = this.metrics?.[metric];
    const text =
      value === undefined
        ? undefined
        : `${value.toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 })}%`;
    const bounded = value === undefined ? undefined : Math.min(100, Math.max(0, value));
    const loading = this.status === 'loading';

    return html`<article class="tech-card server-metric-card server-metric-card--${metric}">
      <h3>${t[metric]}</h3>
      <div class="server-metric-readout">
        <span class="server-metric-value">${text ?? '—'}</span>
      </div>
      <div
        class="server-metric-track"
        role="progressbar"
        aria-label="${t.usageOf} ${t[metric]}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${bounded ?? nothing}
        aria-valuetext=${text ?? (loading ? t.waitingForData : t.unavailable)}
        aria-busy=${String(loading)}
        style="--metric-value: ${bounded ?? 0}%"
      >
        <span class="server-metric-fill"></span>
      </div>
    </article>`;
  }

  private renderTimestamp() {
    const t = this.messages;
    if (!this.metrics) {
      return this.status === 'loading' ? t.waitingTimestamp : t.sampleUnavailable;
    }
    const { sampledAt } = this.metrics;
    const date = new Date(sampledAt).toLocaleString(document.documentElement.lang);
    return html`<time datetime=${sampledAt}>${t.lastSample}: ${date}.</time>`;
  }

  private get freshness(): string {
    const t = this.messages;
    if (!this.metrics) return this.status === 'loading' ? t.loading : t.offline;
    return this.metrics.stale ? t.staleLabel : t.currentLabel;
  }

  protected override render() {
    return html`
      <div class="tech-grid server-metric-grid">
        ${METRICS.map((metric) => this.renderMetric(metric))}
      </div>
      <div class="metrics-note">
        <span class="metrics-mark" aria-hidden="true">◎</span>
        <div class="metrics-copy">
          <p class="eyebrow">${this.messages.sourceStatus}</p>
          <p class="metrics-timestamp">${this.renderTimestamp()}</p>
        </div>
        <span class="coming-chip" aria-live="polite">${this.freshness}</span>
      </div>
    `;
  }
}

customElements.define('server-metrics', ServerMetricsPanel);
