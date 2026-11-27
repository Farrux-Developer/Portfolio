import { Quote } from 'lucide-react';
import { siteConfig } from '@/config';
import { Reveal } from '@/components/motion-primitives';

export function TestimonialsSection() {
  if (!siteConfig.testimonials.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-slate-200/70 py-24 lg:py-32 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="testimonials-heading"
              className="text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]"
            >
              Engineering Endorsements
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Notes from engineering leaders and product designers I have partnered with.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {siteConfig.testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60">
                <div>
                  <Quote className="h-5 w-5 text-indigo-500" aria-hidden="true" />
                  <blockquote className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-slate-200/80 pt-4 text-sm dark:border-slate-800">
                  <span className="font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    {item.author}
                  </span>
                  <span className="block text-slate-500 dark:text-slate-400">
                    {item.role} · {item.organization}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
