'use client';

import * as React from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { siteConfig } from '@/config';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const roles = siteConfig.hero.roles;
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState(0);
  const [copied, setCopied] = React.useState(false);

  // Subtle 3D tilt for the code editor card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 220,
    damping: 26,
  });

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, roles.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentTab = siteConfig.heroCodeTabs[activeTab];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-slate-200/70 pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typographic hierarchy */}
          <div className="min-w-0 lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-indigo-600 dark:text-indigo-400">
              {siteConfig.hero.eyebrow}
            </p>

            <h1 className="mt-4 text-balance font-display text-[clamp(2.15rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-[#F8FAFC]">
              Engineering fast web products as a
              <span className="mt-1 block min-h-[2.2em]">
                {prefersReducedMotion ? (
                  <span className="inline-block bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                    {roles[0]}
                  </span>
                ) : (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={roles[roleIndex]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </span>
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {siteConfig.hero.valueProposition}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F172A]"
              >
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={siteConfig.resumeUrl}
                download="Farrux-CV.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {siteConfig.hero.secondaryCta}
              </a>
            </div>

            {/* Social icon row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-150 hover:border-indigo-500/40 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-150 hover:border-indigo-500/40 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.email}
                aria-label="Send email to Farrux"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-150 hover:border-indigo-500/40 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-150 hover:border-indigo-500/40 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-white"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-slate-500 sm:ml-2 dark:text-slate-400">
                {siteConfig.availability}
              </span>
            </div>
          </div>

          {/* Right column: Interactive 3D-tilt code editor mockup */}
          <div
            className="min-w-0 lg:col-span-6"
            style={{ perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-xl transition-colors duration-200 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/80"
            >
              {/* Editor Tab Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-3 py-2.5">
                <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Code preview files">
                  {siteConfig.heroCodeTabs.map((tab, idx) => (
                    <button
                      key={tab.filename}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === idx}
                      onClick={() => setActiveTab(idx)}
                      className={cn(
                        'whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                        activeTab === idx
                          ? 'bg-slate-800 text-indigo-300'
                          : 'text-slate-400 hover:text-slate-200'
                      )}
                    >
                      {tab.filename}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy code snippet"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900 px-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Content */}
              <div className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-slate-200">
                <pre className="m-0">
                  <code>
                    {currentTab.code.split('\n').map((line, i) => (
                      <div key={i} className="flex">
                        <span className="mr-4 w-5 shrink-0 select-none text-right tabular-nums text-slate-600">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtle scroll-down cue */}
        <div className="mt-14 flex justify-center lg:mt-20">
          <button
            type="button"
            onClick={scrollToProjects}
            aria-label="Scroll to selected work"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <span>Selected Work</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
