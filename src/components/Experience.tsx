import { EXPERIENCES } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            04 / Background
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-heading)] sm:text-4xl">
            Experience &amp; leadership.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={`${exp.role}-${exp.organization}`} delayMs={idx * 50}>
              <div className="grid gap-4 py-7 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <p className="font-mono text-xs font-medium text-[var(--text-heading)]">
                    {exp.period}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {exp.location ?? 'Nigeria'}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--accent-primary)]">{exp.organization}</p>
                </div>

                <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)] md:col-span-5">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
