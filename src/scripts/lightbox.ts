/**
 * Lightbox Module
 * Shared lightbox functionality for viewing images
 */

import { createSwipeHandler } from './utils/swipe';

/**
 * Creates and manages a lightbox for viewing images
 */
export function createLightbox(images: string[], initialIndex: number = 0, captions?: string[]): void {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  
  let currentIndex = initialIndex;
  const hasMultipleImages = images.length > 1;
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
    lightbox.remove();
  };
  
  // Build lightbox HTML
  lightbox.innerHTML = `
    <div class="lightbox__backdrop"></div>
    ${hasMultipleImages ? `
      <button class="lightbox__nav lightbox__nav--prev" aria-label="Previous image">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <button class="lightbox__nav lightbox__nav--next" aria-label="Next image">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
      <div class="lightbox__counter">${formatCounter(currentIndex)}</div>
    ` : ''}
    <div class="lightbox__content">
      <div class="lightbox__viewport">
        <img src="${images[currentIndex]}" class="lightbox__image" alt="${formatAlt(currentIndex)}">
      </div>
      <div class="lightbox__bottom-bar">
        <div class="lightbox__bottom-bar__pill">
          <button class="lightbox__back btn btn--ghost btn--sm" aria-label="Back">back</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(lightbox);

  const initialImg = lightbox.querySelector('.lightbox__image') as HTMLImageElement | null;
  if (initialImg) {
    initialImg.addEventListener('load', syncViewportMode);
    if (initialImg.complete && initialImg.naturalWidth > 0) syncViewportMode();
  }
  
  // Setup navigation for multiple images
  if (hasMultipleImages) {
    const prevBtn = lightbox.querySelector('.lightbox__nav--prev');
    const nextBtn = lightbox.querySelector('.lightbox__nav--next');
    
    prevBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      showPrev();
    });
    
    nextBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      showNext();
    });
    
    // Keyboard navigation
    const handleKeydown = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
        // Remove focus from any focused element
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
        // Remove focus from any focused element
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      }
    };
    document.addEventListener('keydown', handleKeydown);
    cleanupFunctions.push(() => document.removeEventListener('keydown', handleKeydown));
    
    // Swipe support
    const swipeHandler = createSwipeHandler(showNext, showPrev);
    lightbox.addEventListener('touchstart', swipeHandler.handleTouchStart as EventListener, { passive: true });
    lightbox.addEventListener('touchend', swipeHandler.handleTouchEnd as EventListener, { passive: true });
  }
  
  // Close handlers
  const backdrop = lightbox.querySelector('.lightbox__backdrop');
  const backBtn = lightbox.querySelector('.lightbox__back');
  
  backdrop?.addEventListener('click', close);
  backBtn?.addEventListener('click', close);
  
  // Escape key handler
  const handleEscape = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      close();
    }
  };
  document.addEventListener('keydown', handleEscape);
  cleanupFunctions.push(() => document.removeEventListener('keydown', handleEscape));
}

/**
 * Initializes lightbox for all images in a container
 */
export function initLightboxForImages(container: HTMLElement | Document = document): void {
  const images = container.querySelectorAll<HTMLImageElement>('.blog-post__content img');
  
  images.forEach(img => {
    // Skip if already initialized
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

