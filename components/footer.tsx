import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { CopyEmailButton } from '@/components/copy-email-button';
import { Link } from '@/components/link';
import { LocalClock } from '@/components/local-clock';
import { RisingHeading } from '@/components/motion/rising-heading';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { XrayButton } from '@/components/xray/xray-button';
import { siteConfig } from '@/config';
import { richText } from '@/lib/rich-text';
import { cn } from '@/lib/utils';

/** Closes every page: how to reach me, then the drawing's title block. */
export function Footer() {
  return (
    <footer
      data-tone="ink"
      className="relative isolate overflow-hidden rounded-t-[2rem] bg-paper text-ink sm:rounded-t-[2.75rem]"
    >
      <div aria-hidden="true" className="drafting-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow -top-[30rem] left-[-12%] -z-10" />
      <div className="shell">
        <Contact />
        <TitleBlock />
      </div>
    </footer>
  );
}

async function Contact() {
  const t = await getTranslations('contact');
  const { owner, socials } = siteConfig;

  const channels = [
    { label: t('email'), value: owner.email, href: socials.email, Icon: Mail },
    {
      label: t('telegram'),
      value: owner.telegramUsername,
      href: socials.telegramDm,
      Icon: Send,
    },
    {
      label: t('linkedin'),
      value: owner.linkedinUsername,
      href: socials.linkedin,
      Icon: Linkedin,
    },
    {
      label: t('github'),
      value: owner.githubUsername,
      href: socials.github,
      Icon: Github,
    },
    { label: t('cv'), value: t('cvValue'), href: owner.resumeUrl, Icon: FileText },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid grid-cols-1 gap-14 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:grid-cols-12 lg:gap-16"
    >
      <div className="lg:col-span-6">
        <RisingHeading id="contact-heading" className="text-title font-bold">
          {t.rich('heading', richText)}
        </RisingHeading>
        <p
          data-reveal="rise"
          style={{ '--order': 2 }}
          className="mt-6 max-w-[46ch] text-lead text-strong"
        >
          {t('lead')}
        </p>
        <div data-reveal="rise" style={{ '--order': 3 }} className="mt-10">
          <LocalClock />
        </div>
        <div
          data-reveal="rise"
          style={{ '--order': 4 }}
          className="mt-10 border-t border-line pt-6"
        >
          <p className="text-soft">{t('clients')}</p>
          <div className="mt-1 flex flex-wrap gap-x-7">
            <ButtonLink href="/services" variant="quiet">
              {t('clientsServices')}
              <MovingIcon icon={ArrowRight} />
            </ButtonLink>
            <ButtonLink href="/order" variant="quiet">
              {t('clientsOrder')}
              <MovingIcon icon={ArrowRight} />
            </ButtonLink>
          </div>
        </div>
      </div>

      <ul data-reveal="rules" className="ruled [--rule:var(--line)] lg:col-span-6">
        {channels.map(({ label, value, href, Icon }) => {
          const isFile = href.endsWith('.pdf');
          const opensNewTab = isFile || href.startsWith('http');
          const isEmail = href === socials.email;
          return (
            <li key={label} className="flex items-center gap-2 sm:gap-4">
              <a
                href={href}
                {...(opensNewTab && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
                className="contact-row flex min-w-0 flex-1 items-center gap-4 py-5"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-faint" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-soft">{label}</span>
                  <span
                    className={cn(
                      'block font-semibold wrap-anywhere sm:text-lg',
                      isEmail && 'max-sm:text-[0.9375rem] lg:text-base xl:text-lg'
                    )}
                  >
                    {isEmail ? <EmailText address={value} /> : value}
                  </span>
                </span>
                <MovingIcon
                  icon={isFile ? Download : ArrowUpRight}
                  to={isFile ? 'down' : 'up-right'}
                  className={cn('size-5', isEmail && 'max-sm:hidden lg:max-xl:hidden')}
                />
              </a>
              {isEmail && (
                <CopyEmailButton
                  labels={{
                    copy: t('copy'),
                    copied: t('copied'),
                    description: t('copyEmail'),
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** On the narrowest phones the address breaks before the @, not in the middle of a word. */
function EmailText({ address }: { address: string }) {
  const [name, domain] = address.split('@');
  return (
    <>
      {name}
      <wbr />@{domain}
    </>
  );
}

async function TitleBlock() {
  const t = await getTranslations('footer');
  const tNav = await getTranslations('nav');
  const tXray = await getTranslations('xray');
  const locale = await getLocale();
  const { owner, socials } = siteConfig;

  const pages = [
    { label: t('home'), href: '/' },
    { label: tNav('work'), href: '/work' },
    { label: tNav('about'), href: '/about' },
    { label: tNav('services'), href: '/services' },
    { label: t('order'), href: '/order' },
    { label: t('privacy'), href: '/privacy' },
  ];
  const elsewhere = [
    { label: 'YouTube', href: socials.youtube },
    { label: t('channel'), href: socials.telegramChannel },
    { label: 'WhatsApp', href: owner.whatsappHref },
    { label: t('call'), href: owner.phoneHref },
  ];
  const linkClass = 'underline-draw inline-block py-1 text-strong hover:text-ink';

  return (
    <div className="mb-6 grid overflow-hidden rounded-t-2xl rounded-b-[1.6rem] border border-line text-sm sm:mb-8 md:grid-cols-[1.2fr_1fr_1.6fr]">
      <div className="border-line p-5 max-md:border-b md:border-r">
        <p className="text-faint">{t('drawnBy')}</p>
        <p className="mt-1.5 text-base font-semibold">{owner.name[locale]}</p>
        <p className="text-soft">{t('role')}</p>
        <p className="mt-5 text-faint">{t('location')}</p>
        <p className="mt-1.5 text-strong">{owner.location[locale]}</p>
      </div>
      <div className="border-line p-5 max-md:border-b md:border-r">
        <p className="text-faint">{t('connectHeading')}</p>
        <ul className="mt-1.5">
          {elsewhere.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('http') && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
                className={linkClass}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <nav aria-label={t('navHeading')} className="p-5">
        <p className="text-faint">{t('navHeading')}</p>
        <ul className="mt-1.5 grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-x-6">
          {pages.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line px-5 py-3 text-faint md:col-span-3">
        <p>
          © {new Date().getFullYear()} {owner.name[locale]}. {t('rights')}
        </p>
        <XrayButton>{tXray('button')}</XrayButton>
      </div>
    </div>
  );
}
