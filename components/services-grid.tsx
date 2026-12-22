import {
  ArrowRight,
  Building2,
  Cpu,
  CreditCard,
  Database,
  Layout,
  type LucideIcon,
} from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MovingIcon } from '@/components/ui/moving-icon';
import { siteConfig, type ServiceItemConfig } from '@/config';
import { cn } from '@/lib/utils';

const ICONS: Record<ServiceItemConfig['iconName'], LucideIcon> = {
  layout: Layout,
  building: Building2,
  cpu: Cpu,
  creditCard: CreditCard,
  database: Database,
};

export async function ServicesGrid() {
  const t = await getTranslations('services');

  return (
    <div
      data-reveal="group"
      data-shown
      data-light
      className="grid gap-5 md:grid-cols-6"
    >
      {siteConfig.services.map((service, index) => {
        const Icon = ICONS[service.iconName];
        return (
          <Card
            as="article"
            key={service.slug}
            className={cn(
              'flex h-full flex-col',
              index < 2 ? 'md:col-span-3' : 'md:col-span-6 lg:col-span-2'
            )}
          >
            <Icon aria-hidden="true" className="size-6 text-accent" strokeWidth={1.5} />
            <h2 className="mt-6 text-heading font-bold">
              {t(`items.${service.slug}.title`)}
            </h2>
            <p className="mt-2.5 font-medium text-strong">
              {t(`items.${service.slug}.tagline`)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-soft">
              {t(`items.${service.slug}.summary`)}
            </p>
            <p className="mt-auto pt-8 font-mono text-xs leading-relaxed text-faint">
              {service.stack.join(', ')}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
              <ButtonLink href={`/services/${service.slug}`} variant="quiet">
                {t('exploreService')}
                <span className="sr-only">
                  : {t(`items.${service.slug}.title`)}
                </span>
                <MovingIcon icon={ArrowRight} />
              </ButtonLink>
              <ButtonLink
                href={`/order?type=${service.slug}&from=${service.caseStudySlug}`}
                variant="secondary"
                size="sm"
              >
                {t('orderSimilar')}
              </ButtonLink>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
