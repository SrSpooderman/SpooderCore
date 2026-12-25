import { LitElement, html, nothing } from 'lit';
import {
  ACTIVITY_DAYS,
  buildActivityDays,
  parseStreakStats,
  type ActivityDay,
  type StreakStats,
} from '../../utils/githubStats';

const PAGE_SIZE = 100;
const MAX_PAGES = 3;

async function getJson(path: string): Promise<unknown> {
  const response = await fetch(path, { signal: AbortSignal.timeout(12_000) });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.json();
}

/**
 * Reads the timestamps of the public events, newest first.
 *
 * Why it exists: GitHub serves events in pages, and one page may not cover the whole
 * range. It stops at the first incomplete page or once a page is older than the range.
 *
 * @throws Error when a request fails or its body is not a list, because a partial
 * count would show less activity than there was.
 */
async function loadEventTimestamps(now: Date): Promise<string[]> {
  const oldest = now.valueOf() - (ACTIVITY_DAYS + 1) * 86_400_000;
  const timestamps: string[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const events = await getJson(`/api/github/events/${page}`);
    if (!Array.isArray(events)) throw new Error('Invalid events response');
    timestamps.push(...events.map((event) => String(event?.created_at)));
    if (events.length < PAGE_SIZE || Date.parse(timestamps.at(-1)!) < oldest) break;
  }
  return timestamps;
}

/**
 * `<github-stats>`: contribution figures and recent activity of the GitHub profile.
 *
 * Why it exists: these figures expire, so they are requested when the card is about to
 * be seen and not when the site is built. Each source fails on its own: its part is
 * omitted, and the element hides itself when neither answers. It renders without
 * shadow DOM so that the global styles and themes apply.
 */
export class GithubStats extends LitElement {
  static override properties = {
    messages: { type: Object },
    streak: { state: true },
    activity: { state: true },
  };

  declare messages: Record<string, string>;
  declare streak: StreakStats | null;
  declare activity: ActivityDay[] | null;
  private observer?: IntersectionObserver;

  constructor() {
    super();
    this.messages = {};
    this.streak = null;
    this.activity = null;
  }

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.observer) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        this.observer?.disconnect();
        void this.load();
      },
      { rootMargin: '200px' },
    );
    this.observer.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer?.disconnect();
    this.observer = undefined;
  }

  private async load(): Promise<void> {
    const now = new Date();
    this.setAttribute('aria-busy', 'true');
    const [streak, timestamps] = await Promise.allSettled([
      getJson('/api/github/streak').then(parseStreakStats),
      loadEventTimestamps(now),
    ]);
    this.streak = streak.status === 'fulfilled' ? streak.value : null;
    this.activity =
      timestamps.status === 'fulfilled' ? buildActivityDays(timestamps.value, now) : null;
    this.hidden = !this.streak && !this.activity;
    this.removeAttribute('aria-busy');
  }

  private formatDay(day: string, options: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(document.documentElement.lang, {
      ...options,
      timeZone: 'UTC',
    }).format(new Date(`${day}T12:00:00Z`));
  }

  private renderTotal(streak: StreakStats) {
    const t = this.messages;
    const since = this.formatDay(streak.firstContribution, { month: 'short', year: 'numeric' });
    return html`<section class="github-stat">
      <strong class="github-stat-value">
        ${streak.totalContributions.toLocaleString(document.documentElement.lang)}
      </strong>
      <span class="github-stat-label">${t.totalContributions}</span>
      <span class="github-stat-range">${since} – ${t.present}</span>
    </section>`;
  }

  private renderActivity(days: ActivityDay[]) {
    const t = this.messages;
    const total = days.reduce((sum, day) => sum + day.count, 0);
    return html`<section class="github-stat github-stat-activity">
      <span class="github-stat-label">${t.recentActivity}</span>
      <div
        class="github-activity-grid"
        role="img"
        aria-label=${t.activityGrid.replace('{count}', String(total))}
      >
        ${days.map(
          (day) =>
            html`<span
              class="github-activity-day"
              data-level=${day.level}
              title=${t.activityDay
                .replace('{date}', this.formatDay(day.date, { day: 'numeric', month: 'short' }))
                .replace('{count}', String(day.count))}
            ></span>`,
        )}
      </div>
      <span class="github-stat-range">${t.activityPeriod}</span>
    </section>`;
  }

  private renderLongest({ longestStreak }: StreakStats) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' } as const;
    return html`<section class="github-stat">
      <strong class="github-stat-value">${longestStreak.length}</strong>
      <span class="github-stat-label">${this.messages.longestStreak}</span>
      <span class="github-stat-range">
        ${this.formatDay(longestStreak.start, options)} –
        ${this.formatDay(longestStreak.end, options)}
      </span>
    </section>`;
  }

  protected override render() {
    return [
      this.streak ? this.renderTotal(this.streak) : nothing,
      this.activity ? this.renderActivity(this.activity) : nothing,
      this.streak ? this.renderLongest(this.streak) : nothing,
    ];
  }
}

customElements.define('github-stats', GithubStats);
