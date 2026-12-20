export const prerender = false;

import type { APIRoute } from 'astro';
import { fetchPushesFromGitHub } from '../../scripts/utils/github';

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
    const pushes = await fetchPushesFromGitHub(limit, headers);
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
