export function initHomeHero(): void {
  // Typewriter for hero title (looping)
  const heroTitle = document.getElementById('hero-title') as HTMLElement | null;
  if (heroTitle) {
    const prefix = "Hi there,\nI'm ";
    const names = ['Khoa.', 'zoskisk.', 'ZSK.'];
    let nameIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const typeLoop = () => {
      const name = names[nameIdx];
      if (!deleting) {
        charIdx++;
        heroTitle.textContent = prefix + name.slice(0, charIdx);
        if (charIdx === name.length) {
          deleting = true;
          setTimeout(typeLoop, 1800);
        } else {
          setTimeout(typeLoop, 110);
        }
      } else {
        charIdx--;
        heroTitle.textContent = prefix + name.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          nameIdx = (nameIdx + 1) % names.length;
          setTimeout(typeLoop, 400);
        } else {
          setTimeout(typeLoop, 60);
        }
      }
    };

    heroTitle.textContent = prefix;
    setTimeout(typeLoop, 600);
  }

  // End text typing
  const FULL_TEXT = "endl... that's all for now.";
  const endText = document.getElementById('end-text');
  let hasTyped = false;

  const typeEndText = () => {
    if (hasTyped || !endText) return;
    hasTyped = true;
    let index = 0;
    endText.textContent = '';
    endText.classList.add('typing');

    const type = () => {
      if (index < FULL_TEXT.length) {
        endText.textContent = FULL_TEXT.substring(0, index + 1);
        index++;
        setTimeout(type, 50);
      } else {
        endText.classList.remove('typing');
      }
    };
    type();
  };

  if (endText && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTyped) {
            typeEndText();
            observer.disconnect();
          }
        });
      },
      { rootMargin: '-100px 0px' }
    );
    observer.observe(endText);
  }

  // Draggable hero stickers
  let topZ = 5;
  document.querySelectorAll<HTMLElement>('[data-draggable]').forEach((el) => {
    let offsetX = 0;
    let offsetY = 0;
    let startX = 0;
    let startY = 0;
    let moved = false;
    let activePointer: number | null = null;

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      activePointer = e.pointerId;
      startX = e.clientX - offsetX;
      startY = e.clientY - offsetY;
      moved = false;
      el.style.zIndex = String(++topZ);
      el.classList.add('is-dragging');
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePointer) return;
      const nextX = e.clientX - startX;
      const nextY = e.clientY - startY;
      if (Math.hypot(nextX - offsetX, nextY - offsetY) > 5) moved = true;
      offsetX = nextX;
      offsetY = nextY;
      el.style.setProperty('--drag-x', `${offsetX}px`);
      el.style.setProperty('--drag-y', `${offsetY}px`);
    });

    const endDrag = (e: PointerEvent) => {
      if (e.pointerId !== activePointer) return;
      activePointer = null;
      el.classList.remove('is-dragging');
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        moved = false;
      }
    });
  });
}
