'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';

const LazyCommandPalette = dynamic(
  () =>
    import('@/components/command-palette').then((mod) => ({
      default: mod.CommandPalette,
    })),
  { ssr: false }
);

const LazyToaster = dynamic(
  () => import('sonner').then((mod) => ({ default: mod.Toaster })),
  { ssr: false }
);

export function CommandPaletteLauncher() {
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [toasterReady, setToasterReady] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMounted(true);
        setOpen((prev) => !prev);
      }
    };
    const onCustomOpen = () => {
      setMounted(true);
      setOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('farrux-open-command', onCustomOpen);

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId = 0;
    let timeoutId = 0;
    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(() => setToasterReady(true), {
        timeout: 1500,
      });
    } else {
      timeoutId = window.setTimeout(() => setToasterReady(true), 400);
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('farrux-open-command', onCustomOpen);
      if (idleId && typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      {mounted && <LazyCommandPalette open={open} onOpenChange={setOpen} />}
      {toasterReady && <LazyToaster position="bottom-right" richColors />}
    </>
  );
}
