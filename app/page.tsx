import { HeroSection } from '@/components/hero-section';
import { SelectedProjects } from '@/components/selected-projects';
import { SkillsSection } from '@/components/skills-section';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { TestimonialsSection } from '@/components/testimonials-section';
import { CtaSection } from '@/components/cta-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedProjects />
      <SkillsSection />
      <ExperienceTimeline />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
