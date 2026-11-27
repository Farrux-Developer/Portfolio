import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/blog';
import { siteConfig } from '@/config';
import { BlogBackLink } from '@/components/localized-pages';

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} · ${siteConfig.name}`,
      description: post.summary,
      type: 'article',
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} · ${siteConfig.name}`,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.summary,
      datePublished: post.date,
      url: `${baseUrl}/blog/${post.slug}`,
      author: {
        '@type': 'Person',
        name: siteConfig.name,
        url: baseUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `${baseUrl}/blog/${post.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <BlogBackLink />

          <header className="mt-8 border-b border-slate-200 pb-8 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span className="text-indigo-600 dark:text-indigo-400">{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date} className="tabular-nums">
                {post.date}
              </time>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{post.readingTimeMinutes} min read</span>
            </div>

            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-[#F8FAFC]">
              {post.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {post.summary}
            </p>
          </header>

          <div className="prose prose-slate mt-10 max-w-[65ch] dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-pre:rounded-2xl prose-pre:border prose-pre:border-slate-800 prose-pre:bg-[#0F172A] prose-code:font-mono">
            <Markdown>{post.content}</Markdown>
          </div>
        </div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
