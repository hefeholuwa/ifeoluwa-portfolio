import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import githubSync from '../data/github-sync.json';

interface SyncedRepo {
  name: string;
  description: string;
  homepage: string;
  url: string;
  language: string;
  stars: number;
  pushedAt: string;
  private: boolean;
}

const REPO_NAME_BY_ID: Record<string, string> = {
  storelo: 'storelo.',
  pagedock: 'pagedock',
  contrastcraft: 'contrastcraft',
  naijavote: 'naija-vote-2027',
  speaklife: 'speaklife',
};

const CATEGORIES: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: 'all' },
  { key: 'commerce', label: 'commerce' },
  { key: 'devtools', label: 'devtools' },
  { key: 'civic', label: 'civic' },
];

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showMoreRepos, setShowMoreRepos] = useState(false);

  const syncedByName = githubSync.byName as Record<string, SyncedRepo>;
  const extraRepos = githubSync.extraPublicRepos as SyncedRepo[];

  const visibleProjects =
    category === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === category);

  return (
    <section id="projects" className="border-t border-[var(--border-hairline)] py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-editorial text-[28px] italic leading-none tracking-[-0.01em] text-[var(--text-heading)]">
          projects.
        </h2>

        <div className="flex items-center gap-1 text-[12px]" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((item) => {
            const active = category === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item.key)}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  active
                    ? 'bg-[var(--bg-surface)] font-medium text-[var(--text-heading)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 divide-y divide-[var(--border-hairline)]">
        {visibleProjects.map((project) => {
          const isExpanded = expandedId === project.id;
          const synced = syncedByName[REPO_NAME_BY_ID[project.id] ?? project.id];
          const liveUrl = project.liveUrl || synced?.homepage || undefined;
          const stars = synced?.stars ?? 0;

          return (
            <article key={project.id} className="py-5 first:pt-2 last:pb-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h3 className="text-[15px] font-semibold text-[var(--text-heading)]">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {project.visibility === 'Live Production' ? 'live' : project.visibility === 'Public Project' ? 'public' : 'private'}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[12px]">
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
                    >
                      Website
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
                    >
                      GitHub
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
                  >
                    {isExpanded ? 'Hide' : 'Notes'}
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-primary)]">
                {project.tagline}.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                <span>{project.stack.slice(0, 4).join(' · ')}</span>
                {project.metrics && project.metrics.length > 0 && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>
                      {project.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(' · ')}
                    </span>
                  </>
                )}
                {stars > 0 && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{stars} stars</span>
                  </>
                )}
              </div>

              {isExpanded && (
                <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-[13px] leading-relaxed text-[var(--text-primary)]">
                  <p>{project.summary}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[var(--text-muted)]">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {extraRepos.length > 0 && (
        <div className="mt-4 pt-2">
          <button
            type="button"
            onClick={() => setShowMoreRepos((prev) => !prev)}
            className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
          >
            {showMoreRepos ? 'Hide' : 'Show'} {extraRepos.length} more public repos synced from GitHub
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-150 ${
                showMoreRepos ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showMoreRepos && (
            <div className="mt-3 divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4">
              {extraRepos.map((repo) => (
                <div key={repo.name} className="py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[13px] font-medium text-[var(--text-heading)]">
                      {repo.name}
                    </span>
                    <div className="flex items-center gap-3 text-[12px]">
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                        >
                          Website
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                      >
                        GitHub
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  {repo.description && (
                    <p className="mt-1 text-[13px] text-[var(--text-primary)]">
                      {repo.description}
                    </p>
                  )}
                  {repo.language && (
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                      {repo.language}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
