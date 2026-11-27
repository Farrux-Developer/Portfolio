import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Technical essays on Next.js App Router performance, React 19 state architecture, and type-safe TypeScript systems by Farrux.',
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-[#F8FAFC]">
            Engineering Notes
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Field notes on frontend architecture, database performance, and building software that stays fast under scale.
          </p>
        </header>

        <div className="mt-12 space-y-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date} className="tabular-nums">
                  {post.date}
                </time>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.readingTimeMinutes} min read</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors group-hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:group-hover:text-indigo-400"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {post.summary}
              </p>

              <div className="mt-5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
