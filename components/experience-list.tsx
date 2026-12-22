import { getTranslations } from 'next-intl/server';

/** Three kinds of work, on the home page and on /about. */
export async function ExperienceList({
  headingAs: Heading = 'h3',
}: {
  headingAs?: 'h2' | 'h3';
}) {
  const t = await getTranslations('about');
  const items = t.raw('experienceItems') as { title: string; desc: string }[];
  const ItemHeading = Heading === 'h2' ? 'h3' : 'h4';

  return (
    <>
      <Heading className="text-base font-semibold text-soft">
        {t('experienceTitle')}
      </Heading>
      <ul className="mt-5">
        {items.map((item) => (
          <li
            key={item.title}
            className="border-t border-line-strong py-7 last:border-b"
          >
            <ItemHeading className="text-heading font-bold text-ink">
              {item.title}
            </ItemHeading>
            <p className="mt-2.5 max-w-[56ch] leading-relaxed text-soft">
              {item.desc}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
