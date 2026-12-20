import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blogs'>;
export type BlogLang = 'en' | 'vi';

export interface GroupedBlogPost {
  slug: string;
  en?: BlogEntry;
  vi?: BlogEntry;
  langs: BlogLang[];
  isUpcoming: boolean;
}

export function getBlogSlug(id: string): string {
  return id.split('/')[0];
}

export function getBlogLang(id: string): BlogLang {
  return id.endsWith('/vi.md') ? 'vi' : 'en';
}

export async function getGroupedBlogPosts(): Promise<GroupedBlogPost[]> {
  const allPosts = await getCollection('blogs');
  const bySlug = new Map<string, { en?: BlogEntry; vi?: BlogEntry }>();

  allPosts.forEach((post: BlogEntry) => {
    const slug = getBlogSlug(post.id);
    const lang = getBlogLang(post.id);
    if (!bySlug.has(slug)) bySlug.set(slug, {});
    bySlug.get(slug)![lang] = post;
  });

  return Array.from(bySlug.entries())
    .filter(([, group]) => Boolean(group.en))
    .map(([slug, group]) => {
      const langs: BlogLang[] = [];
      if (group.en) langs.push('en');
      if (group.vi) langs.push('vi');
      const isUpcoming =
        Boolean(group.en?.data.tags.includes('upcoming')) ||
        Boolean(group.vi?.data.tags.includes('upcoming'));
      return { slug, en: group.en, vi: group.vi, langs, isUpcoming };
    })
    .sort((a, b) => new Date(b.en!.data.date).getTime() - new Date(a.en!.data.date).getTime());
}

export async function getAllBlogStaticPaths() {
  const posts = await getCollection('blogs');
  const langsBySlug = new Map<string, Set<BlogLang>>();

  posts.forEach((post: BlogEntry) => {
    const slug = getBlogSlug(post.id);
    const lang = getBlogLang(post.id);
    if (!langsBySlug.has(slug)) langsBySlug.set(slug, new Set());
    langsBySlug.get(slug)!.add(lang);
  });

  return posts.map((post: BlogEntry) => {
    const slug = getBlogSlug(post.id);
    const lang = getBlogLang(post.id);
    const langSet = langsBySlug.get(slug);
    const langs: BlogLang[] = [];
    if (langSet?.has('en')) langs.push('en');
    if (langSet?.has('vi')) langs.push('vi');

    return {
      params: { lang, slug },
      props: { post, lang, slug, langs },
    };
  });
}
