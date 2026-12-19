export interface ShelfItem {
  title: string;
  short: string;
  cover: string;
  note: string;
}

export const games: ShelfItem[] = [
  {
    title: 'Cyberpunk 2077',
    short: 'best visuals, favorite story',
    cover: '/assets/shelf/games/cyberpunk-2077.jpg',
    note: "best visuals i've seen with ray tracing, path tracing, neon hdr and contrast, insane world building and easily my favorite story",
  },
  {
    title: 'Control: Resonant',
    short: 'surreal dark world',
    cover: '/assets/shelf/games/control-resonant.jpg',
    note: 'really creative and unique surreal world, great character models, dark and mysterious in a way that pulls you in, solid story too',
  },
  {
    title: 'Alan Wake 2',
    short: 'crazy visuals & story',
    cover: '/assets/shelf/games/alan-wake-2.jpg',
    note: "crazy good visuals and a story that's just as good",
  },
  {
    title: 'Valorant',
    short: 'diamond 3, climbing ascendant',
    cover: '/assets/shelf/games/valorant.jpg',
    note: 'just a fun tactical fps with abilities, peaked diamond 3 and still climbing for ascendant',
  },
  {
    title: 'Phantom Blade Zero',
    short: 'smooth combos & bosses',
    cover: '/assets/shelf/games/phantom-blade-zero.jpg',
    note: 'clean skills, good story, super smooth combos and great optimization, deep weapon gear system and really fun diverse bosses',
  },
  {
    title: 'Elden Ring',
    short: 'first soulslike, got wrecked',
    cover: '/assets/shelf/games/elden-ring.jpg',
    note: 'super immersive dark fantasy, mysterious world with layered lore and great bosses, my first soulslike so i got wrecked a lot',
  },
  {
    title: 'Clair Obscur: Expedition 33',
    short: 'turn-based with parry',
    cover: '/assets/shelf/games/expedition-33.jpg',
    note: 'amazing story and art style, turn-based combat that never feels boring thanks to the parry system',
  },
  {
    title: 'Resident Evil Requiem',
    short: 'longtime series fan',
    cover: '/assets/shelf/games/resident-evil-requiem.jpg',
    note: "insane graphics and i've been a fan of the series for a long time",
  },
];

export const movies: ShelfItem[] = [];
