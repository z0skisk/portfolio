export const GH_USER = 'z0skisk';

export interface Push {
  repoName: string;
  repoUrl: string;
  message: string;
  time: string;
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

  const perPage = Math.min(15, limit + 5);
  const res = await fetch(
    `https://api.github.com/users/${GH_USER}/repos?sort=pushed&direction=desc&type=owner&per_page=${perPage}`
  );
  if (!res.ok) throw new Error('Failed to fetch repos');
  const repos: any[] = await res.json();

  const pushes: Push[] = [];
  for (const repo of repos) {
    if (pushes.length === limit) break;
    if (repo.fork) continue;

    const commitRes = await fetch(`https://api.github.com/repos/${repo.full_name}/commits?per_page=1`);
    if (commitRes.status === 404 || commitRes.status === 409 || commitRes.status === 422) continue;
    if (!commitRes.ok) throw new Error('Failed to fetch commit');
    const [latest]: any[] = await commitRes.json();
    if (!latest?.commit?.message) continue;

    pushes.push({
      repoName: repo.name,
      repoUrl: repo.html_url || `https://github.com/${repo.full_name}`,
      message: latest.commit.message.split('\n')[0],
      time: repo.pushed_at || latest.commit.committer?.date || latest.commit.author?.date,
    });
  }
  return pushes;
}
