import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] py-8">
      <div className="mx-auto flex max-w-[680px] flex-wrap items-center justify-between gap-3 px-4 font-mono text-[11px] text-[var(--text-muted)] sm:px-6">
        <span>
          {PROFILE.name} · {PROFILE.location}
        </span>
        <span>v2.0 · 2026</span>
      </div>
    </footer>
  );
}
