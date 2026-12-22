'use client';

import { useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { hoursAhead } from '@/lib/time-difference';

const TIME_ZONE = 'Asia/Tashkent';
const MINUTE = 60_000;

/** Calls back whenever a new minute starts. */
function onNewMinute(callback: () => void) {
  let timer = 0;
  const wait = () => {
    timer = window.setTimeout(() => {
      callback();
      wait();
    }, MINUTE - (Date.now() % MINUTE));
  };
  wait();
  return () => window.clearTimeout(timer);
}

const currentMinute = () => Math.floor(Date.now() / MINUTE);

/** What time it is where I am, and how far that is from the visitor's own clock. */
export function LocalClock() {
  const t = useTranslations('clock');
  const locale = useLocale();
  /* Pages are built ahead of time, so until the browser takes over there is only the zone. */
  const minute = useSyncExternalStore(onNewMinute, currentMinute, () => null);

  const now = minute === null ? null : new Date(minute * MINUTE);
  const time = now?.toLocaleTimeString(locale === 'en' ? 'en-GB' : 'ru-RU', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex items-center gap-4">
      <ClockFace time={time} />
      <p>
        <span className="block text-sm text-soft">{t('label')}</span>
        {now && time ? (
          <span className="block font-semibold tabular-nums">
            <time>{time}</time>, {difference(hoursAhead(TIME_ZONE, now))}
          </span>
        ) : (
          <span className="block font-semibold">UTC+5</span>
        )}
      </p>
    </div>
  );

  function difference(hours: number) {
    if (hours === 0) return t('same');
    return t(hours > 0 ? 'ahead' : 'behind', { hours: Math.abs(hours) });
  }
}

/** A drawn clock. It has no hands until the time is known. */
function ClockFace({ time }: { time?: string }) {
  const [hours, minutes] = (time ?? '0:0').split(':').map(Number);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="size-12 shrink-0 fill-none stroke-accent stroke-[1.5] [stroke-linecap:round]"
    >
      <circle cx="24" cy="24" r="22" />
      <path d="M24 5v4M24 39v4M5 24h4M39 24h4" opacity="0.6" />
      {time && (
        <>
          <path d="M24 24V14" transform={`rotate(${hours * 30 + minutes / 2} 24 24)`} />
          <path d="M24 24V9.5" transform={`rotate(${minutes * 6} 24 24)`} />
        </>
      )}
    </svg>
  );
}
