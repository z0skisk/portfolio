export type Lang = 'en' | 'vi';

/** Prefix internal routes with /vi for Vietnamese pages, keeping blog paths normalized. */
export function localizePath(path: string, lang: Lang): string {
  if (!path.startsWith('/')) return path;
  if (lang === 'en') {
    if (path.startsWith('/blogs/vi/')) return path.replace('/blogs/vi/', '/blogs/en/');
    if (path === '/vi' || path === '/vi/') return '/';
    if (path.startsWith('/vi/')) return path.slice(3);
    return path;
  }
  if (path.startsWith('/blogs/en/')) return path.replace('/blogs/en/', '/blogs/vi/');
  if (path.startsWith('/blogs/vi/')) return path;
  if (path === '/vi' || path === '/vi/' || path.startsWith('/vi/')) return path;
  if (path === '/') return '/vi/';
  return `/vi${path}`;
}

/** Map any current URL pathname to its counterpart in `targetLang` for switcher & hreflang tags. */
export function getAlternatePath(pathname: string, targetLang: Lang): string {
  const clean = pathname || '/';
  if (clean.startsWith('/blogs/en/')) {
    return targetLang === 'vi' ? clean.replace('/blogs/en/', '/blogs/vi/') : clean;
  }
  if (clean.startsWith('/blogs/vi/')) {
    return targetLang === 'en' ? clean.replace('/blogs/vi/', '/blogs/en/') : clean;
  }
  const stripped =
    clean === '/vi' || clean === '/vi/'
      ? '/'
      : clean.startsWith('/vi/')
        ? clean.slice(3)
        : clean;
  if (targetLang === 'en') return stripped;
  return stripped === '/' ? '/vi/' : `/vi${stripped}`;
}

const ui = {
  en: {
    locale: 'en-US',
    nav: {
      home: 'home',
      projects: 'projects',
      blogs: 'blogs',
      contact: 'contact',
      clockCity: 'Ho Chi Minh City',
      lightsOn: 'lights on',
      lightsOff: 'lights off',
      toggleThemeAria: 'Toggle color theme',
      openTerminalAria: 'Open terminal',
      mainNavAria: 'Main navigation',
      langSwitchAria: 'Switch to Vietnamese',
      backToTop: 'Back to top',
      backToTopTitle: 'Back to top (Z)',
    },
    footer: {
      location: 'Khoa Ngo, Ho Chi Minh City',
      copyDiscord: 'Copy Discord username: zoskisk',
      copyEmail: 'Copy email: contact@zoskisk.com',
      copyPhone: 'Copy phone: +84 966 346 694',
    },
    homeMeta: {
      title: 'Khoa Ngo | Web Developer Portfolio',
      description: 'Portfolio of Khoa Ngo (zoskisk), web developer. Building web apps, small tools, and sharing notes at zoskisk.com.',
    },
    hero: {
      location: 'Ho Chi Minh City, Vietnam',
      prefix: "Hi there,\nI'm ",
      names: ['Khoa.', 'zoskisk.', 'ZSK.'],
      roles: ['developer', 'gamer', 'side projects'],
      rolesAria: 'Roles',
      leadBefore: 'I build for the web, ',
      leadHighlight: 'ship side projects & small tools',
      leadAfter: ', and write notes here. Good things take time.',
      ctaProjects: 'view projects →',
      ctaContact: 'say hi',
      terminalPrefix: 'press ',
      terminalSuffix: ' for terminal',
      avatarAlt: 'Illustrated portrait of Khoa Ngo',
      avatarCaption: 'you will see me like this',
    },
    featured: {
      eyebrow: 'stuff i made',
      title: 'projects',
      allProjects: (n: number) => `all ${n} projects →`,
      liveDemo: 'Live Demo ↗',
      source: 'Source ↗',
      readPost: 'Read post →',
    },
    latestBlogs: {
      eyebrow: 'notes & essays',
      title: 'latest writing',
      allPosts: 'all posts →',
      ariaLabel: 'Latest blog posts',
      minRead: (n: number) => `${n} min read`,
    },
    timeline: {
      eyebrow: 'so far',
      title: 'timeline',
      caseFiles: (n: number) => `${String(n).padStart(2, '0')} case files`,
      hint: 'click a tab to open / close',
      ariaLabel: 'Timeline of my story',
      fileCount: (n: number) => `${n} ${n === 1 ? 'file' : 'files'}`,
      caseLabel: 'CASE',
      projectPrefix: 'project',
      open: 'open +',
    },
    games: {
      eyebrow: 'also',
      title: 'games',
      intro: 'open-source tinkering, self-hosting, building small tools ... and outside of code: games, anime, horror films, gym.',
      hint: 'click a cover for notes',
      ariaLabel: 'Favourite games',
      readNote: (title: string) => `Read note about ${title}`,
      scrollHint: 'scroll to next',
      swipeHint: 'swipe left or right',
      closeAria: 'Close',
    },
    sayHi: {
      eyebrow: 'if you want,',
      title: 'say hi.',
      lead: 'Have a project, question, or just want to talk code? Drop me a note.',
      ctaContact: 'open contact page →',
      endText: "endl... that's all for now.",
    },
    projectsPage: {
      metaTitle: 'Khoa Ngo Projects',
      metaDesc: 'A collection of web development projects by Khoa Ngo, featuring JavaScript, TypeScript, Node.js, and .NET applications.',
      eyebrow: 'stuff i made',
      title: 'projects',
      lead: "A few personal projects can be public that I've worked on.",
    },
    blogsPage: {
      metaTitle: 'Khoa Ngo Blogs',
      metaDesc: 'Blog posts about web development, tech, and many things I explore. Articles in English and Vietnamese.',
      eyebrow: 'notes & essays',
      title: 'blogs',
      lead: 'Sharing some knowledge, funny things in tech, and more.',
      searchPlaceholder: 'Search posts by title or tag...',
      filterLabel: 'Filter:',
      allFilter: 'All',
      empty: 'No posts found with that tag.',
    },
    blogPost: {
      allPosts: '← all posts',
      backToBlogs: '← back to blogs',
      top: '↑ top',
      minRead: (n: number) => `${n} min read`,
      projectBadge: (name: string) => `project: ${name} →`,
      viewProject: (name: string) => `view ${name} →`,
    },
    contactPage: {
      metaTitle: 'Contact | Khoa Ngo',
      metaDesc: 'Get in touch with Khoa Ngo.',
      eyebrow: 'if you want,',
      title: 'say hi',
      taglineLine1: 'leave me a message,',
      taglineLine2: "i'll remember you.",
      copy: 'copy',
      nameLabel: 'name',
      namePlaceholder: 'your name',
      emailLabel: 'email',
      emailPlaceholder: 'your email',
      messageLabel: 'message',
      messagePlaceholder: 'your message',
      submit: 'send message →',
      sending: 'sending…',
      errorGeneric: 'something went wrong, try again.',
      errorNetwork: 'network error, try again.',
    },
    thankYouPage: {
      metaTitle: 'Thank You | Khoa Ngo',
      metaDesc: 'Message sent successfully',
      eyebrow: 'message received',
      title: 'thank you',
      msg: "i've received your message and sent a confirmation to your email.",
      redirectBefore: 'redirecting to home in ',
      redirectAfter: 's…',
      goHome: '← go home now',
    },
  },
  vi: {
    locale: 'vi-VN',
    nav: {
      home: 'trang chủ',
      projects: 'dự án',
      blogs: 'blog',
      contact: 'liên hệ',
      clockCity: 'TP. Hồ Chí Minh',
      lightsOn: 'bật đèn',
      lightsOff: 'tắt đèn',
      toggleThemeAria: 'Đổi giao diện sáng tối',
      openTerminalAria: 'Mở terminal',
      mainNavAria: 'Điều hướng chính',
      langSwitchAria: 'Chuyển sang tiếng Anh',
      backToTop: 'Lên đầu trang',
      backToTopTitle: 'Lên đầu trang (Z)',
    },
    footer: {
      location: 'Khoa Ngô, TP. Hồ Chí Minh',
      copyDiscord: 'Copy Discord: zoskisk',
      copyEmail: 'Copy email: contact@zoskisk.com',
      copyPhone: 'Copy số điện thoại: +84 966 346 694',
    },
    homeMeta: {
      title: 'Khoa Ngô | Portfolio Lập Trình Web',
      description: 'Portfolio của Khoa Ngô (zoskisk), lập trình viên web. Làm side projects, công cụ nhỏ và viết note tại zoskisk.com.',
    },
    hero: {
      location: 'TP. Hồ Chí Minh, Việt Nam',
      prefix: 'Chào bạn,\nmình là ',
      names: ['Khoa.', 'zoskisk.', 'ZSK.'],
      roles: ['lập trình viên', 'game thủ', 'side projects'],
      rolesAria: 'Vai trò',
      leadBefore: 'Mình làm web, ',
      leadHighlight: 'tạo các side project & tool nhỏ',
      leadAfter: ', và viết lại những gì học được ở đây. Cứ từ từ rồi mọi thứ sẽ tốt.',
      ctaProjects: 'xem dự án →',
      ctaContact: 'liên hệ',
      terminalPrefix: 'nhấn ',
      terminalSuffix: ' để mở terminal',
      avatarAlt: 'Ảnh chân dung minh họa của Khoa Ngô',
      avatarCaption: 'ngoài đời cũng giống vậy',
    },
    featured: {
      eyebrow: 'những thứ mình làm',
      title: 'dự án',
      allProjects: (n: number) => `xem cả ${n} dự án →`,
      liveDemo: 'Xem thử ↗',
      source: 'Mã nguồn ↗',
      readPost: 'Đọc bài viết →',
    },
    latestBlogs: {
      eyebrow: 'ghi chép & chia sẻ',
      title: 'bài viết mới',
      allPosts: 'tất cả bài →',
      ariaLabel: 'Các bài viết mới nhất',
      minRead: (n: number) => `${n} phút đọc`,
    },
    timeline: {
      eyebrow: 'đến giờ',
      title: 'hành trình',
      caseFiles: (n: number) => `${String(n).padStart(2, '0')} hồ sơ`,
      hint: 'bấm vào tab để mở / đóng',
      ariaLabel: 'Hành trình theo thời gian',
      fileCount: (n: number) => `${n} hồ sơ`,
      caseLabel: 'HỒ SƠ',
      projectPrefix: 'dự án',
      open: 'mở +',
    },
    games: {
      eyebrow: 'ngoài code',
      title: 'games',
      intro: 'vọc mã nguồn mở, tự host dịch vụ, làm tool nhỏ ... và ngoài giờ code: chơi game, xem anime, phim kinh dị, tập gym.',
      hint: 'bấm bìa game để đọc ghi chú',
      ariaLabel: 'Các game yêu thích',
      readNote: (title: string) => `Đọc ghi chú về ${title}`,
      scrollHint: 'cuộn để xem tiếp',
      swipeHint: 'vuốt trái hoặc phải',
      closeAria: 'Đóng',
    },
    sayHi: {
      eyebrow: 'nếu cần,',
      title: 'liên hệ.',
      lead: 'Có dự án, câu hỏi hay chỉ muốn trao đổi về code? Nhắn mình một tiếng.',
      ctaContact: 'mở trang liên hệ →',
      endText: 'endl... tạm vậy đã.',
    },
    projectsPage: {
      metaTitle: 'Dự án | Khoa Ngô',
      metaDesc: 'Tổng hợp các dự án lập trình web và công cụ cá nhân của Khoa Ngô với JavaScript, TypeScript, Node.js và .NET.',
      eyebrow: 'những thứ mình làm',
      title: 'dự án',
      lead: 'Vài dự án cá nhân có thể công khai mà mình đã làm.',
    },
    blogsPage: {
      metaTitle: 'Blog | Khoa Ngô',
      metaDesc: 'Các bài viết về lập trình web, kỹ thuật và công cụ cá nhân bằng tiếng Việt và tiếng Anh.',
      eyebrow: 'ghi chép & chia sẻ',
      title: 'blog',
      lead: 'Chia sẻ kiến thức, bug thực tế và các thứ mình tự vọc.',
      searchPlaceholder: 'Tìm bài theo tiêu đề hoặc tag...',
      filterLabel: 'Lọc:',
      allFilter: 'Tất cả',
      empty: 'Không có bài nào khớp tag này.',
    },
    blogPost: {
      allPosts: '← tất cả bài',
      backToBlogs: '← về trang blog',
      top: '↑ đầu trang',
      minRead: (n: number) => `${n} phút đọc`,
      projectBadge: (name: string) => `dự án: ${name} →`,
      viewProject: (name: string) => `xem ${name} →`,
    },
    contactPage: {
      metaTitle: 'Liên hệ | Khoa Ngô',
      metaDesc: 'Liên hệ với Khoa Ngô.',
      eyebrow: 'nếu cần,',
      title: 'liên hệ',
      taglineLine1: 'để lại lời nhắn nhé,',
      taglineLine2: 'mình sẽ nhớ bạn.',
      copy: 'copy',
      nameLabel: 'tên',
      namePlaceholder: 'tên của bạn',
      emailLabel: 'email',
      emailPlaceholder: 'email của bạn',
      messageLabel: 'lời nhắn',
      messagePlaceholder: 'nội dung bạn muốn nhắn',
      submit: 'gửi tin nhắn →',
      sending: 'đang gửi…',
      errorGeneric: 'có lỗi xảy ra, thử lại nhé.',
      errorNetwork: 'lỗi mạng, thử lại nhé.',
    },
    thankYouPage: {
      metaTitle: 'Cảm ơn | Khoa Ngô',
      metaDesc: 'Đã gửi tin nhắn thành công',
      eyebrow: 'đã nhận tin nhắn',
      title: 'cảm ơn',
      msg: 'mình đã nhận được tin nhắn và gửi email xác nhận cho bạn.',
      redirectBefore: 'tự quay về trang chủ sau ',
      redirectAfter: 's…',
      goHome: '← về trang chủ ngay',
    },
  },
} as const;

export function getUi(lang: Lang) {
  return ui[lang];
}
