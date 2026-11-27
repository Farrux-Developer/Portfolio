'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Calculator,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Home,
  Mail,
  Search,
  User,
} from 'lucide-react';
import { siteConfig, pickLocale } from '@/config';
import { useLanguage } from '@/components/language-provider';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';

export function CommandPalette() {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleOpenChange = React.useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setQuery('');
    }
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) setQuery('');
          return !prev;
        });
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('farrux-open-command', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('farrux-open-command', onCustomOpen);
    };
  }, []);

  const navigate = (href: string) => {
    handleOpenChange(false);
    router.push(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const q = query.trim().toLowerCase();

  const pages = [
    { label: 'Home', href: '/', icon: Home },
    { label: t.nav.projects, href: '/projects', icon: Code2 },
    { label: t.nav.calculator, href: '/#calculator', icon: Calculator },
    { label: t.nav.about, href: '/about', icon: User },
    { label: t.nav.blog, href: '/blog', icon: FileText },
    { label: t.nav.contact, href: '/contact', icon: Mail },
  ].filter((item) => item.label.toLowerCase().includes(q));

  const projects = siteConfig.projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      pickLocale(p.subtitle, locale).toLowerCase().includes(q) ||
      p.techStack.some((s) => s.toLowerCase().includes(q))
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        hideCloseButton
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          inputRef.current?.focus();
        }}
        className="p-0"
      >
        <DialogTitle className="sr-only">Quick navigation command palette</DialogTitle>
        <DialogDescription className="sr-only">
          Search routes, portfolio repositories, or productivity actions.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-indigo-500" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.commandPalette.placeholder}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-[#F8FAFC]"
          />
          <kbd className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 dark:border-slate-800">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto p-3">
          {pages.length === 0 && projects.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">{t.commandPalette.empty}</p>
          ) : null}

          {pages.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {t.commandPalette.navigateGroup}
              </p>
              <div className="space-y-1">
                {pages.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                        {item.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {t.commandPalette.projectsGroup}
              </p>
              <div className="space-y-1">
                {projects.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => navigate(`/projects/${project.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-slate-900"
                  >
                    <div className="min-w-0 pr-3">
                      <span className="block text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {project.title}
                      </span>
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                        {pickLocale(project.subtitle, locale)}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      {project.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="px-2 pb-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
              {t.commandPalette.actionsGroup}
            </p>
            <div className="grid gap-1 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                )}
                <span>{copied ? t.commandPalette.copiedEmail : t.commandPalette.copyEmail}</span>
              </button>
              <a
                href={siteConfig.resumeUrl}
                download="Farrux-CV.pdf"
                onClick={() => handleOpenChange(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                <Download className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                <span>{t.commandPalette.downloadCv}</span>
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
