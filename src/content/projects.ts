// Project data - edit this file to add/update projects

export interface ProjectGalleryVersion {
  label: string;
  images: string[];
  captions?: string[];
}

export interface Project {
  title: string;
  period: string;
  summary?: string;
  description: string;
  highlights?: string[];
  tech: { name: string; url: string }[];
  links: {
    live?: string;
    source?: string;
    post?: string;
  };
  versions: ProjectGalleryVersion[];
}

export function getProjectSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const projects: Project[] = [
  {
    title: 'OLED care',
    period: 'December 2026 to Present',
    summary: 'Chrome extension for OLED screens with true-black dark mode, media dimming, and burn-in protection.',
    description: 'Chrome extension for OLED screens built for true-black (#000000) dark mode and maximum burn-in protection. Extends Dark Reader site color profiles with deeper OLED tuning, lets you pick any element to darken, invert, hide, or drag anywhere on screen, and drop pure-black cover boxes over static logos baked into videos or streaming sites. Also runs on Edge, Brave, and Firefox.',
    highlights: [
      'True-black #000000 engine extending Dark Reader color profiles across light and already-dark sites',
      '4-channel tone sliders (Greys → black, bright colors, text & media dimming) plus scrollbar modes',
      'Pick any element to darken, invert, hide, or drag anywhere on screen with magnetic edge snapping',
      'Pure-black cover boxes for stubborn video/site logos, Lights off cinema mode, ~360 KB (Chrome, Brave, Edge & Firefox)',
    ],
    tech: [
      { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
      { name: 'Manifest V3', url: 'https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3' },
      { name: 'esbuild', url: 'https://esbuild.github.io/' }
    ],
    links: {
      source: 'https://github.com/z0skisk/oled-care',
      post: '/blogs/en/building-oled-care'
    },
    versions: [
      {
        label: 'YouTube',
        images: [
          '/assets/projects/oled-care/youtube-before.jpg',
          '/assets/projects/oled-care/youtube-after.jpg',
        ],
        captions: ['Before', 'After']
      },
      {
        label: 'Reddit',
        images: [
          '/assets/projects/oled-care/reddit-before.jpg',
          '/assets/projects/oled-care/reddit-after.jpg',
        ],
        captions: ['Before', 'After']
      },
      {
        label: 'Tinhte',
        images: [
          '/assets/projects/oled-care/tinhte-before.jpg',
          '/assets/projects/oled-care/tinhte-after.jpg',
        ],
        captions: ['Before', 'After']
      },
      {
        label: 'Wikipedia',
        images: [
          '/assets/projects/oled-care/wikipedia-before.jpg',
          '/assets/projects/oled-care/wikipedia-after.jpg',
          '/assets/projects/oled-care/wikipedia-after-grey20.jpg',
        ],
        captions: ['Before', 'After', 'Greys → black 20%']
      }
    ]
  },
  {
    title: 'Vectorizer Search',
    period: 'August 2026 to Present',
    summary: 'Vector similarity search across 10+ Vietnamese job boards and online stores, powered by a self-hosted embedding model.',
    description: 'Similarity search for job posts and products. Open a listing, and it finds others with similar content, even when the wording is different. It crawls 10+ Vietnamese job boards plus online stores, turns each listing into a vector with a self-hosted embedding model, and re-crawls on a schedule to keep data fresh. Comes with a Chrome extension and an admin dashboard. Private team project.',
    tech: [
      { name: 'Python', url: 'https://www.python.org/' },
      { name: 'FastAPI', url: 'https://fastapi.tiangolo.com/' },
      { name: 'Node.js', url: 'https://nodejs.org/' },
      { name: 'OpenSearch', url: 'https://opensearch.org/' },
      { name: 'Redis', url: 'https://redis.io/' },
      { name: 'Ollama', url: 'https://ollama.com/' },
      { name: 'Docker', url: 'https://www.docker.com/' }
    ],
    links: {},
    versions: []
  },
  {
    title: 'Little World Portfolio',
    period: 'October 2025 to Present',
    summary: 'Personal homepage, bilingual blog, and project archive built with Astro and TypeScript.',
    description: 'Personal homepage, blogs, projects for sharing experience. My first website built to learn web development, deployment, and more.',
    tech: [
      { name: 'Astro', url: 'https://astro.build/' },
      { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
      { name: 'Resend', url: 'https://resend.com/' },
      { name: 'Turnstile', url: 'https://www.cloudflare.com/products/turnstile/' },
      { name: 'Vercel', url: 'https://vercel.com/' },
      { name: 'Docker', url: 'https://www.docker.com/' }
    ],
    links: {
      source: 'https://github.com/z0skisk/portfolio'
    },
    versions: [
      {
        label: 'v2 (2026)',
        images: [
          '/assets/versions/v2/home-dark.png',
          '/assets/versions/v2/home-light.png',
          '/assets/versions/v2/projects-dark.png',
          '/assets/versions/v2/blogs-dark.png',
          '/assets/versions/v2/post-vi-dark.png',
          '/assets/versions/v2/contact-dark.png',
        ]
      },
      {
        label: 'v1 (2025)',
        images: [
          '/assets/versions/v1/home-dark.png',
          '/assets/versions/v1/home-light.png',
          '/assets/versions/v1/projects-dark.png',
          '/assets/versions/v1/blogs-dark.png',
          '/assets/versions/v1/post-vi-dark.png',
          '/assets/versions/v1/contact-dark.png',
        ]
      }
    ]
  },
  {
    title: 'Pawnshop Management App',
    period: 'June 2025 to September 2025',
    description: 'A simple, modern, and user-friendly pawnshop management software in Vietnamese language. Built for my uncle\'s business with real clients using it. Features include contract management with SQLite database.',
    tech: [
      { name: 'C#', url: 'https://learn.microsoft.com/dotnet/csharp/' },
      { name: 'SQLite', url: 'https://www.sqlite.org/index.html' },
      { name: '.NET 8', url: 'https://dotnet.microsoft.com/' },
      { name: 'Windows Forms', url: 'https://learn.microsoft.com/dotnet/desktop/winforms/' }
    ],
    links: {
      source: 'https://github.com/z0skisk/QuanLyHopDong'
    },
    versions: [
      {
        label: 'v1',
        images: [
          '/assets/projects/pawnshop-app/1.png',
          '/assets/projects/pawnshop-app/2.png',
          '/assets/projects/pawnshop-app/3.png',
        ]
      }
    ]
  },
  {
    title: 'Coding Puzzles',
    period: 'Updated December 2026',
    description: 'My solutions for CodinGame puzzles and Advent of Code 2025, written in C++, JavaScript and TypeScript.',
    tech: [
      { name: 'C++', url: 'https://isocpp.org/' },
      { name: 'JavaScript', url: 'https://developer.mozilla.org/docs/Web/JavaScript' },
      { name: 'TypeScript', url: 'https://www.typescriptlang.org/' }
    ],
    links: {
      source: 'https://github.com/z0skisk/coding-puzzles'
    },
    versions: []
  }
];
