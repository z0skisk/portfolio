import { attachModalNavigation } from '../utils/modal-nav';

interface ShelfGame {
  title: string;
  short: string;
  cover: string;
  note: string;
}

export function initGamesModal(): void {
  const shelfDataEl = document.getElementById('shelf-data');
  const shelfModal = document.getElementById('shelf-modal') as HTMLElement | null;
  if (!shelfDataEl || !shelfModal) return;

  const items = JSON.parse(shelfDataEl.textContent || '[]') as ShelfGame[];
  const dialogEl = shelfModal.querySelector('.shelf-modal__dialog') as HTMLElement | null;
  const imgEl = document.getElementById('shelf-modal-img') as HTMLImageElement | null;
  const titleEl = document.getElementById('shelf-modal-title');
  const noteEl = document.getElementById('shelf-modal-note');
  const closeBtn = shelfModal.querySelector('.shelf-modal__close') as HTMLButtonElement | null;

  let currentIdx = 0;
  let lastTrigger: HTMLElement | null = null;

  const renderModal = (idx: number) => {
    if (!items.length) return;
    currentIdx = (idx + items.length) % items.length;
    const item = items[currentIdx];
    if (imgEl) {
      imgEl.src = item.cover;
      imgEl.alt = `${item.title} cover`;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (noteEl) noteEl.textContent = item.note;
  };

  const openModal = (idx: number, trigger: HTMLElement | null) => {
    lastTrigger = trigger;
    renderModal(idx);
    shelfModal.hidden = false;
    shelfModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (window.matchMedia('(max-width: 640px)').matches) {
      closeBtn?.focus();
    } else {
      dialogEl?.focus();
    }
  };

  const closeModal = () => {
    if (shelfModal.hidden) return;
    shelfModal.classList.remove('is-open');
    shelfModal.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.querySelectorAll<HTMLElement>('[data-shelf-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-shelf-index') ?? '0');
      openModal(idx, btn);
    });
  });

  shelfModal.querySelectorAll('[data-shelf-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  attachModalNavigation({
    wheelTarget: shelfModal,
    swipeTarget: dialogEl ?? shelfModal,
    isActive: () => !shelfModal.hidden,
    onPrev: () => renderModal(currentIdx - 1),
    onNext: () => renderModal(currentIdx + 1),
    onClose: closeModal,
  });
}
