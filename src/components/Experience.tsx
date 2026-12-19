import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, SKILL_GROUPS } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="border-t border-[var(--border-hairline)] py-10">
      <h2 className="font-editorial text-[28px] italic leading-none tracking-[-0.01em] text-[var(--text-heading)]">
        experience.
      </h2>

      <div className="mt-6 space-y-7">
        {EXPERIENCES.map((item) => (
          <div key={`${item.role}-${item.organization}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <h3 className="text-[15px] font-semibold text-[var(--text-heading)]">
                  {item.role}
                </h3>
                <p className="text-[13px] text-[var(--text-muted)]">
                  {item.organization === 'storelo.com.ng' ? (
                    <a
                      href="https://storelo.com.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-0.5 text-[var(--text-primary)]"
                    >
                      {item.organization}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    item.organization
                  )}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
              </div>

              <span className="font-mono text-[12px] text-[var(--text-muted)]">
                {item.period}
              </span>
            </div>

            <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[14px] leading-relaxed text-[var(--text-primary)]">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-[var(--border-hairline)] pt-8">
        <h3 className="font-mono text-[12px] uppercase tracking-wider text-[var(--text-muted)]">
          Core Stack
        </h3>
        <div className="mt-4 space-y-2.5 text-[13px]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4"
            >
              <span className="w-40 shrink-0 font-medium text-[var(--text-heading)]">
                {group.title}
              </span>
              <span className="text-[var(--text-muted)]">{group.items.join(' / ')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
