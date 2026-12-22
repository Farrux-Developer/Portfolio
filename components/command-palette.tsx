'use client';

import * as React from 'react';
import { Command } from 'cmdk';
import * as Dialog from '@radix-ui/react-dialog';
import { useTheme } from 'next-themes';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import {
  Check,
  Copy,
  FileCode2,
  Globe,
  Home,
  Layers,
  Moon,
  PencilRuler,
  Search,
  Sparkles,
  Sun,
  User,
  type LucideIcon,
} from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { useCopyEmail } from '@/components/use-copy-email';
import { siteConfig } from '@/config';
import { trackEvent } from '@/lib/analytics';
import { runPageTransition } from '@/lib/page-transition';
import { toggleXray } from '@/lib/xray';

const LANGUAGES = [
  { locale: 'en', label: 'actions.langEn' },
  { locale: 'ru', label: 'actions.langRu' },
  { locale: 'uz', label: 'actions.langUz' },
] as const satisfies readonly { locale: AppLocale; label: string }[];

function PaletteGroup({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <Command.Group
      heading={heading}
      className="px-2 py-1.5 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-soft"
    >
      {children}
    </Command.Group>
  );
}

function PaletteItem({
  icon: Icon,
  label,
  hint,
  onSelect,
}: {
  icon: LucideIcon;
  label: string;
  hint?: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-strong aria-selected:bg-ink/6 aria-selected:text-ink"
    >
      <Icon
        className="size-4 shrink-0 text-soft"
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {hint && (
        <span className="hidden shrink-0 font-mono text-xs font-normal text-soft sm:inline">
          {hint}
        </span>
      )}
    </Command.Item>
  );
}

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const { copied, copyEmail } = useCopyEmail();
  const tCmd = useTranslations('command');
  const tNav = useTranslations('nav');
  const tXray = useTranslations('xray');
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  React.useEffect(() => {
    if (open) trackEvent('command_palette_open');
  }, [open]);

  const goTo = (href: string) => {
    onOpenChange(false);
    if (href !== pathname) runPageTransition(() => router.push(href), href);
  };

  const switchLanguage = (locale: AppLocale) => {
    onOpenChange(false);
    if (locale !== currentLocale) {
      runPageTransition(() => router.replace(pathname, { locale }));
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-zinc-950/50 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[16vh] z-[71] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-line-strong bg-card text-ink shadow-raised focus:outline-none"
        >
          <Dialog.Title className="sr-only">{tCmd('title')}</Dialog.Title>

          <Command label={tCmd('title')} className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search
                className="size-4 shrink-0 text-soft"
                aria-hidden="true"
              />
              <Command.Input
                placeholder={tCmd('placeholder')}
                className="w-full bg-transparent text-base placeholder:text-soft focus:outline-none sm:text-sm"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-soft">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-80 overflow-y-auto p-1">
              <Command.Empty className="px-4 py-8 text-center text-sm text-soft">
                {tCmd('empty')}
              </Command.Empty>

              <PaletteGroup heading={tCmd('groups.pages')}>
                <PaletteItem icon={Home} label={tCmd('home')} onSelect={() => goTo('/')} />
                <PaletteItem icon={FileCode2} label={tNav('work')} onSelect={() => goTo('/work')} />
                <PaletteItem icon={User} label={tNav('about')} onSelect={() => goTo('/about')} />
                <PaletteItem icon={Layers} label={tNav('services')} onSelect={() => goTo('/services')} />
              </PaletteGroup>

              <PaletteGroup heading={tCmd('groups.work')}>
                {siteConfig.work.map((item) => (
                  <PaletteItem
                    key={item.slug}
                    icon={FileCode2}
                    label={item.title}
                    hint={item.category}
                    onSelect={() => goTo(`/work/${item.slug}`)}
                  />
                ))}
              </PaletteGroup>

              <PaletteGroup heading={tCmd('groups.actions')}>
                <PaletteItem
                  icon={copied ? Check : Copy}
                  label={tCmd(copied ? 'actions.copiedEmail' : 'actions.copyEmail')}
                  hint={siteConfig.owner.email}
                  onSelect={async () => {
                    if (await copyEmail()) toast.success(tCmd('actions.copiedEmail'));
                  }}
                />
                <PaletteItem
                  icon={isDark ? Sun : Moon}
                  label={tCmd('actions.toggleTheme')}
                  onSelect={() => {
                    setTheme(isDark ? 'light' : 'dark');
                    onOpenChange(false);
                  }}
                />
                <PaletteItem
                  icon={PencilRuler}
                  label={tXray('button')}
                  hint="X"
                  onSelect={() => {
                    onOpenChange(false);
                    toggleXray();
                  }}
                />
                {LANGUAGES.map(({ locale, label }) => (
                  <PaletteItem
                    key={locale}
                    icon={Globe}
                    label={tCmd(label)}
                    onSelect={() => switchLanguage(locale)}
                  />
                ))}
                <PaletteItem
                  icon={Sparkles}
                  label={tCmd('actions.order')}
                  onSelect={() => goTo('/order')}
                />
              </PaletteGroup>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
