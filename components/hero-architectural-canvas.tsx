'use client';

import * as React from 'react';

export function HeroArchitecturalCanvas() {
  const spotlightRef = React.useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    if (!finePointer || cores < 6) return;

    const enable = () => setEnhanced(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(enable, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(enable, 250);
    return () => window.clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (!enhanced) return;
    let raf = 0;
    let width = window.innerWidth || 1440;
    let height = window.innerHeight || 900;

    const onResize = () => {
      width = window.innerWidth || 1440;
      height = window.innerHeight || 900;
    };

    const onMove = (e: PointerEvent) => {
      if (raf) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const el = spotlightRef.current;
        if (!el) return;
        const x = Math.round((clientX / width) * 100);
        const y = Math.round((clientY / height) * 100);
        el.style.setProperty('--sx', `${x}%`);
        el.style.setProperty('--sy', `${y}%`);
      });
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [enhanced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle monochrome spotlight updated via CSS variables without React re-renders */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          ['--sx' as string]: '50%',
          ['--sy' as string]: '30%',
          opacity: enhanced ? 1 : 0.45,
          background: enhanced
            ? 'radial-gradient(640px circle at var(--sx) var(--sy), rgb(37 99 235 / 0.06), transparent 65%)'
            : 'radial-gradient(640px circle at 50% 30%, rgb(9 9 11 / 0.03), transparent 65%)',
        }}
      />

      {/* Precision architectural rings derived from CORE-CODE */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -right-24 -top-16 h-[420px] w-[420px] opacity-[0.14] dark:opacity-[0.18] sm:h-[520px] sm:w-[520px]"
      >
        <circle
          cx="300"
          cy="300"
          r="240"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="10 10"
        />
        <circle
          cx="300"
          cy="300"
          r="170"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="36 12"
        />
        <polygon
          points="300,145 434,377 166,377"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />
      </svg>
    </div>
  );
}
