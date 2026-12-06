import type { Locale } from '@/lib/i18n';
import { hours } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap info-grid">
        <div>
          <p className="eyebrow">{ar ? 'زورنا' : 'Visit'}</p>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', marginBlock: '0.5rem 1rem' }}>
            {ar ? '١٨ شارع تجريبي، الزمالك' : '18 Sample Street, Zamalek'}
          </h2>
          <p className="muted" style={{ maxWidth: '44ch' }}>
            {ar
              ? 'الدور التاني فوق المخبز، فيه أسانسير. أقرب مترو: الزمالك، ٧ دقايق مشي.'
              : 'First floor above the bakery, there is a lift. Nearest metro: Zamalek, a seven-minute walk.'}
          </p>
          <ul className="hours" style={{ marginTop: '1.6rem' }}>
            {hours.map((row) => (
              <li key={row.day.en}>
                <span>{row.day[locale]}</span>
                <span dir="ltr">{row.time[locale]}</span>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: '1.2rem' }}>
            <a href="tel:+20200000000" dir="ltr">+20 2 0000 0000</a>
            <br />
            <a href="mailto:hello@example.com">hello@example.com</a>
          </p>
        </div>
        <div>
          <img src="/img/hero.jpg" alt="" style={{ borderRadius: 'var(--radius)', aspectRatio: '4 / 3', objectFit: 'cover' }} />
          <p className="small muted" style={{ marginTop: '0.7rem' }}>
            {ar
              ? 'الصورة من مكتبة مفتوحة الترخيص، مش الصالون الفعلي. (خريطة تجريبية)'
              : 'Openly licensed stock photo, not the actual salon. (Sample map stand-in.)'}
          </p>
        </div>
      </div>
    </section>
  );
}
