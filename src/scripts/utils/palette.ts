export const BLOCK_COLORS = ['pink', 'amber', 'mint', 'lavender', 'coral', 'cream', 'clay', 'peach', 'lilac', 'slate'] as const;

export type BlockColor = (typeof BLOCK_COLORS)[number];

export function shuffleBlockColors(selector: string, palette: readonly string[] = BLOCK_COLORS): void {
  const items = document.querySelectorAll<HTMLElement>(selector);
  if (!items.length) return;

  let pool: string[] = [];
  let prev = '';

  items.forEach((el) => {
    if (!pool.length) {
      pool = palette.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      if (prev && pool[pool.length - 1] === prev && pool.length > 1) {
        const tmp = pool[0];
        pool[0] = pool[pool.length - 1];
        pool[pool.length - 1] = tmp;
      }
    }

    const color = pool.pop()!;
    prev = color;
    palette.forEach((c) => el.classList.remove(`block--${c}`));
    el.classList.add(`block--${color}`);
  });
}
