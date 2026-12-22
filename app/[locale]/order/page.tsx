import { Suspense } from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/json-ld';
import { OrderWizard } from '@/components/order/order-wizard';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { env, isPricingPublic } from '@/lib/env';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import { richText } from '@/lib/rich-text';
import { buildBreadcrumbSchema, buildCanonicalAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('orderTitle'),
    description: t('orderDescription'),
    alternates: buildCanonicalAlternates(locale, '/order'),
  };
}

export default async function OrderPage({ params }: LocalePageProps) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('order');
  const tFooter = await getTranslations('footer');
  const { order, services, packages, footer } = await getMessages();

  return (
    <>
      <PageHeader title={t.rich('heading', richText)} lead={t('subheading')} />
      <Section tone="sheet" className="pt-10 pb-28 sm:pt-14 sm:pb-36">
        <NextIntlClientProvider messages={{ order, services, packages, footer }}>
          <Suspense fallback={<OrderWizardPlaceholder />}>
            <OrderWizard
              showPrices={isPricingPublic}
              turnstileSiteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
            />
          </Suspense>
        </NextIntlClientProvider>
      </Section>
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: tFooter('home'), path: '/' },
            { name: tFooter('order'), path: '/order' },
          ],
          locale
        )}
      />
    </>
  );
}

function OrderWizardPlaceholder() {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="min-h-[680px] rounded-3xl border border-line bg-card lg:col-span-8" />
      <div className="min-h-[420px] rounded-3xl border border-line bg-sheet lg:col-span-4" />
    </div>
  );
}
