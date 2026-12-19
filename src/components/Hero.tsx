import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="pt-12 pb-10">
      <div className="flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-xs font-medium text-[var(--text-heading)]"
        >
          IA
        </div>
        <div>
          <h1 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
            {PROFILE.name}
          </h1>
          <p className="text-[13px] text-[var(--text-muted)]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-[15px] leading-[1.65] text-[var(--text-primary)]">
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

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text-heading)] px-3.5 py-2 text-[13px] font-medium text-[var(--bg-page)] transition-opacity hover:opacity-85"
        >
          <Mail className="h-3.5 w-3.5" />
          Send an email
        </a>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-surface)]"
        >
          WhatsApp
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
        </a>

        <a
          href={PROFILE.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-[13px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]"
        >
          <FileText className="h-3.5 w-3.5" />
          Resume / CV
        </a>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          GitHub
          <ArrowUpRight className="h-3 w-3" />
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          LinkedIn
          <ArrowUpRight className="h-3 w-3" />
        </a>

        <a
          href={PROFILE.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          X
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
