import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { PageHeader } from '@/components/ui/page-header';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <PageHeader note="404" title={t('heading')} lead={t('body')}>
      <ButtonLink href="/" size="lg">
        {t('home')}
        <MovingIcon icon={ArrowRight} />
      </ButtonLink>
      <ButtonLink href="/work" variant="secondary" size="lg">
        {t('work')}
      </ButtonLink>
    </PageHeader>
  );
}
