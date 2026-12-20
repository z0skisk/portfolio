// Project data - edit this file to add/update projects
import type { Lang } from '../i18n/ui';
import { localizePath } from '../i18n/ui';

export interface ProjectGalleryVersion {
  label: string;
  images: string[];
  captions?: string[];
}

export interface Project {
  title: string;
  period: string;
  periodVi?: string;
  summary?: string;
  summaryVi?: string;
  description: string;
  descriptionVi?: string;
  highlights?: string[];
  highlightsVi?: string[];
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

export function getLocalizedProjects(lang: Lang): Project[] {
  return projects.map((project) => ({
    ...project,
    period: lang === 'vi' && project.periodVi ? project.periodVi : project.period,
    summary: lang === 'vi' && project.summaryVi ? project.summaryVi : project.summary,
    description: lang === 'vi' && project.descriptionVi ? project.descriptionVi : project.description,
    highlights: lang === 'vi' && project.highlightsVi ? project.highlightsVi : project.highlights,
    links: {
      ...project.links,
      post: project.links.post ? localizePath(project.links.post, lang) : undefined,
    },
  }));
}

export const projects: Project[] = [
  {
    title: 'OLED care',
    period: 'December 2026 to Present',
    periodVi: 'Tháng 12/2026 đến nay',
    summary: 'Chrome extension for OLED screens with true-black dark mode, media dimming, and burn-in protection.',
    summaryVi: 'Extension cho màn hình OLED với nền đen tuyền #000000, làm tối ảnh/video và chống burn-in.',
    description: 'Chrome extension for OLED screens built for true-black (#000000) dark mode and maximum burn-in protection. Extends Dark Reader site color profiles with deeper OLED tuning, lets you pick any element to darken, invert, hide, or drag anywhere on screen, and drop pure-black cover boxes over static logos baked into videos or streaming sites. Also runs on Edge, Brave, and Firefox.',
    descriptionVi: 'Extension cho màn hình OLED tối ưu nền đen tuyền (#000000) và hạn chế burn-in tối đa. Kế thừa bộ profile màu của Dark Reader kèm tinh chỉnh sâu cho OLED, cho phép chọn bất kỳ phần tử nào để làm tối, đảo màu, ẩn hoặc kéo đi chỗ khác, và tạo ô đen tuyền che logo dính sẵn trong video hay web phim. Chạy được trên Chrome, Edge, Brave và Firefox.',
    highlights: [
      'True-black #000000 engine extending Dark Reader color profiles across light and already-dark sites',
      '4-channel tone sliders (Greys → black, bright colors, text & media dimming) plus scrollbar modes',
      'Pick any element to darken, invert, hide, or drag anywhere on screen with magnetic edge snapping',
      'Pure-black cover boxes for stubborn video/site logos, Lights off cinema mode, ~360 KB (Chrome, Brave, Edge & Firefox)',
    ],
    highlightsVi: [
      'Engine đen tuyền #000000 kế thừa profile Dark Reader cho cả web sáng lẫn web vốn đã tối',
      '4 thanh trượt chỉnh tông (Greys → black, màu sáng, chữ & ảnh/video) kèm chế độ scrollbar riêng',
      'Chọn phần tử để làm tối, đảo màu, ẩn hoặc kéo thả di chuyển với tự hít cạnh',
      'Ô đen tuyền che logo cứng trong video, chế độ xem phim Lights off, ~360 KB (Chrome, Brave, Edge & Firefox)',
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
    periodVi: 'Tháng 8/2026 đến nay',
    summary: 'Vector similarity search across 10+ Vietnamese job boards and online stores, powered by a self-hosted embedding model.',
    summaryVi: 'Tìm kiếm tương đồng bằng vector trên hơn 10 trang tuyển dụng & thương mại điện tử Việt Nam, dùng model embedding tự host.',
    description: 'Similarity search for job posts and products. Open a listing, and it finds others with similar content, even when the wording is different. It crawls 10+ Vietnamese job boards plus online stores, turns each listing into a vector with a self-hosted embedding model, and re-crawls on a schedule to keep data fresh. Comes with a Chrome extension and an admin dashboard. Private team project.',
    descriptionVi: 'Hệ thống tìm kiếm tương đồng cho tin tuyển dụng và sản phẩm. Mở một tin bất kỳ là tìm được các tin có nội dung gần giống dù cách viết khác nhau. Crawl hơn 10 trang việc làm và bán hàng tại Việt Nam, chuyển nội dung thành vector bằng model embedding tự host và tự crawl lại theo lịch. Kèm Chrome extension và trang quản trị (dự án nội bộ của team).',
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
    periodVi: 'Tháng 10/2025 đến nay',
    summary: 'Personal homepage, bilingual blog, and project archive built with Astro and TypeScript.',
    summaryVi: 'Trang cá nhân, blog song ngữ và kho lưu trữ dự án xây dựng bằng Astro và TypeScript.',
    description: 'Personal homepage, blogs, projects for sharing experience. My first website built to learn web development, deployment, and more.',
    descriptionVi: 'Trang chủ cá nhân, blog song ngữ và nơi lưu trữ các dự án để chia sẻ kinh nghiệm. Website đầu tiên mình làm để học lập trình web và triển khai.',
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
    periodVi: 'Tháng 6/2025 đến tháng 9/2025',
    description: 'A simple, modern, and user-friendly pawnshop management software in Vietnamese language. Built for my uncle\'s business with real clients using it. Features include contract management with SQLite database.',
    descriptionVi: 'Phần mềm quản lý tiệm cầm đồ gọn nhẹ, dễ dùng bằng tiếng Việt. Làm cho cửa hàng của chú mình và đang có khách dùng thực tế, hỗ trợ quản lý hợp đồng lưu bằng SQLite.',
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
    periodVi: 'Cập nhật tháng 12/2026',
    description: 'My solutions for CodinGame puzzles and Advent of Code 2025, written in C++, JavaScript and TypeScript.',
    descriptionVi: 'Lời giải các bài puzzle trên CodinGame và Advent of Code 2025 viết bằng C++, JavaScript và TypeScript.',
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
