import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getGroupedBlogPosts } from '../scripts/utils/blogs';

export async function GET(context: APIContext) {
  const site = context.site ?? 'https://zoskisk.com';
  const groups = await getGroupedBlogPosts();

  const items = groups.map(({ slug, en }) => {
    const post = en!;
    const link = new URL(`/blogs/en/${slug}`, site).toString();

    return {
      title: post.data.title,
      description: post.data.description,
      link,
      pubDate: post.data.date,
      ...(post.data.image && {
        enclosure: {
          url: new URL(post.data.image, site).toString(),
          type: 'image/png',
        },
      }),
    };
  });

  return rss({
    title: 'Khoa Ngo Blogs',
    description: 'Blog posts about many things that I learn and explore.',
    site,
    items,
    customData: '<language>en-us</language>',
  });
}
