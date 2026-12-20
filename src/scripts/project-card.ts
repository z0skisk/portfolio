/**
 * Project Card Interactions
 * - Versioned mini-masonry image gallery switcher
 * - Opens full version image set in scrollable lightbox
 */

import { createLightbox } from './lightbox';

interface GalleryVersion {
  label: string;
  images: string[];
  captions?: string[];
}

const MAX_PREVIEW_TILES = 4;

function initGallery(gallery: HTMLElement): void {
  const versionsData = gallery.getAttribute('data-versions');
  if (!versionsData) return;

  const versions: GalleryVersion[] = JSON.parse(versionsData);
  if (!versions.length) return;

  const title = gallery.getAttribute('data-title') || 'Project';
  const grid = gallery.querySelector('.project-gallery__grid') as HTMLElement | null;
  const versionBtns = Array.from(gallery.querySelectorAll<HTMLButtonElement>('.project-gallery__version-btn'));

  if (!grid) return;

  let versionIndex = 0;

  const renderGrid = (idx: number): void => {
    const version = versions[idx];
    if (!version || !version.images.length) return;

    const preview = version.images.slice(0, MAX_PREVIEW_TILES);
    const extraCount = Math.max(0, version.images.length - MAX_PREVIEW_TILES);

    grid.setAttribute('data-count', String(preview.length));
    grid.innerHTML = '';

    preview.forEach((src, ti) => {
      const caption = version.captions?.[ti];
      const label = caption
        ? `${title} (${version.label}) ${caption}`
        : `${title} (${version.label}) screenshot ${ti + 1}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'project-gallery__tile';
      if (preview.length === 3 && ti === 0) btn.classList.add('project-gallery__tile--wide');
      btn.dataset.imageIndex = String(ti);
      btn.setAttribute('aria-label', `Open ${label}`);

      const img = document.createElement('img');
      img.src = src;
      img.alt = label;
      img.className = 'project-gallery__thumb';
      img.loading = 'lazy';
      btn.appendChild(img);

      if (caption) {
        const cap = document.createElement('span');
        cap.className = 'project-gallery__caption';
        cap.textContent = caption;
        btn.appendChild(cap);
      }

      if (ti === MAX_PREVIEW_TILES - 1 && extraCount > 0) {
        const badge = document.createElement('span');
        badge.className = 'project-gallery__more';
        badge.textContent = `+${extraCount}`;
        btn.appendChild(badge);
      }

      grid.appendChild(btn);
    });
  };

  grid.addEventListener('click', (e) => {
    const tile = (e.target as HTMLElement).closest('.project-gallery__tile') as HTMLElement | null;
    if (!tile) return;
    const imageIndex = Number(tile.dataset.imageIndex) || 0;
    const version = versions[versionIndex];
    const images = version?.images ?? [];
    if (images.length) createLightbox(images, imageIndex, version?.captions);
  });

  versionBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextIdx = Number(btn.dataset.versionIndex);
      if (Number.isNaN(nextIdx) || nextIdx === versionIndex || !versions[nextIdx]) return;
      versionIndex = nextIdx;
      versionBtns.forEach((b, i) => {
        const active = i === versionIndex;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderGrid(versionIndex);
    });
  });
}

/**
 * Initializes all project card galleries
 */
export function initProjectCards(): void {
  document.querySelectorAll('.project-card__gallery').forEach(gallery => {
    initGallery(gallery as HTMLElement);
  });
}
