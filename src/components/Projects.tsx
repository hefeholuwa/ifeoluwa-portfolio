import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './Icons';
import {
  ContrastCraftMockup,
  NaijaVoteMockup,
  PageDockMockup,
  StoreloMockup,
} from './ProjectMockups';
import { Reveal } from './Reveal';

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'commerce', label: 'Commerce' },
  { id: 'devtools', label: 'DevTools' },
  { id: 'civic', label: 'Civic & Consumer' },
];

function renderMockup(id: string) {
  switch (id) {
    case 'storelo':
      return <StoreloMockup />;
    case 'pagedock':
      return <PageDockMockup />;
    case 'contrastcraft':
      return <ContrastCraftMockup />;
    case 'naijavote':
      return <NaijaVoteMockup />;
    default:
      return null;
  }
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const featuredList = filtered.filter((p) => p.featured);
  const secondaryList = filtered.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter bar */}
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                02 / Selected Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-heading)] sm:text-4xl">
                Platforms shipped end-to-end.
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1 border-b border-[var(--border-hairline)] pb-1"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    filter === f.id
                      ? 'bg-[var(--text-heading)] text-[var(--bg-page)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Featured Case Studies */}
        <div className="mt-12 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {featuredList.map((project, index) => {
            const mockup = renderMockup(project.id);
            const num = String(index + 1).padStart(2, '0');

            return (
              <Reveal key={project.id}>
                <article
                  id={`project-${project.id}`}
                  className="grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
                >
                  {/* Copy Side */}
                  <div className="min-w-0 lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
                      <span>{num}</span>
                      <span>/</span>
                      <span
                        className={
                          project.visibility === 'Live Production'
                            ? 'text-emerald-500 font-semibold'
                            : 'text-[var(--accent-primary)]'
                        }
                      >
                        {project.visibility}
                      </span>
                      <span>·</span>
                      <span>{project.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-heading)] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.summary}
                    </p>

                    <p className="mt-4 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-heading)] px-4 py-2 text-[var(--bg-page)] transition-opacity hover:opacity-90"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Site
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-[var(--text-heading)] transition-colors hover:border-[var(--accent-primary)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1 text-[var(--text-muted)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:text-[var(--text-heading)]"
                      >
                        Architecture Notes
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Preview Side */}
                  <div className="min-w-0 lg:col-span-6">{mockup}</div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Secondary Projects Ledger Rows */}
        {secondaryList.length > 0 && (
          <Reveal className="mt-6 border-t border-[var(--border-hairline)] pt-10">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Additional Private &amp; Client Builds
            </p>
            <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {secondaryList.map((project, idx) => (
                <div
                  key={project.id}
                  className="group grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {String(featuredList.length + idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h4 className="font-display text-lg font-bold text-[var(--text-heading)]">
                          {project.title}
                        </h4>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {project.visibility}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] sm:col-span-5">
                    {project.tagline} —{' '}
                    <span className="font-mono text-[11px]">{project.stack.join(' · ')}</span>
                  </p>

                  <div className="sm:col-span-3 sm:text-right">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      Inspect Notes <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {/* Architecture Notes Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <span className="font-mono text-xs text-[var(--accent-primary)]">
                  {activeProject.visibility} · {activeProject.period}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--text-heading)]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{activeProject.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                autoFocus
                className="rounded-md border border-[var(--border-hairline)] p-2 text-[var(--text-muted)] hover:text-[var(--text-heading)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-primary)]">
              {activeProject.summary}
            </p>

            {activeProject.metrics && (
              <div className="mt-5 grid grid-cols-2 divide-x divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] py-3 sm:grid-cols-4">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="px-3 text-center">
                    <p className="font-display text-xl font-bold text-[var(--text-heading)]">
                      {m.value}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">{m.label}</p>
                  </div>
                ))}
              </div>
            )}

            <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Engineering Breakdown
            </h4>
            <ul className="mt-3 space-y-2.5">
              {activeProject.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-5">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-heading)] px-4 py-2 text-xs font-semibold text-[var(--bg-page)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Live Site
                </a>
              )}
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--text-heading)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  View Repository
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
