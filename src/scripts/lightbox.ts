/**
 * Lightbox Module
 * Shared lightbox functionality for viewing images
 */

import { attachModalNavigation } from './utils/modal-nav';

/**
 * Creates and manages a lightbox for viewing images
 */
export function createLightbox(images: string[], initialIndex: number = 0, captions?: string[]): void {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';

  let currentIndex = initialIndex;
  const hasMultipleImages = images.length > 1;
  const prevBodyOverflow = document.body.style.overflow;
  const cleanupFunctions: (() => void)[] = [];

  const formatCounter = (idx: number): string => {
    const cap = captions?.[idx];
    return cap ? `${cap}  ${idx + 1} / ${images.length}` : `${idx + 1} / ${images.length}`;
  };

  const formatAlt = (idx: number): string => {
    const cap = captions?.[idx];
    return cap ? `${cap} (${idx + 1} of ${images.length})` : `Image ${idx + 1} of ${images.length}`;
  };

  const syncViewportMode = (): void => {
    const viewport = lightbox.querySelector('.lightbox__viewport') as HTMLElement | null;
    const img = lightbox.querySelector('.lightbox__image') as HTMLImageElement | null;
    if (!viewport || !img || !img.naturalWidth || !img.naturalHeight) return;
    const isTall = img.naturalHeight > img.naturalWidth * 1.25;
    viewport.classList.toggle('lightbox__viewport--scroll', isTall);
    if (isTall) viewport.scrollTop = 0;
  };

  const updateImage = (): void => {
    const img = lightbox.querySelector('.lightbox__image') as HTMLImageElement | null;
    const counter = lightbox.querySelector('.lightbox__counter');

    if (img) {
      img.src = images[currentIndex];
      img.alt = formatAlt(currentIndex);
      if (img.complete && img.naturalWidth > 0) syncViewportMode();
    }
    if (counter) {
      counter.textContent = formatCounter(currentIndex);
    }
  };

  const showPrev = (): void => {
    if (images.length <= 1) return;
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
  };

  const showNext = (): void => {
    if (images.length <= 1) return;
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
  };

  const close = (): void => {
    cleanupFunctions.forEach(cleanup => cleanup());
    document.body.style.overflow = prevBodyOverflow;
    lightbox.remove();
  };

  // Build lightbox HTML
  lightbox.innerHTML = `
    <div class="lightbox__backdrop"></div>
    ${hasMultipleImages ? `
      <div class="lightbox__counter">${formatCounter(currentIndex)}</div>
    ` : ''}
    <div class="lightbox__content">
      <div class="lightbox__viewport">
        <img src="${images[currentIndex]}" class="lightbox__image" alt="${formatAlt(currentIndex)}">
      </div>
      <div class="lightbox__bottom-bar">
        ${hasMultipleImages ? `
          <span class="lightbox__hint lightbox__hint--scroll">scroll to next</span>
          <span class="lightbox__hint lightbox__hint--swipe">swipe left or right</span>
        ` : ''}
        <div class="lightbox__bottom-bar__pill">
          <button class="lightbox__back btn btn--ghost btn--sm" aria-label="Back">back</button>
        </div>
      </div>
    </div>
  `;

  document.body.style.overflow = 'hidden';
  document.body.appendChild(lightbox);

  const viewport = lightbox.querySelector('.lightbox__viewport') as HTMLElement | null;
  const initialImg = lightbox.querySelector('.lightbox__image') as HTMLImageElement | null;
  if (initialImg) {
    initialImg.addEventListener('load', syncViewportMode);
    if (initialImg.complete && initialImg.naturalWidth > 0) syncViewportMode();
  }

  cleanupFunctions.push(
    attachModalNavigation({
      wheelTarget: lightbox,
      swipeTarget: lightbox,
      enableNavigation: hasMultipleImages,
      onPrev: showPrev,
      onNext: showNext,
      onClose: close,
      canWheelScroll: (e) => {
        if (!viewport || !viewport.classList.contains('lightbox__viewport--scroll')) return false;
        if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return false;
        if (viewport.scrollHeight <= viewport.clientHeight + 2) return false;
        if (e.deltaY > 0) return viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 2;
        if (e.deltaY < 0) return viewport.scrollTop > 2;
        return false;
      },
      allowVerticalArrows: () => !viewport?.classList.contains('lightbox__viewport--scroll'),
    })
  );

  // Close handlers
  const backdrop = lightbox.querySelector('.lightbox__backdrop');
  const backBtn = lightbox.querySelector('.lightbox__back');

  backdrop?.addEventListener('click', close);
  backBtn?.addEventListener('click', close);
}

/**
 * Initializes lightbox for all images in a container
 */
export function initLightboxForImages(container: HTMLElement | Document = document): void {
  const images = container.querySelectorAll<HTMLImageElement>('.blog-post__content img');

  images.forEach(img => {
    if (img.dataset.lightboxInit) return;
    img.dataset.lightboxInit = 'true';

    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      const src = img.getAttribute('src');
      if (src) {
        createLightbox([src], 0);
      }
    });
  });
}
