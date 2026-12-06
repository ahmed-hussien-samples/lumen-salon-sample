import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'A four-chair salon in Zamalek. Colour, cutting and bridal, by stylists who work here and nowhere else.',
    ar: 'صالون بأربع كراسي في الزمالك. صبغة وقص وعرايس، بستايلستز بيشتغلوا هنا وبس.',
  },
  salon: { en: 'Salon', ar: 'الصالون' },
  services: { en: 'Services', ar: 'الخدمات' },
  team: { en: 'Team', ar: 'الفريق' },
  gallery: { en: 'Gallery', ar: 'أعمالنا' },
  book: { en: 'Book', ar: 'احجز' },
  visit: { en: 'Visit', ar: 'زورنا' },
  contact: { en: 'Contact', ar: 'تواصل' },
  credits: { en: 'Credits', ar: 'التراخيص' },
  address: { en: '18 Sample Street, Zamalek, Cairo (fictional)', ar: '١٨ شارع تجريبي، الزمالك، القاهرة (خيالي)' },
  hours: { en: 'Sat to Wed 10:00 - 20:00 · Thu 10:00 - 22:00 · Fri 14:00 - 22:00', ar: 'السبت للأربع ١٠:٠٠ - ٢٠:٠٠ · الخميس ١٠:٠٠ - ٢٢:٠٠ · الجمعة ١٤:٠٠ - ٢٢:٠٠' },
  note: {
    en: 'Sample template: the salon, its stylists, prices and reviews are fictional. Photographs are openly licensed.',
    ar: 'قالب تجريبي: الصالون والستايلستز والأسعار والمراجعات خيالية. الصور بترخيص مفتوح.',
  },
};

export function Footer({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="wordmark" style={{ textAlign: 'start', marginBottom: '0.8rem' }}>
              Lumen
            </div>
            <p>{l('blurb')}</p>
          </div>
          <div>
            <h4>{l('salon')}</h4>
            <ul>
              <li><Link href={`/${locale}/services`}>{l('services')}</Link></li>
              <li><Link href={`/${locale}/team`}>{l('team')}</Link></li>
              <li><Link href={`/${locale}/gallery`}>{l('gallery')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{l('book')}</h4>
            <ul>
              <li><Link href={`/${locale}/book`}>{l('book')}</Link></li>
              <li><Link href={`/${locale}/contact`}>{l('contact')}</Link></li>
              <li><Link href={`/${locale}/credits`}>{l('credits')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{l('visit')}</h4>
            <ul>
              <li><a href="tel:+20200000000" dir="ltr">+20 2 0000 0000</a></li>
              <li><a href="mailto:hello@example.com">hello@example.com</a></li>
              <li>{l('address')}</li>
              <li>{l('hours')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© 2026 Lumen Salon</span>
          <span>{locale === 'ar' ? 'قالب من صنع أحمد حسين' : 'Template by Ahmed Hussien'}</span>
        </div>
      </div>
    </footer>
  );
}
