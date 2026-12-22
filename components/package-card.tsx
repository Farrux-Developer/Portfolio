import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MovingIcon } from '@/components/ui/moving-icon';

type PackageCardProps = {
  badge: string;
  title: string;
  tagline: string;
  forWhom: string;
  href: string;
  action: string;
};

export function PackageCard({
  badge,
  title,
  tagline,
  forWhom,
  href,
  action,
}: PackageCardProps) {
  return (
    <Card as="article" className="flex h-full flex-col">
      <p className="font-mono text-sm text-faint">{badge}</p>
      <h3 className="mt-3 text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-3 leading-relaxed text-soft">{tagline}</p>
      <p className="mt-4 mb-8 text-sm text-faint">{forWhom}</p>
      <ButtonLink href={href} className="mt-auto w-full">
        {action}
        <MovingIcon icon={ArrowRight} />
      </ButtonLink>
    </Card>
  );
}
