const timers = new WeakMap<HTMLElement, number>();
const originals = new WeakMap<HTMLElement, string>();

async function writeClipboard(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // fall through to textarea fallback
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export function initCopyButtons(): void {
  document.addEventListener('click', async (event) => {
    const target = event.target as Element | null;
    const btn = target?.closest('[data-copy]') as HTMLElement | null;
    if (!btn) return;

    const value = btn.getAttribute('data-copy');
    if (!value) return;

    const ok = await writeClipboard(value);
    if (!ok) return;

    const statusEl = btn.querySelector('.copy-status') as HTMLElement | null;
    const textTarget = statusEl ?? btn;

    if (!originals.has(textTarget)) {
      originals.set(textTarget, textTarget.textContent ?? '');
    }

    const prevTimer = timers.get(btn);
    if (prevTimer) window.clearTimeout(prevTimer);

    btn.classList.add('is-copied');
    textTarget.textContent = '✓ copied';

    const timer = window.setTimeout(() => {
      btn.classList.remove('is-copied');
      textTarget.textContent = originals.get(textTarget) ?? '';
      timers.delete(btn);
    }, 1800);
    timers.set(btn, timer);
  });
}
