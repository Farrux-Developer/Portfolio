'use client';

import * as React from 'react';
import { Command } from 'cmdk';
import * as Dialog from '@radix-ui/react-dialog';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import {
  ArrowRight,
  Check,
  Copy,
  FileCode2,
  Globe,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { siteConfig } from '@/config';
import { trackEvent } from '@/lib/analytics';

export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
}: {
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
} = {}) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const value = typeof next === 'function' ? next(open) : next;
      if (onOpenChange) {
        onOpenChange(value);
      } else {
        setInternalOpen(value);
      }
    },
    [onOpenChange, open]
  );

  const [copied, setCopied] = React.useState(false);
  const tCmd = useTranslations('command');
  const tNav = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    if (controlledOpen !== undefined) {
      if (controlledOpen) trackEvent('command_palette_open');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setInternalOpen((prev) => {
          const next = !prev;
          if (next) trackEvent('command_palette_open');
          return next;
        });
      }
    };
    const onCustomOpen = () => {
      trackEvent('command_palette_open');
      setInternalOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('farrux-open-command', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('farrux-open-command', onCustomOpen);
    };
  }, [controlledOpen]);

  const goTo = (href: string, locale?: 'en' | 'ru' | 'uz') => {
    setOpen(false);
    if (locale) {
      router.replace(pathname, { locale });
      return;
    }
    router.push(href);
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
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-zinc-950/50 backdrop-blur-xs" />
        <Dialog.Content
          aria-label="Command palette"
          className="fixed left-1/2 top-[16vh] z-[71] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl focus:outline-none dark:border-zinc-800 dark:bg-zinc-950"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Navigate sections, inspect case studies, switch languages, or start a website order.
          </Dialog.Description>

          <Command className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              <Command.Input
                placeholder={tCmd('placeholder')}
                className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-white"
              />
              <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-80 overflow-y-auto p-2">
              <Command.Empty className="px-4 py-8 text-center text-sm text-zinc-500">
                {tCmd('empty')}
              </Command.Empty>

              <Command.Group
                heading={tCmd('groups.actions')}
                className="px-2 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
              >
                <Command.Item
                  onSelect={() => goTo('/order')}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-900 aria-selected:bg-zinc-100 dark:text-zinc-100 dark:aria-selected:bg-zinc-900"
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <span>{tCmd('actions.order')}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </Command.Item>

                <Command.Item
                  onSelect={() => {
                    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
                    setOpen(false);
                  }}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  )}
                  <span>{tCmd('actions.toggleTheme')}</span>
                </Command.Item>

                <Command.Item
                  onSelect={copyEmail}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                >
                  <span className="flex items-center gap-2.5">
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    )}
                    <span>{copied ? tCmd('actions.copiedEmail') : tCmd('actions.copyEmail')}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{siteConfig.owner.email}</span>
                </Command.Item>

                <Command.Item
                  onSelect={() => goTo(pathname, 'en')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-700 aria-selected:bg-zinc-100 dark:text-zinc-300 dark:aria-selected:bg-zinc-900"
                >
                  <Globe className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{tCmd('actions.langEn')}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => goTo(pathname, 'ru')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-700 aria-selected:bg-zinc-100 dark:text-zinc-300 dark:aria-selected:bg-zinc-900"
                >
                  <Globe className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{tCmd('actions.langRu')}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => goTo(pathname, 'uz')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-700 aria-selected:bg-zinc-100 dark:text-zinc-300 dark:aria-selected:bg-zinc-900"
                >
                  <Globe className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{tCmd('actions.langUz')}</span>
                </Command.Item>
              </Command.Group>

              <Command.Group
                heading={tCmd('groups.pages')}
                className="px-2 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
              >
                <Command.Item
                  onSelect={() => goTo('/')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                >
                  <Layers className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>Home</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => goTo('/services')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                >
                  <Layers className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{tNav('services')}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => goTo('/work')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                >
                  <FileCode2 className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{tNav('work')}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => goTo('/about')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                >
                  <Layers className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>{tNav('about')}</span>
                </Command.Item>
              </Command.Group>

              <Command.Group
                heading={tCmd('groups.work')}
                className="px-2 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
              >
                {siteConfig.work.map((item) => (
                  <Command.Item
                    key={item.slug}
                    onSelect={() => goTo(`/work/${item.slug}`)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-zinc-800 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-900"
                  >
                    <span className="font-medium">{item.title}</span>
                    <span className="font-mono text-xs text-zinc-400">
                      {item.category}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
