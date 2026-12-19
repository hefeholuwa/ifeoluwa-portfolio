import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: ignore if clipboard is unavailable
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--border-hairline)] py-10">
      <h2 className="font-editorial text-[28px] italic leading-none tracking-[-0.01em] text-[var(--text-heading)]">
        contact.
      </h2>

      <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-primary)]">
        Open to full-stack product engineering roles, consulting, and ambitious builds. The
        fastest way to reach me is by email or WhatsApp.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px]">
        <a
          href={`mailto:${PROFILE.email}`}
          className="link-underline font-medium text-[var(--text-heading)]"
        >
          {PROFILE.email}
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[var(--status-live)]" />
              copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              copy
            </>
          )}
        </button>

        <span className="text-[var(--border-strong)]" aria-hidden="true">
          ·
        </span>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          WhatsApp
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <span className="text-[var(--border-strong)]" aria-hidden="true">
          ·
        </span>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <span className="text-[var(--border-strong)]" aria-hidden="true">
          ·
        </span>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <span className="text-[var(--border-strong)]" aria-hidden="true">
          ·
        </span>

        <a
          href={PROFILE.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          X
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <span className="text-[var(--border-strong)]" aria-hidden="true">
          ·
        </span>

        <a
          href={PROFILE.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          CV (PDF)
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
