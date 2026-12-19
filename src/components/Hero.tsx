import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, FileDown } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolio';
import { GitHubIcon } from './Icons';

const LEDGER_ITEMS = [
  {
    index: '01',
    name: 'Storelo',
    status: 'Live Production',
    meta: 'WhatsApp commerce · 194 commits · 111 migrations · OAuth 2.1 MCP',
    href: '#project-storelo',
  },
  {
    index: '02',
    name: 'PageDock',
    status: 'Public',
    meta: 'PHP 8.5 · SQLite · Static/ZIP hosting · AI Editor · CLI & MCP',
    href: '#project-pagedock',
  },
  {
    index: '03',
    name: 'ContrastCraft',
    status: 'Public',
    meta: 'TypeScript · WCAG 2.2 · APCA · OKLCH · CVD simulation',
    href: '#project-contrastcraft',
  },
  {
    index: '04',
    name: 'NaijaVote 2027',
    status: 'Public',
    meta: 'Next.js · 37 states · 774 LGAs · 176,846 polling units',
    href: '#project-naijavote',
  },
];

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="relative overflow-hidden hero-dot-matrix">
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-[var(--accent-primary)]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Left Typographic Hero */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle mr-2" />
              {PROFILE.location} — {PROFILE.role}
            </p>

            <h1 className="mt-5 font-display text-[2.35rem] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-heading)] sm:text-5xl lg:text-[3.75rem]">
              Shipping complete web platforms{' '}
              <span className="font-editorial text-[1.08em] font-normal italic text-[var(--accent-primary)]">
                from zero to production.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* Clean Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-heading)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-page)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                <span>Selected Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.cvUrl}
                download="Ifeoluwa-Ajogbeje-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--text-muted)]" />
                <span>Download CV</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>@{PROFILE.handle}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Architectural Shipped-Index Ledger */}
          <div className="min-w-0 lg:col-span-5">
            <div className="border-t border-[var(--border-hairline)]">
              <div className="flex items-center justify-between py-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <span>Shipped Index</span>
                <span>2024 – 2026</span>
              </div>

              <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {LEDGER_ITEMS.map((item) => (
                  <a
                    key={item.index}
                    href={item.href}
                    className="group flex items-start justify-between gap-3 py-3.5 transition-colors hover:bg-[var(--bg-surface)]/70 px-1.5 -mx-1.5 rounded-md"
                  >
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.index}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {item.name}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
                          {item.meta}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-heading)]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Divided Metrics Strip */}
        <div className="mt-14 border-y border-[var(--border-hairline)]">
          <div className="grid grid-cols-2 divide-y divide-[var(--border-hairline)] sm:grid-cols-3 sm:divide-y-0 sm:divide-x lg:grid-cols-5">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 ${
                  idx % 2 === 1 ? 'pl-4 sm:pl-5' : 'pr-4 sm:pr-5'
                } ${idx === HERO_STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <p className="font-display text-2xl font-bold tracking-tight text-[var(--text-heading)] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
