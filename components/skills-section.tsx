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
import { siteConfig } from '@/config';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';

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
  return (
    <section
      aria-labelledby="skills-heading"
      className="border-t border-slate-200/70 py-24 lg:py-32 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="skills-heading"
              className="text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]"
            >
              Technical Stack
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Focused depth over keyword sprawl—what I ship in production daily versus tools I pick up as needed.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {siteConfig.skills.map((group) => (
            <Reveal key={group.id}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60">
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.context}
                </p>

                <StaggerGroup className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const Icon = ICON_MAP[item.icon] ?? Code2;
                    return (
                      <StaggerItem key={item.name}>
                        <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                          <Icon
                            className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
