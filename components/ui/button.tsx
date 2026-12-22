import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export const buttonStyles = cva(
  'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-settle active:scale-[0.97]',
  {
    variants: {
      variant: {
        primary: 'selection-frame bg-ink text-paper shadow-card',
        secondary:
          'selection-frame border border-line-strong bg-card text-ink hover:border-ink',
        quiet: 'text-ink underline-draw',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'min-h-11 px-5 py-2 text-sm',
        lg: 'min-h-12 px-6 py-2.5 text-sm sm:text-base',
      },
    },
    compoundVariants: [{ variant: 'quiet', class: 'rounded-none px-0' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

type ButtonLinkProps = Omit<ComponentProps<'a'>, 'href'> &
  VariantProps<typeof buttonStyles> & { href: string };

/** Pages on this site keep the visitor's language; everything else is a plain link. */
export function ButtonLink({ href, variant, size, className, ...props }: ButtonLinkProps) {
  const classes = cn(buttonStyles({ variant, size }), className);
  const isPage = href.startsWith('/') && !href.endsWith('.pdf');

  if (isPage) return <Link href={href} className={classes} {...props} />;

  const opensNewTab = href.startsWith('http') || href.endsWith('.pdf');
  return (
    <a
      href={href}
      className={classes}
      {...(opensNewTab && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    />
  );
}
