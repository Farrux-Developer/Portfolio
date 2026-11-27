import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { estimateReadingTimeMinutes } from './portfolio';

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, '');
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), 'utf8');
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? '2026-01-01'),
      category: String(data.category ?? 'Engineering'),
      summary: String(data.summary ?? ''),
      readingTimeMinutes: estimateReadingTimeMinutes(content),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const target = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (!target) {
    return null;
  }

  const raw = fs.readFileSync(target, 'utf8');
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? '2026-01-01'),
    category: String(data.category ?? 'Engineering'),
    summary: String(data.summary ?? ''),
    readingTimeMinutes: estimateReadingTimeMinutes(content),
    content,
  };
}
