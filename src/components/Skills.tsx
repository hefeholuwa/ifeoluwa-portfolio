import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Skills() {
  return (
    <section id="skills" className="border-t border-[var(--border-hairline)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            03 / Capabilities &amp; Stack
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-heading)] sm:text-4xl">
            Tools I build and ship with.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delayMs={idx * 45}>
              <div className="grid gap-4 py-6 md:grid-cols-12 md:items-center md:gap-8">
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                    {group.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{group.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2 md:col-span-8">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
