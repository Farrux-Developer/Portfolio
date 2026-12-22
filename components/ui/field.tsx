import type { ComponentProps, ElementType } from 'react';
import { cn } from '@/lib/utils';

type FieldProps<T extends 'input' | 'select' | 'textarea'> = {
  as?: T;
  id: string;
  label: string;
  error?: string;
} & ComponentProps<T>;

/** A labelled form control. The error is announced and tied to the control. */
export function Field<T extends 'input' | 'select' | 'textarea' = 'input'>({
  as,
  id,
  label,
  error,
  className,
  ...props
}: FieldProps<T>) {
  const Control = (as ?? 'input') as ElementType;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {props.required && ' *'}
      </label>
      <Control
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'mt-1.5 w-full rounded-xl border border-line-strong bg-paper px-3.5 text-base text-ink transition-colors placeholder:text-faint hover:border-faint focus:border-ink focus-visible:outline-offset-0 aria-invalid:border-red-600 sm:text-sm dark:aria-invalid:border-red-400',
          as === 'textarea' ? 'py-3' : 'h-11',
          className
        )}
        {...props}
      />
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-sm text-red-700 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
