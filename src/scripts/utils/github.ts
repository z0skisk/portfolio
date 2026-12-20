export const GH_USER = 'z0skisk';
export const GH_ACTIVITY_CACHE_KEY = 'gh_activity_cache_v2';
export const GH_CACHE_TTL_MS = 10 * 60 * 1000;

export interface Push {
  repoName: string;
  repoUrl: string;
  message: string;
  time: string;
}

interface RepoSummary {
  name: string;
  full_name: string;
  html_url?: string;
  fork?: boolean;
  pushed_at?: string;
}

interface CommitSummary {
  commit?: {
    message?: string;
    committer?: { date?: string };
    author?: { date?: string };
  };
}

export function readCachedPushes(allowExpired = false): Push[] | null {
  try {
    const raw = localStorage.getItem(GH_ACTIVITY_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.data) || parsed.data.length === 0) return null;
    if (!allowExpired && Date.now() - parsed.timestamp >= GH_CACHE_TTL_MS) return null;
    return parsed.data as Push[];
  } catch {
    return null;
  }
}

export function writeCachedPushes(pushes: Push[]): void {
  try {
    localStorage.setItem(
      GH_ACTIVITY_CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data: pushes })
    );
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchPushesFromGitHub(
  limit: number,
  headers?: Record<string, string>
): Promise<Push[]> {
  const perPage = Math.min(15, limit + 5);
  const res = await fetch(
    `https://api.github.com/users/${GH_USER}/repos?sort=pushed&direction=desc&type=owner&per_page=${perPage}`,
    headers ? { headers } : undefined
  );
  if (!res.ok) throw new Error('Failed to fetch repos');

  const repos: RepoSummary[] = await res.json();
  const candidates = repos.filter((repo) => !repo.fork).slice(0, limit + 3);

  const results = await Promise.all(
    candidates.map(async (repo): Promise<Push | null> => {
      try {
        const commitRes = await fetch(
          `https://api.github.com/repos/${repo.full_name}/commits?per_page=1`,
          headers ? { headers } : undefined
        );
        if (!commitRes.ok) return null;
        const [latest]: CommitSummary[] = await commitRes.json();
        const rawMessage = latest?.commit?.message;
        if (!rawMessage) return null;

        return {
          repoName: repo.name,
          repoUrl: repo.html_url || `https://github.com/${repo.full_name}`,
          message: rawMessage.split('\n')[0],
          time: repo.pushed_at || latest.commit?.committer?.date || latest.commit?.author?.date || '',
        };
      } catch {
        return null;
      }
    })
  );

  return results.filter((item): item is Push => item !== null).slice(0, limit);
}

export async function fetchRecentPushes(limit: number): Promise<Push[]> {
  try {
    const apiRes = await fetch(`/api/github-activity?limit=${limit}`);
    if (apiRes.ok) {
      const data = await apiRes.json();
      if (Array.isArray(data?.pushes)) return data.pushes;
    }
  } catch {
    // fallback to direct GitHub API
  }

  return fetchPushesFromGitHub(limit);
}
