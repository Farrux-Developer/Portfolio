'use client';

import { useEffect, useLayoutEffect } from 'react';
import dynamic from 'next/dynamic';
import { useXray } from '@/components/xray/use-xray';
import { isXrayKeyOn, isXrayOn, markDocument, toggleXray } from '@/lib/xray';

/* Few visitors need it on their first page, so it loads when it is first used. */
const XrayOverlay = dynamic(
  () => import('@/components/xray/xray-overlay').then((module) => module.XrayOverlay),
  { ssr: false }
);

const TEXT_FIELDS =
  'input:not([type="radio"], [type="checkbox"], [type="range"]), textarea, select, [contenteditable]';

/** Listens for the X key and shows the measuring tools while the page is a drawing. */
export function XrayMode() {
  const on = useXray();

  useLayoutEffect(markDocument, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest(TEXT_FIELDS)) return;
      if (document.querySelector('[role="dialog"]')) return;

      /* The code finds the key on a Russian keyboard too, where it types "ч". */
      const isX = event.key.toLowerCase() === 'x' || event.code === 'KeyX';
      const leaves = event.key === 'Escape' && isXrayOn();
      if (leaves || (isX && isXrayKeyOn())) toggleXray();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="xray-line" />
      {on && <XrayOverlay />}
    </>
  );
}
