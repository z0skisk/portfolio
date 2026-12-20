export function initDossierDeck(): void {
  const dossierDeck = document.getElementById('dossier-deck');
  if (!dossierDeck) return;

  const files = Array.from(dossierDeck.querySelectorAll<HTMLElement>('.dossier-file'));
  const tabs = files.map((f) => f.querySelector<HTMLButtonElement>('.dossier-file__tab'));

  const selectFile = (idx: number, focusTab = false) => {
    files.forEach((file, i) => {
      const active = i === idx;
      file.classList.toggle('is-active', active);
      tabs[i]?.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
    if (focusTab) tabs[idx]?.focus();
  };

  files.forEach((file, i) => {
    const tab = tabs[i];
    const body = file.querySelector<HTMLElement>('.dossier-file__body');

    tab?.addEventListener('click', () => selectFile(i));
    tab?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        selectFile((i + 1) % files.length, true);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectFile((i - 1 + files.length) % files.length, true);
      }
    });

    body?.addEventListener('click', (e) => {
      if (file.classList.contains('is-active')) return;
      if ((e.target as HTMLElement).closest('a')) return;
      selectFile(i);
    });
  });
}
