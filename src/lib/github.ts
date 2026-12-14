// Reads public repo details from GitHub at build time. The site rebuilds daily
// (see .github/workflows/deploy.yml), so stars, languages and dates stay current.
// Any failure falls back to the text in profile.ts: a build never breaks on GitHub.

export type Repo = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string | null;
  topics: string[];
  fork: boolean;
  archived: boolean;
};

let cache: Promise<Repo[]> | undefined;

export function publicRepos(user: string): Promise<Repo[]> {
  cache ??= load(user);
  return cache;
}

async function load(user: string): Promise<Repo[]> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'zaeimi.dev-build',
  };
  // In GitHub Actions the workflow's token lifts the rate limit; locally it is optional.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&type=owner&sort=pushed`, {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const data = (await res.json()) as any[];
    return data.map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count ?? 0,
      pushedAt: r.pushed_at,
      topics: r.topics ?? [],
      fork: !!r.fork,
      archived: !!r.archived,
    }));
  } catch (err) {
    console.warn(`[github] using fallback text: ${(err as Error).message}`);
    return [];
  }
}

export function monthYear(iso: string | null): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString('en-CA', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
