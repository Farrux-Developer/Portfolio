import { flushSync } from 'react-dom';
import { canAnimateViews } from '@/lib/page-transition';

/*
 * The state lives outside React, because changing the language replaces the whole
 * document, and the drawing should survive that.
 */
let on = false;
const listeners = new Set<() => void>();

export const isXrayOn = () => on;

export function subscribeToXray(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Turns the page into its own drawing, or back. A line sweeps across and changes it. */
export function toggleXray(): void {
  const { dataset } = document.documentElement;
  const change = () => {
    on = !on;
    markDocument();
    flushSync(() => listeners.forEach((listener) => listener()));
  };

  if (!canAnimateViews()) {
    change();
    return;
  }

  dataset.sweeping = '';
  const transition = document.startViewTransition(change);
  /* A page change in the middle of it ends the sweep early, which is fine. */
  transition.ready.catch(() => {});
  transition.finished.finally(() => delete dataset.sweeping);
}

/** xray.css draws everything below html[data-xray]. */
export function markDocument() {
  document.documentElement.toggleAttribute('data-xray', on);
}

const KEY_SETTING = 'xray-key';

/** Speech input can press single keys by accident, so visitors can turn this one off. */
export function isXrayKeyOn(): boolean {
  try {
    return localStorage.getItem(KEY_SETTING) !== 'off';
  } catch {
    return true;
  }
}

export function setXrayKey(enabled: boolean) {
  try {
    if (enabled) localStorage.removeItem(KEY_SETTING);
    else localStorage.setItem(KEY_SETTING, 'off');
  } catch {
    /* Without storage the key simply stays on. */
  }
}
