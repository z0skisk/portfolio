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
    const perPage = Math.min(15, limit + 5);
    const res = await fetch(
      `https://api.github.com/users/${GH_USER}/repos?sort=pushed&direction=desc&type=owner&per_page=${perPage}`,
      { headers }
    );
    if (!res.ok) {
      return new Response(JSON.stringify({ pushes: [] }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': CACHE_ERR,
        },
      });
    }

    const repos: any[] = await res.json();
    const pushes: Push[] = [];
    for (const repo of repos) {
      if (pushes.length === limit) break;
      if (repo.fork) continue;

      const commitRes = await fetch(
        `https://api.github.com/repos/${repo.full_name}/commits?per_page=1`,
        { headers }
      );
      if (commitRes.status === 404 || commitRes.status === 409 || commitRes.status === 422) continue;
      if (!commitRes.ok) {
        return new Response(JSON.stringify({ pushes }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': CACHE_ERR,
          },
        });
      }

      const [latest]: any[] = await commitRes.json();
      if (!latest?.commit?.message) continue;

      pushes.push({
        repoName: repo.name,
        repoUrl: repo.html_url || `https://github.com/${repo.full_name}`,
        message: latest.commit.message.split('\n')[0],
        time: repo.pushed_at || latest.commit.committer?.date || latest.commit.author?.date,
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
