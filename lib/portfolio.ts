import { z } from 'zod';
import type { Project, ProjectCategory } from '@/config';

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Full-stack',
  'Frontend',
  'Tools',
] as const;

export type ProjectFilter = (typeof PROJECT_CATEGORIES)[number];

export function filterProjects(
  projects: readonly Project[],
  category: ProjectFilter
): Project[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function getFeaturedProjects(projects: readonly Project[], count = 3): Project[] {
  const featured = projects.filter((project) => project.featured);
  return featured.slice(0, count);
}

export function getProjectBySlug(
  projects: readonly Project[],
  slug: string
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  projects: readonly Project[],
  currentSlug: string
): { previous: Project | null; next: Project | null } {
  if (projects.length === 0) {
    return { previous: null, next: null };
  }
  const index = projects.findIndex((p) => p.slug === currentSlug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  const nextIndex = (index + 1) % projects.length;
  const prevIndex = (index - 1 + projects.length) % projects.length;
  return {
    previous: projects.length > 1 ? projects[prevIndex] : null,
    next: projects.length > 1 ? projects[nextIndex] : null,
  };
}

export function estimateReadingTimeMinutes(markdownContent: string): number {
  const plainText = markdownContent
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>\[\]()!-]/g, ' ')
    .trim();
  if (!plainText) return 1;
  const words = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(150, 'Email must be under 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a short note (at least 10 characters).')
    .max(3000, 'Message must be under 3000 characters.'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
