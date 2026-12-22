'use client';

import { useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { canAnimateViews } from '@/lib/page-transition';
import { cn } from '@/lib/utils';

type WorkFilterProps = {
  label: string;
  allLabel: string;
  items: { slug: string; category: string; card: ReactNode }[];
};

export function WorkFilter({ label, allLabel, items }: WorkFilterProps) {
  /* undefined: not used yet, null: all projects */
  const [selected, setSelected] = useState<string | null>();
  const categories = [...new Set(items.map((item) => item.category))];
  const visible = items.filter((item) => !selected || item.category === selected);

  /* The browser moves the cards that stay to their new places. */
  const select = (category: string | null) => {
    if (canAnimateViews()) {
      document.startViewTransition(() => flushSync(() => setSelected(category)));
    } else {
      setSelected(category);
    }
  };

  return (
    <>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {[null, ...categories].map((category) => {
          const active = category === (selected ?? null);
          return (
            <button
              key={category ?? 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => select(category)}
              className={cn(
                'min-h-10 rounded-full border px-4 text-sm font-medium transition-[color,background-color,border-color,transform] duration-200 active:scale-95',
                active
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line-strong bg-card text-strong hover:border-ink hover:text-ink'
              )}
            >
              {category ?? allLabel}
            </button>
          );
        })}
      </div>

      <ul className="mt-12 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {visible.map(({ slug, card }, index) => (
          <li
            key={slug}
            data-reveal={selected === undefined ? 'rise' : undefined}
            data-shown={index < 2 || undefined}
            className="filtered-card"
            style={{ '--name': `work-${slug}` }}
          >
            {card}
          </li>
        ))}
      </ul>
    </>
  );
}
