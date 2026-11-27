import { HeroSection } from '@/components/hero-section';
import { SelectedProjects } from '@/components/selected-projects';
import { ProjectCalculator } from '@/components/project-calculator';
import { SkillsSection } from '@/components/skills-section';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { TestimonialsSection } from '@/components/testimonials-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedProjects />
      <ProjectCalculator />
      <SkillsSection />
      <ExperienceTimeline />
      <TestimonialsSection />
    </>
  );
}
