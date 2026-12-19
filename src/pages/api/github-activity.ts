export const prerender = false;

import type { APIRoute } from 'astro';
import { GH_USER, type Push } from '../../scripts/utils/github';

const CACHE_OK = 'public, s-maxage=3600, stale-while-revalidate=86400';
const CACHE_ERR = 'public, s-maxage=300';

export const GET: APIRoute = async ({ url }) => {
  const rawLimit = Number(url.searchParams.get('limit') ?? '1');
  const limit = Number.isFinite(rawLimit) ? Math.min(5, Math.max(1, Math.floor(rawLimit))) : 1;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'zoskisk-portfolio',
  };
  const token = import.meta.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${GH_USER}/events/public?per_page=15`, {
      headers,
    });
    if (!res.ok) {
      return new Response(JSON.stringify({ pushes: [] }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': CACHE_ERR,
        },
      });
    }

    const events: any[] = await res.json();
    const pushes: Push[] = [];
    for (const event of events) {
      if (pushes.length === limit) break;
      if (event.type !== 'PushEvent') continue;

      const commitRes = await fetch(
        `https://api.github.com/repos/${event.repo.name}/commits/${event.payload.head}`,
        { headers }
      );
      if (commitRes.status === 404 || commitRes.status === 422) continue;
      if (!commitRes.ok) {
        return new Response(JSON.stringify({ pushes }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': CACHE_ERR,
          },
        });
      }

      const { commit } = await commitRes.json();
      pushes.push({
        repoName: event.repo.name.split('/')[1],
        repoUrl: `https://github.com/${event.repo.name}`,
        message: commit.message.split('\n')[0],
        time: event.created_at,
      });
    }

    return new Response(JSON.stringify({ pushes }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': CACHE_OK,
      },
    });
  } catch {
    return new Response(JSON.stringify({ pushes: [] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': CACHE_ERR,
      },
    });
  }
};
