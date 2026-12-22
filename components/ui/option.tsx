import type { ComponentProps, ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

type OptionProps = Omit<ComponentProps<'input'>, 'type' | 'title' | 'className'> & {
  type: 'radio' | 'checkbox';
  title: ReactNode;
  description?: ReactNode;
};

/** A radio button or checkbox drawn as a card. The real input handles keyboard and screen readers. */
export function Option({ type, title, description, ...props }: OptionProps) {
  return (
    <label className="group relative flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-line bg-sheet p-4 transition-colors duration-200 hover:border-faint has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
      <input type={type} className="sr-only" {...props} />
      <span>
        <span className={cn('block', description ? 'font-bold' : 'text-sm font-medium')}>
          {title}
        </span>
        {description && (
          <span className="mt-1 block text-sm leading-snug text-soft group-has-checked:text-paper/75">
            {description}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'grid size-5 shrink-0 place-items-center border border-current/40',
          type === 'radio' ? 'rounded-full' : 'rounded-md'
        )}
      >
        <Check className="size-3.5 scale-0 transition-transform duration-300 ease-settle group-has-checked:scale-100" />
      </span>
    </label>
  );
}
