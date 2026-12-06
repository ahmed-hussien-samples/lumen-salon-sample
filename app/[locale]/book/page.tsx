import type { Locale } from '@/lib/i18n';
import { BookForm } from '@/components/BookForm';
import { hours } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap book-grid">
        <div>
          <p className="eyebrow">{ar ? 'الحجز' : 'Booking'}</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3rem)', marginBlock: '0.5rem 1rem' }}>
            {ar ? 'ابعت طلب، وبنأكد بالتليفون' : 'Send a request, we confirm by phone'}
          </h2>
          <p className="muted" style={{ maxWidth: '46ch', marginBottom: '1.6rem' }}>
            {ar
              ? 'بنرد في نفس اليوم. لو محتاج ميعاد النهاردة، كلمنا أحسن من الفورم.'
              : 'We reply the same day. If you need something today, call rather than using the form.'}
          </p>
          <ul className="list" style={{ marginBottom: '1.8rem' }}>
            <li>{ar ? 'استشارة مجانية قبل أي صبغة' : 'A free consultation before any colour'}</li>
            <li>{ar ? 'اختبار حساسية مجاني قبلها ٤٨ ساعة' : 'Free patch test 48 hours ahead'}</li>
            <li>{ar ? '٧ أيام تظبيط من غير فلوس' : 'Seven-day fix guarantee'}</li>
            <li>{ar ? 'إلغاء من غير رسوم قبل ٢٤ ساعة' : 'Free cancellation up to 24 hours before'}</li>
          </ul>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.7rem' }}>{ar ? 'المواعيد' : 'Opening hours'}</h3>
          <ul className="hours">
            {hours.map((row) => (
              <li key={row.day.en}>
                <span>{row.day[locale]}</span>
                <span dir="ltr">{row.time[locale]}</span>
              </li>
            ))}
          </ul>
          <p className="small muted" style={{ marginTop: '1rem' }}>
            <a href="tel:+20200000000" dir="ltr">+20 2 0000 0000</a>
          </p>
        </div>
        <BookForm locale={locale} />
      </div>
    </section>
  );
}
