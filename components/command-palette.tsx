'use client';

import * as React from 'react';
import { Command } from 'cmdk';
import * as Dialog from '@radix-ui/react-dialog';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import {
  Check,
  Copy,
  FileCode2,
  Globe,
  Home,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  type LucideIcon,
} from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';
import { siteConfig } from '@/config';
import { trackEvent } from '@/lib/analytics';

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
      className="px-2 py-1.5 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-zinc-500 dark:[&_[cmdk-group-heading]]:text-zinc-400"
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
      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-800 aria-selected:bg-zinc-100 aria-selected:text-zinc-950 dark:text-zinc-200 dark:aria-selected:bg-zinc-900 dark:aria-selected:text-white"
    >
      <Icon
        className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400"
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {hint && (
        <span className="hidden shrink-0 font-mono text-xs font-normal text-zinc-500 sm:inline dark:text-zinc-400">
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
  const [copied, setCopied] = React.useState(false);
  const tCmd = useTranslations('command');
  const tNav = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  React.useEffect(() => {
    if (open) trackEvent('command_palette_open');
  }, [open]);

  const goTo = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const switchLanguage = (locale: AppLocale) => {
    onOpenChange(false);
    router.replace(pathname, { locale });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.owner.email);
      setCopied(true);
      toast.success(tCmd('actions.copiedEmail'));
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = siteConfig.socials.email;
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-zinc-950/50 backdrop-blur-xs" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[16vh] z-[71] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl focus:outline-none dark:border-zinc-800 dark:bg-zinc-950"
        >
          <Dialog.Title className="sr-only">{tCmd('title')}</Dialog.Title>

          <Command label={tCmd('title')} className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <Search
                className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400"
                aria-hidden="true"
              />
              <Command.Input
                placeholder={tCmd('placeholder')}
                className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-500 focus:outline-none dark:text-white dark:placeholder:text-zinc-400"
              />
              <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-80 overflow-y-auto p-1">
              <Command.Empty className="px-4 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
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
                  onSelect={copyEmail}
                />
                <PaletteItem
                  icon={isDark ? Sun : Moon}
                  label={tCmd('actions.toggleTheme')}
                  onSelect={() => {
                    setTheme(isDark ? 'light' : 'dark');
                    onOpenChange(false);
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
