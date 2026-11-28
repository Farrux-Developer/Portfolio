import { getTranslations } from 'next-intl/server';
import { siteConfig } from '@/config';

export async function ProofStrip() {
  const t = await getTranslations('proof');
  const items = t.raw('items') as { value: string; label: string }[];

  return (
    <section
      aria-label="Capabilities and proof"
      className="border-b border-zinc-200/80 bg-[#FCFBF9] py-10 dark:border-zinc-800/80 dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {items.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-display text-xl font-bold tracking-tight tabular-nums text-zinc-950 sm:text-2xl dark:text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Clean single-row CSS marquee of verified stack tokens */}
        <div className="mt-8 overflow-hidden border-t border-zinc-200/80 pt-6 dark:border-zinc-800">
          <div className="flex w-max gap-8 [--duration:36s] [--gap:2rem] animate-marquee">
            {[...siteConfig.techMarquee, ...siteConfig.techMarquee].map(
              (tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-4 font-mono text-xs font-medium uppercase tracking-widest text-zinc-600 dark:text-zinc-400"
                >
                  <span>{tech}</span>
                  <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                    /
                  </span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
