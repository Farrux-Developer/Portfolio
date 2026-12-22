import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { PackageCard } from '@/components/package-card';
import { PackagesGridClient } from '@/components/packages-grid-client';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { PRICING_CONFIG } from '@/config/pricing.config';
import { isPricingPublic } from '@/lib/env';
import { richText } from '@/lib/rich-text';

export async function PackagesTeaser() {
  const t = await getTranslations('packages');
  const tServices = await getTranslations('services');
  const { packages, services } = await getMessages();

  return (
    <Section id="packages" aria-labelledby="packages-heading">
      <SectionHeading id="packages-heading" lead={t('subheading')}>
        {t.rich('heading', richText)}
      </SectionHeading>

      {isPricingPublic ? (
        <NextIntlClientProvider messages={{ packages, services }}>
          <PackagesGridClient />
        </NextIntlClientProvider>
      ) : (
        <div
          data-reveal="group"
          data-light
          className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3"
        >
          {PRICING_CONFIG.packages.slice(0, 3).map((pkg) => (
            <PackageCard
              key={pkg.id}
              badge={t('quoteBadge')}
              title={tServices(`items.${pkg.id}.title`)}
              tagline={tServices(`items.${pkg.id}.tagline`)}
              forWhom={tServices(`items.${pkg.id}.forWhom`)}
              href={`/order?type=${pkg.id}&from=${pkg.fromCase}`}
              action={t('openWizard')}
            />
          ))}
        </div>
      )}
    </Section>
  );
}
