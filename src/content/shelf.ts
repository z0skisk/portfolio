import type { Lang } from '../i18n/ui';

export interface ShelfItem {
  title: string;
  short: string;
  shortVi?: string;
  cover: string;
  note: string;
  noteVi?: string;
}

export const games: ShelfItem[] = [
  {
    title: 'Cyberpunk 2077',
    short: 'best visuals, favorite story',
    shortVi: 'đồ họa đỉnh nhất, cốt truyện mê',
    cover: '/assets/shelf/games/cyberpunk-2077.jpg',
    note: "best visuals i've seen with ray tracing, path tracing, neon hdr and contrast, insane world building and easily my favorite story",
    noteVi: 'game đẹp nhất từng chơi với ray tracing, path tracing, hdr neon tương phản gắt, xây dựng thế giới quá đỉnh và cốt truyện số 1',
  },
  {
    title: 'Control: Resonant',
    short: 'surreal dark world',
    shortVi: 'thế giới kỳ bí siêu thực',
    cover: '/assets/shelf/games/control-resonant.jpg',
    note: 'really creative and unique surreal world, great character models, dark and mysterious in a way that pulls you in, solid story too',
    noteVi: 'tạo hình nhân vật đẹp, thế giới tưởng tượng sáng tạo độc đáo, u tối kỳ bí cuốn hút, cốt truyện rất chắc tay',
  },
  {
    title: 'Alan Wake 2',
    short: 'crazy visuals & story',
    shortVi: 'hình ảnh với cốt truyện đỉnh',
    cover: '/assets/shelf/games/alan-wake-2.jpg',
    note: "crazy good visuals and a story that's just as good",
    noteVi: 'hình ảnh quá đẹp và cốt truyện cũng tuyệt vời không kém',
  },
  {
    title: 'Valorant',
    short: 'diamond 3, climbing ascendant',
    shortVi: 'diamond 3, đang leo ascendant',
    cover: '/assets/shelf/games/valorant.jpg',
    note: 'just a fun tactical fps with abilities, peaked diamond 3 and still climbing for ascendant',
    noteVi: 'đơn giản là bắn fps kết hợp skill vui, peak rank diamond 3 vẫn đang leo ascendant',
  },
  {
    title: 'Phantom Blade Zero',
    short: 'smooth combos & bosses',
    shortVi: 'combo mượt, boss đã tay',
    cover: '/assets/shelf/games/phantom-blade-zero.jpg',
    note: 'clean skills, good story, super smooth combos and great optimization, deep weapon gear system and really fun diverse bosses',
    noteVi: 'chiêu thức đẹp, cốt truyện hay, combo cực mượt tối ưu tốt, hệ thống vũ khí có chiều sâu và boss đa dạng ấn tượng',
  },
  {
    title: 'Elden Ring',
    short: 'first soulslike, got wrecked',
    shortVi: 'game soulslike đầu tiên, ăn hành ngập',
    cover: '/assets/shelf/games/elden-ring.jpg',
    note: 'super immersive dark fantasy, mysterious world with layered lore and great bosses, my first soulslike so i got wrecked a lot',
    noteVi: 'dark fantasy cuốn hút cực kỳ, thế giới bí ẩn lore nhiều tầng lớp với boss thú vị, game soulslike đầu tiên nên ăn hành suốt',
  },
  {
    title: 'Clair Obscur: Expedition 33',
    short: 'turn-based with parry',
    shortVi: 'đánh theo lượt kèm parry',
    cover: '/assets/shelf/games/expedition-33.jpg',
    note: 'amazing story and art style, turn-based combat that never feels boring thanks to the parry system',
    noteVi: 'cốt truyện với art style quá ấn tượng, lối đánh theo lượt nhưng không hề chán nhờ cơ chế parry',
  },
  {
    title: 'Resident Evil Requiem',
    short: 'longtime series fan',
    shortVi: 'fan lâu năm của dòng này',
    cover: '/assets/shelf/games/resident-evil-requiem.jpg',
    note: "insane graphics and i've been a fan of the series for a long time",
    noteVi: 'đồ họa quá đẹp và mình cũng là fan lâu năm của dòng game này',
  },
];

export function getLocalizedGames(lang: Lang): ShelfItem[] {
  return games.map((game) => ({
    ...game,
    short: lang === 'vi' && game.shortVi ? game.shortVi : game.short,
    note: lang === 'vi' && game.noteVi ? game.noteVi : game.note,
  }));
}

export const movies: ShelfItem[] = [];
