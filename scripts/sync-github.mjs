import { writeFileSync, existsSync, readFileSync } from 'node:fs';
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

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchRepos(token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ifeoluwa-portfolio-sync',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = process.env.GH_SYNC_TOKEN
    ? 'https://api.github.com/user/repos?per_page=100&affiliation=owner&sort=updated'
    : `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`;

  const response = await fetch(endpoint, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function fetchContributions(token) {
  if (token) {
    const query = `
      query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'ifeoluwa-portfolio-sync',
      },
      body: JSON.stringify({ query, variables: { login: USERNAME } }),
    });

    if (!response.ok) {
      throw new Error(`GitHub GraphQL returned ${response.status}`);
    }

    const json = await response.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (calendar) {
      const days = calendar.weeks.flatMap((week) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        }))
      );
      return {
        total: calendar.totalContributions ?? 0,
        days,
      };
    }
  }

  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`
  );
  if (!response.ok) {
    throw new Error(`Contributions API returned ${response.status}`);
  }
  const data = await response.json();
  return {
    total: data?.total?.lastYear ?? 0,
    days: Array.isArray(data?.contributions) ? data.contributions : [],
  };
}

async function main() {
  const token = process.env.GH_SYNC_TOKEN || process.env.GITHUB_TOKEN || '';

  let existing = {
    syncedAt: null,
    byName: {},
    extraPublicRepos: [],
    contributions: { total: 0, days: [] },
  };
  if (existsSync(OUTPUT_PATH)) {
    try {
      existing = JSON.parse(readFileSync(OUTPUT_PATH, 'utf8'));
    } catch {
      // Ignore parse error
    }
  }

  let byName = existing.byName || {};
  let extraPublicRepos = existing.extraPublicRepos || [];
  let contributions = existing.contributions || { total: 0, days: [] };

  try {
    const repos = await fetchRepos(token);
    const nextByName = {};
    const nextExtra = [];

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

      nextByName[repo.name.toLowerCase()] = entry;

      if (!repo.private && !KNOWN_REPOS.has(repo.name) && (entry.description || entry.homepage)) {
        nextExtra.push(entry);
      }
    }

    byName = nextByName;
    extraPublicRepos = nextExtra.slice(0, 6);
  } catch (error) {
    console.warn(`GitHub repos sync skipped: ${error.message}`);
  }

  try {
    contributions = await fetchContributions(token);
  } catch (error) {
    console.warn(`GitHub contributions sync skipped: ${error.message}`);
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    byName,
    extraPublicRepos,
    contributions,
  };

  writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    `Synced ${Object.keys(byName).length} repos, ${contributions.total} contributions to ${OUTPUT_PATH}`
  );
}

main();
