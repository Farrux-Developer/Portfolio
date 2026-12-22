'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type WorkFilterProps = {
  label: string;
  allLabel: string;
  items: { slug: string; category: string; card: ReactNode }[];
};

export function WorkFilter({ label, allLabel, items }: WorkFilterProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = [...new Set(items.map((item) => item.category))];
  const visible = items.filter(
    (item) => selected === null || item.category === selected
  );

  return (
    <>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {[null, ...categories].map((category) => (
          <button
            key={category ?? 'all'}
            type="button"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
            className={cn(
              'min-h-10 rounded-full border px-4 text-sm font-medium transition-colors duration-200',
              selected === category
                ? 'border-ink bg-ink text-paper'
                : 'border-line-strong bg-card text-strong hover:border-ink hover:text-ink'
            )}
          >
            {category ?? allLabel}
          </button>
        ))}
      </div>

      <ul className="mt-12 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {visible.map(({ slug, card }, index) => (
          <li key={slug} data-reveal="rise" data-shown={index < 2 || undefined}>
            {card}
          </li>
        ))}
      </ul>
    </>
  );
}
