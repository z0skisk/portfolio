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
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image viewer');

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

  const backdrop = document.createElement('div');
  backdrop.className = 'lightbox__backdrop';
  lightbox.appendChild(backdrop);

  let counterEl: HTMLDivElement | null = null;
  if (hasMultipleImages) {
    counterEl = document.createElement('div');
    counterEl.className = 'lightbox__counter';
    counterEl.textContent = formatCounter(currentIndex);
    lightbox.appendChild(counterEl);
  }

  const content = document.createElement('div');
  content.className = 'lightbox__content';

  const viewport = document.createElement('div');
  viewport.className = 'lightbox__viewport';

  const imgEl = document.createElement('img');
  imgEl.className = 'lightbox__image';
  imgEl.src = images[currentIndex];
  imgEl.alt = formatAlt(currentIndex);
  viewport.appendChild(imgEl);
  content.appendChild(viewport);

  const bottomBar = document.createElement('div');
  bottomBar.className = 'lightbox__bottom-bar';

  if (hasMultipleImages) {
    const scrollHint = document.createElement('span');
    scrollHint.className = 'lightbox__hint lightbox__hint--scroll';
    scrollHint.textContent = 'scroll to next';

    const swipeHint = document.createElement('span');
    swipeHint.className = 'lightbox__hint lightbox__hint--swipe';
    swipeHint.textContent = 'swipe left or right';

    bottomBar.append(scrollHint, swipeHint);
  }

  const pill = document.createElement('div');
  pill.className = 'lightbox__bottom-bar__pill';

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'lightbox__back btn btn--ghost btn--sm';
  backBtn.setAttribute('aria-label', 'Back');
  backBtn.textContent = 'back';

  pill.appendChild(backBtn);
  bottomBar.appendChild(pill);
  content.appendChild(bottomBar);
  lightbox.appendChild(content);

  const syncViewportMode = (): void => {
    if (!imgEl.naturalWidth || !imgEl.naturalHeight) return;
    const isTall = imgEl.naturalHeight > imgEl.naturalWidth * 1.25;
    viewport.classList.toggle('lightbox__viewport--scroll', isTall);
    if (isTall) viewport.scrollTop = 0;
  };

  const updateImage = (): void => {
    imgEl.src = images[currentIndex];
    imgEl.alt = formatAlt(currentIndex);
    if (imgEl.complete && imgEl.naturalWidth > 0) syncViewportMode();
    if (counterEl) {
      counterEl.textContent = formatCounter(currentIndex);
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

  document.body.style.overflow = 'hidden';
  document.body.appendChild(lightbox);

  imgEl.addEventListener('load', syncViewportMode);
  if (imgEl.complete && imgEl.naturalWidth > 0) syncViewportMode();

  cleanupFunctions.push(
    attachModalNavigation({
      wheelTarget: lightbox,
      swipeTarget: lightbox,
      enableNavigation: hasMultipleImages,
      onPrev: showPrev,
      onNext: showNext,
      onClose: close,
      canWheelScroll: (e) => {
        if (!viewport.classList.contains('lightbox__viewport--scroll')) return false;
        if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return false;
        if (viewport.scrollHeight <= viewport.clientHeight + 2) return false;
        if (e.deltaY > 0) return viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 2;
        if (e.deltaY < 0) return viewport.scrollTop > 2;
        return false;
      },
      allowVerticalArrows: () => !viewport.classList.contains('lightbox__viewport--scroll'),
    })
  );

  backdrop.addEventListener('click', close);
  content.addEventListener('click', (e) => {
    if (e.target === content || e.target === viewport) close();
  });
  backBtn.addEventListener('click', close);
}

/**
 * Initializes lightbox for all images in a container
 */
export function initLightboxForImages(container: HTMLElement | Document = document): void {
  const validImgs = Array.from(container.querySelectorAll<HTMLImageElement>('.blog-post__content img')).filter(
    (img) => Boolean(img.getAttribute('src'))
  );
  if (!validImgs.length) return;

  const sources = validImgs.map((img) => img.getAttribute('src')!);
  const captions = validImgs.map((img) => img.getAttribute('alt') || '');

  validImgs.forEach((img, index) => {
    if (img.dataset.lightboxInit) return;
    img.dataset.lightboxInit = 'true';

    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      createLightbox(sources, index, captions);
    });
  });
}
