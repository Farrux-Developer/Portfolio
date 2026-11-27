import type { Metadata } from 'next';
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { siteConfig } from '@/config';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Farrux for full-stack engineering roles, architecture consulting, or open-source collaboration.',
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Details & Links */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Contact
            </p>
            <h1 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-[#F8FAFC]">
              {siteConfig.contact.heading}
            </h1>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {siteConfig.contact.subheading}
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Direct Email
                </p>
                <a
                  href={siteConfig.socials.email}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Location & Availability
                </p>
                <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MapPin className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  {siteConfig.location} · {siteConfig.availability}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={siteConfig.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Telegram
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
