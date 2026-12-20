export const SWIPE_THRESHOLD = 40;

export function createSwipeHandler(
  onSwipeLeft: () => void,
  onSwipeRight: () => void
): { handleTouchStart: (e: TouchEvent) => void; handleTouchEnd: (e: TouchEvent) => void } {
  let touchStartX = 0;
  let touchStartY = 0;

  return {
    handleTouchStart: (e: TouchEvent) => {
      const t = e.touches[0] ?? e.changedTouches[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    },
    handleTouchEnd: (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        dx < 0 ? onSwipeLeft() : onSwipeRight();
      }
    },
  };
}
