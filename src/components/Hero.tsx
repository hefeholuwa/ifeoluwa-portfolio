import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ContributionsCard } from './ContributionsCard';

export function Hero() {
  return (
    <section id="top" className="pt-10 pb-10 sm:pt-12">
      <div className="flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-xs font-medium text-[var(--text-heading)]"
        >
          IA
        </div>
        <div>
          <h1 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
            {PROFILE.name}
          </h1>
          <p className="text-[13px] text-[var(--text-muted)]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-[14px] leading-[1.65] text-[var(--text-primary)] sm:text-[15px]">
        <p>
          I build and ship complete web platforms from zero to production, spanning WhatsApp-first
          commerce infrastructure, developer tooling, civic-scale data apps, and OAuth 2.1 MCP
          servers.
        </p>
        <p>
          Currently the sole builder of{' '}
          <a
            href="https://storelo.com.ng"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-medium text-[var(--text-heading)]"
          >
            Storelo
          </a>
          , and a Computer Science educator at the secondary school level.
        </p>
      </div>

      <ContributionsCard />

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] text-[var(--text-muted)]">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 transition-colors hover:text-[var(--text-heading)]"
        >
          GitHub
          <ArrowUpRight className="h-3 w-3" />
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 transition-colors hover:text-[var(--text-heading)]"
        >
          LinkedIn
          <ArrowUpRight className="h-3 w-3" />
        </a>
        <a
          href={PROFILE.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 transition-colors hover:text-[var(--text-heading)]"
        >
          X
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
