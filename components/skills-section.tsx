'use client';

import {
  Box,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { siteConfig, pickLocale } from '@/config';
import { useLanguage } from '@/components/language-provider';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { Marquee } from '@/components/magicui/marquee';
import { GlowCard } from '@/components/aceternity/glow-card';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layers: Layers,
  globe: Globe,
  server: Server,
  database: Database,
  palette: Palette,
  workflow: Workflow,
  shield: ShieldCheck,
  zap: Zap,
  box: Box,
  network: Network,
  check: CheckCircle2,
  sparkles: Sparkles,
  cloud: Cloud,
  terminal: Terminal,
  layout: LayoutGrid,
};

export function SkillsSection() {
  const { locale, t } = useLanguage();
  const marqueeItems = siteConfig.skills.flatMap((group) => group.items);

  return (
    <section
      aria-labelledby="skills-heading"
      className="border-t border-slate-200/80 bg-slate-50/70 py-24 lg:py-32 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="skills-heading"
              className="text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-[#F8FAFC]"
            >
              {t.skills.heading}
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.skills.subheading}
            </p>
          </div>
        </Reveal>

        {/* Magic UI Horizontal Stack Marquee */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent dark:from-[#0F172A]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent dark:from-[#0F172A]"
          />
          <Marquee>
            {marqueeItems.map((item) => {
              const Icon = ICON_MAP[item.icon] ?? Code2;
              return (
                <div
                  key={item.name}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                >
                  <Icon className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </Marquee>
        </div>

        {/* Grouped Production Mastery Cards */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {siteConfig.skills.map((group) => (
            <Reveal key={group.id}>
              <GlowCard className="h-full p-7">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {pickLocale(group.title, locale)}
                </h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pickLocale(group.context, locale)}
                </p>

                <StaggerGroup className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const Icon = ICON_MAP[item.icon] ?? Code2;
                    return (
                      <StaggerItem key={item.name}>
                        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">
                          <Icon
                            className="h-4 w-4 shrink-0 text-indigo-500"
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
