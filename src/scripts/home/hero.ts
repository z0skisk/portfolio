export function initHomeHero(): void {
  // Typewriter for hero title (looping)
  const heroTitle = document.getElementById('hero-title') as HTMLElement | null;
  if (heroTitle) {
    const prefix = heroTitle.dataset.prefix || "Hi there,\nI'm ";
    let names = ['Khoa.', 'zoskisk.', 'ZSK.'];
    if (heroTitle.dataset.names) {
      try {
        const parsed = JSON.parse(heroTitle.dataset.names);
        if (Array.isArray(parsed) && parsed.length > 0) names = parsed;
      } catch {}
    }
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
  const endText = document.getElementById('end-text');
  const FULL_TEXT = endText?.dataset.fullText || "endl... that's all for now.";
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
}
