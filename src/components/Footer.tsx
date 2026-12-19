import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          © 2026 {PROFILE.name} — {PROFILE.location}
        </p>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          React · Vite · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
