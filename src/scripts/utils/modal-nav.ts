import { createSwipeHandler } from './swipe';

export interface ModalNavOptions {
  wheelTarget: HTMLElement;
  swipeTarget?: HTMLElement;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  isActive?: () => boolean;
  enableNavigation?: boolean;
  wheelCooldownMs?: number;
  canWheelScroll?: (e: WheelEvent) => boolean;
  allowVerticalArrows?: () => boolean;
}

export function attachModalNavigation(opts: ModalNavOptions): () => void {
  const {
    wheelTarget,
    swipeTarget = wheelTarget,
    onPrev,
    onNext,
    onClose,
    isActive = () => true,
    enableNavigation = true,
    wheelCooldownMs = 260,
    canWheelScroll,
    allowVerticalArrows = () => true,
  } = opts;

  let wheelLockUntil = 0;

  const handleWheel = (e: WheelEvent): void => {
    if (!isActive() || !enableNavigation || e.ctrlKey) return;
    if (canWheelScroll?.(e)) return;

    e.preventDefault();
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 10) return;

    const now = Date.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + wheelCooldownMs;

    if (delta > 0) onNext();
    else onPrev();
  };

  const swipe = createSwipeHandler(
    () => {
      if (isActive() && enableNavigation) onNext();
    },
    () => {
      if (isActive() && enableNavigation) onPrev();
    }
  );

  const handleKeydown = (e: KeyboardEvent): void => {
    if (!isActive()) return;

    if (e.key === 'Escape') {
      onClose();
      return;
    }

    if (!enableNavigation) return;

    const verticalOk = allowVerticalArrows();
    if (e.key === 'ArrowLeft' || (verticalOk && e.key === 'ArrowUp')) {
      e.preventDefault();
      onPrev();
    } else if (e.key === 'ArrowRight' || (verticalOk && e.key === 'ArrowDown')) {
      e.preventDefault();
      onNext();
    }
  };

  wheelTarget.addEventListener('wheel', handleWheel, { passive: false });
  swipeTarget.addEventListener('touchstart', swipe.handleTouchStart as EventListener, { passive: true });
  swipeTarget.addEventListener('touchend', swipe.handleTouchEnd as EventListener, { passive: true });
  document.addEventListener('keydown', handleKeydown);

  return () => {
    wheelTarget.removeEventListener('wheel', handleWheel);
    swipeTarget.removeEventListener('touchstart', swipe.handleTouchStart as EventListener);
    swipeTarget.removeEventListener('touchend', swipe.handleTouchEnd as EventListener);
    document.removeEventListener('keydown', handleKeydown);
  };
}
