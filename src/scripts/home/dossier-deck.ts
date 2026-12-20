export function initDossierDeck(): void {
  const aboutSection = document.getElementById('about');
  if (!aboutSection) return;

  const files = Array.from(aboutSection.querySelectorAll<HTMLElement>('.dossier-file'));
  if (!files.length) return;
  const tabs = files.map((f) => f.querySelector<HTMLButtonElement>('.dossier-file__tab'));

  let activeIdx = files.findIndex((f) => f.classList.contains('is-active'));

  const setActive = (nextIdx: number, focusTab = false) => {
    activeIdx = nextIdx;
    files.forEach((file, i) => {
      const active = i === activeIdx;
      file.classList.toggle('is-active', active);
      tabs[i]?.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
    if (focusTab && activeIdx >= 0) tabs[activeIdx]?.focus();
  };

  files.forEach((file, i) => {
    const tab = tabs[i];
    const body = file.querySelector<HTMLElement>('.dossier-file__body');

    tab?.addEventListener('click', () => {
      setActive(activeIdx === i ? -1 : i);
    });
    tab?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        setActive((i + 1) % files.length, true);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setActive((i - 1 + files.length) % files.length, true);
      }
    });

    body?.addEventListener('click', (e) => {
      if (file.classList.contains('is-active')) return;
      if ((e.target as HTMLElement).closest('a')) return;
      setActive(i);
    });
  });
}
