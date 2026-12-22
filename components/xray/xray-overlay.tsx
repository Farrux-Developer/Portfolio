'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { describeElement } from '@/lib/describe-element';
import { isXrayKeyOn, setXrayKey, toggleXray } from '@/lib/xray';

/** Height of the sticky header with some air. Labels stay below it. */
const HEADER = 72;

/** The tools of the X-ray view: a frame that measures what you point at, and a legend. */
export function XrayOverlay() {
  return (
    <div data-xray-tools>
      <Ruler />
      <Legend />
    </div>
  );
}

/** Follows the mouse, a finger or the keyboard focus, without rendering in React. */
function Ruler() {
  const frame = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let subject: Element | null = null;
    let mouse: { x: number; y: number } | null = null;
    let request = 0;

    const draw = () => {
      if (!frame.current || !label.current) return;
      const box = subject?.isConnected ? subject.getBoundingClientRect() : null;
      const visible = box && box.bottom > HEADER && box.top < window.innerHeight;
      frame.current.hidden = !visible;
      if (!subject || !visible) return;

      const { left, top, width, height } = box;
      frame.current.style.transform = `translate(${left}px, ${top}px)`;
      frame.current.style.width = `${width}px`;
      frame.current.style.height = `${height}px`;
      label.current.textContent = describeElement(subject);

      /* The label sits on top of the frame, but stays below the header and inside the window. */
      const shift = Math.min(0, window.innerWidth - left - label.current.offsetWidth - 8);
      const above = top - label.current.offsetHeight - 8;
      label.current.style.transform = `translate(${Math.max(shift, 8 - left)}px, ${Math.max(above, HEADER) - top}px)`;
    };
    const drawSoon = () => {
      window.cancelAnimationFrame(request);
      request = window.requestAnimationFrame(draw);
    };

    const measure = (target: EventTarget | null) => {
      if (!(target instanceof Element) || target.closest('[data-xray-tools]')) return;
      /* Words and icons are parts of something. Measure that. */
      subject = target.closest(':not(span, em, strong, time, kbd, svg, svg *, html, body)');
      drawSoon();
    };

    const onPointer = ({ target, pointerType, clientX: x, clientY: y }: PointerEvent) => {
      mouse = pointerType === 'mouse' ? { x, y } : null;
      measure(target);
    };
    const onFocus = ({ target }: FocusEvent) => {
      mouse = null;
      measure(target);
    };
    /* The mouse rests while the page moves under it. */
    const onScroll = () => {
      if (mouse) measure(document.elementFromPoint(mouse.x, mouse.y));
      drawSoon();
    };

    const controller = new AbortController();
    const { signal } = controller;
    document.addEventListener('pointermove', onPointer, { passive: true, signal });
    document.addEventListener('pointerdown', onPointer, { passive: true, signal });
    document.addEventListener('focusin', onFocus, { signal });
    window.addEventListener('scroll', onScroll, { passive: true, signal });
    window.addEventListener('resize', drawSoon, { signal });
    return () => {
      controller.abort();
      window.cancelAnimationFrame(request);
    };
  }, []);

  return (
    <div ref={frame} hidden aria-hidden="true" className="xray-ruler">
      <p ref={label} />
    </div>
  );
}

function Legend() {
  const t = useTranslations('xray');
  const [keyOn, setKeyOn] = useState(isXrayKeyOn);

  return (
    <div className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-xl items-center gap-x-4 rounded-2xl border border-line-strong bg-paper py-2.5 pr-2.5 pl-5 text-sm text-ink sm:bottom-6">
      <p role="status" className="min-w-0 flex-1">
        <span className="block font-semibold">{t('title')}</span>
        <span className="block text-soft">{t('hint')}</span>
      </p>
      <button
        type="button"
        aria-pressed={keyOn}
        onClick={() => {
          setXrayKey(!keyOn);
          setKeyOn(!keyOn);
        }}
        className="hidden min-h-11 rounded-xl px-3 whitespace-nowrap hover:underline hover-device:block"
      >
        {t(keyOn ? 'keyOn' : 'keyOff')}
      </button>
      <button
        type="button"
        onClick={toggleXray}
        aria-label={t('close')}
        title={t('close')}
        className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
