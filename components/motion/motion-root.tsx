'use client';

import { useLayoutEffect } from 'react';

declare global {
  interface Window {
    motionFailsafe?: number;
  }
}

/**
 * Runs before the first paint. Hidden starting states only apply once this has
 * switched motion on, and if the JavaScript that reveals the content does not
 * arrive within four seconds, everything shows anyway.
 */
const HEAD_SCRIPT = `if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.dataset.motion = 'on';
  window.motionFailsafe = setTimeout(function () {
    document.documentElement.dataset.motion = 'off';
  }, 4000);
}`;

export function MotionScript() {
  return <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />;
}

/** One observer for every data-reveal on the site. */
export function MotionRoot() {
  useLayoutEffect(() => {
    window.clearTimeout(window.motionFailsafe);
    const { dataset } = document.documentElement;
    /* Changing the language replaces <html>, and with it what the script had set. */
    if (!dataset.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dataset.motion = 'on';
    }
    return watchReveals();
  }, []);

  return null;
}

function watchReveals() {
  const waiting = '[data-reveal]:not([data-shown])';

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        if (target.dataset.reveal === 'lines') numberLines(target);
        target.dataset.shown = '';
        observer.unobserve(target);
      }
    },
    /* Whatever has been scrolled past counts as seen, however fast the jump was. */
    { rootMargin: '100000px 0px -80px' }
  );
  const observeWithin = (root: ParentNode) =>
    root.querySelectorAll(waiting).forEach((element) => observer.observe(element));

  /* Pages and form steps arrive later, so watch for new elements too. */
  const additions = new MutationObserver((records) => {
    for (const node of records.flatMap((record) => [...record.addedNodes])) {
      if (!(node instanceof Element)) continue;
      if (node.matches(waiting)) observer.observe(node);
      observeWithin(node);
    }
  });

  observeWithin(document);
  additions.observe(document.body, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    additions.disconnect();
  };
}

/** Tells each word which line it ended up on. Serif words sit slightly higher on the same line. */
function numberLines(heading: HTMLElement) {
  const words = [...heading.querySelectorAll<HTMLElement>('.word')];
  let line = -1;
  let lineTop = -Infinity;
  const lines = words.map((word) => {
    if (word.offsetTop - lineTop > word.offsetHeight / 2) {
      line += 1;
      lineTop = word.offsetTop;
    }
    return line;
  });
  words.forEach((word, index) => word.style.setProperty('--line', String(lines[index])));
}
