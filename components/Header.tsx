import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const nav = {
  services: { en: 'Services', ar: 'الخدمات' },
  team: { en: 'Team', ar: 'الفريق' },
  gallery: { en: 'Gallery', ar: 'أعمالنا' },
  book: { en: 'Book', ar: 'احجز' },
  contact: { en: 'Visit', ar: 'زورنا' },
  dark: { en: 'Evening', ar: 'مسائي' },
  light: { en: 'Daylight', ar: 'نهاري' },
  other: { en: 'ع', ar: 'EN' },
};

export function Header({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof nav) => nav[key][locale];
  return (
    <header className="top">
      <div className="wrap top-inner">
        <nav className="top-nav" aria-label="Main">
          <Link href={`/${locale}/services`}>{l('services')}</Link>
          <Link href={`/${locale}/team`}>{l('team')}</Link>
        </nav>
        <Link className="wordmark" href={`/${locale}`}>
          Lumen
          <small>{locale === 'ar' ? 'صالون' : 'salon'}</small>
        </Link>
        <div className="top-nav top-nav--end">
          <Link href={`/${locale}/gallery`}>{l('gallery')}</Link>
          <Link href={`/${locale}/contact`}>{l('contact')}</Link>
          <div className="tools">
            <LocaleSwitch locale={locale} label={l('other')} />
            <ThemeToggle dark={l('dark')} light={l('light')} />
          </div>
          <Link className="btn" href={`/${locale}/book`}>
            {l('book')}
          </Link>
        </div>
      </div>
    </header>
  );
}
