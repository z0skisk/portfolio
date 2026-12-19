export const GH_USER = 'z0skisk';

export interface Push {
  repoName: string;
  repoUrl: string;
  message: string;
  time: string;
}

// PushEvent payloads only carry the head sha, so each message needs its own request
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

  const res = await fetch(`https://api.github.com/users/${GH_USER}/events/public?per_page=15`);
  if (!res.ok) throw new Error('Failed to fetch events');
  const events: any[] = await res.json();

  const pushes: Push[] = [];
  for (const event of events) {
    if (pushes.length === limit) break;
    if (event.type !== 'PushEvent') continue;

    const commitRes = await fetch(`https://api.github.com/repos/${event.repo.name}/commits/${event.payload.head}`);
    if (commitRes.status === 404 || commitRes.status === 422) continue; // commit or repo is gone
    if (!commitRes.ok) throw new Error('Failed to fetch commit');
    const { commit } = await commitRes.json();

    pushes.push({
      repoName: event.repo.name.split('/')[1],
      repoUrl: `https://github.com/${event.repo.name}`,
      message: commit.message.split('\n')[0],
      time: event.created_at,
    });
  }
  return pushes;
}
