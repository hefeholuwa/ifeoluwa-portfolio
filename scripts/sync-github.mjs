import { writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const USERNAME = 'hefeholuwa';
const OUTPUT_PATH = resolve(process.cwd(), 'src/data/github-sync.json');

const KNOWN_REPOS = new Set([
  'pagedock',
  'contrastcraft',
  'naija-vote-2027',
  'Storelo.',
  'SpeakLIfe',
  'ifeoluwa-portfolio',
]);

async function fetchRepos() {
  const token = process.env.GH_SYNC_TOKEN || process.env.GITHUB_TOKEN;
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ifeoluwa-portfolio-sync',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Use /user/repos when a personal token is provided so private repo metadata can sync too.
  const endpoint = process.env.GH_SYNC_TOKEN
    ? 'https://api.github.com/user/repos?per_page=100&affiliation=owner&sort=updated'
    : `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`;

  const response = await fetch(endpoint, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function main() {
  try {
    const repos = await fetchRepos();

    const byName = {};
    const extraPublicRepos = [];

    for (const repo of repos) {
      if (repo.fork) continue;

      const entry = {
        name: repo.name,
        description: repo.description || '',
        homepage: repo.homepage ? repo.homepage.trim() : '',
        url: repo.html_url,
        language: repo.language || '',
        stars: repo.stargazers_count || 0,
        pushedAt: repo.pushed_at,
        private: Boolean(repo.private),
      };

      byName[repo.name.toLowerCase()] = entry;

      if (!repo.private && !KNOWN_REPOS.has(repo.name) && (entry.description || entry.homepage)) {
        extraPublicRepos.push(entry);
      }
    }

    const payload = {
      syncedAt: new Date().toISOString(),
      byName,
      extraPublicRepos: extraPublicRepos.slice(0, 6),
    };

    writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(
      `Synced ${Object.keys(byName).length} repos (${extraPublicRepos.length} extra public) to ${OUTPUT_PATH}`
    );
  } catch (error) {
    console.warn(`GitHub sync skipped: ${error.message}`);
    if (!existsSync(OUTPUT_PATH)) {
      const fallback = {
        syncedAt: null,
        byName: {},
        extraPublicRepos: [],
      };
      writeFileSync(OUTPUT_PATH, `${JSON.stringify(fallback, null, 2)}\n`, 'utf8');
    }
  }
}

main();
