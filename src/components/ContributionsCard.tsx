import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import githubSync from '../data/github-sync.json';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const LEVEL_CLASSES: Record<number, string> = {
  0: 'bg-[var(--text-heading)]/[0.06]',
  1: 'bg-[var(--text-heading)]/[0.22]',
  2: 'bg-[var(--text-heading)]/[0.42]',
  3: 'bg-[var(--text-heading)]/[0.68]',
  4: 'bg-[var(--text-heading)]/[0.92]',
};

function buildWeeks(days: ContributionDay[]) {
  if (days.length === 0) return { weeks: [] as ContributionDay[][], monthLabels: [] as { label: string; col: number }[] };

  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  // Keep the most recent 48 weeks so it fits cleanly inside the 680px column
  const visibleWeeks = weeks.slice(-48);
  const monthLabels: { label: string; col: number }[] = [];
  let lastMonth = -1;

  visibleWeeks.forEach((week, col) => {
    const firstDay = week[0];
    if (!firstDay) return;
    const month = new Date(`${firstDay.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      if (monthLabels.length === 0 || col - monthLabels[monthLabels.length - 1].col >= 3) {
        monthLabels.push({ label: MONTHS[month], col });
      }
      lastMonth = month;
    }
  });

  return { weeks: visibleWeeks, monthLabels };
}

export function ContributionsCard() {
  const raw = githubSync.contributions as { total: number; days: ContributionDay[] } | undefined;
  const total = raw?.total ?? 0;
  const days = raw?.days ?? [];
  const { weeks, monthLabels } = buildWeeks(days);

  return (
    <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-4">
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 sm:p-3.5">
        <div className="overflow-x-auto pb-1">
          <div className="inline-block min-w-full">
            {/* Month labels */}
            <div className="relative mb-1.5 h-4 text-[11px] text-[var(--text-muted)]">
              {monthLabels.map((m) => (
                <span
                  key={`${m.label}-${m.col}`}
                  className="absolute top-0"
                  style={{ left: `${(m.col / Math.max(weeks.length, 1)) * 100}%` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* 7-row monochrome heatmap */}
            <div className="grid auto-cols-[9px] grid-flow-col gap-[3px] sm:auto-cols-[10px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.count} contributions on ${day.date}`}
                      className={`h-[9px] w-[9px] rounded-[2px] sm:h-[10px] sm:w-[10px] ${
                        LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span>{total.toLocaleString()} contributions in the last year</span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`inline-block h-[9px] w-[9px] rounded-[2px] ${LEVEL_CLASSES[level]}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[13px] text-[var(--text-muted)]">
          Interested in working together? Check out my{' '}
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium text-[var(--text-heading)] transition-opacity hover:opacity-80"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text-heading)] px-3.5 py-2 text-[13px] font-medium text-[var(--bg-page)] transition-opacity hover:opacity-85"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Chat on WhatsApp
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-page)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Send an email
          </a>
        </div>
      </div>
    </div>
  );
}
