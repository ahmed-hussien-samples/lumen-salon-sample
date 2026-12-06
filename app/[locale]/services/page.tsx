import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { faqs, services } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head" style={{ marginBottom: '2rem' }}>
            <div>
              <p className="eyebrow">{ar ? 'الخدمات' : 'Services'}</p>
              <h2>{ar ? 'كل خدمة، ووقتها، وسعرها' : 'Every service, its length, its price'}</h2>
              <p>
                {ar
                  ? 'السعر النهائي شامل الغسيل والتصفيف. مفيش إضافات على الفاتورة بعد ما تقعد على الكرسي.'
                  : 'The price includes the wash and the finish. Nothing gets added to the bill after you sit down.'}
              </p>
            </div>
          </div>
          <div className="menu">
            {services.map((service) => (
              <Link key={service.slug} className="menu-row" href={`/${locale}/services/${service.slug}`}>
                <div>
                  <div className="menu-name">{service.name[locale]}</div>
                  <div className="menu-blurb">{service.blurb[locale]}</div>
                </div>
                <div className="menu-meta">
                  <span className="menu-price" dir="ltr">{service.price}</span>
                  <span className="menu-time">{service.duration[locale]}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="wrap narrow">
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{ar ? 'أسئلة بتتكرر' : 'Questions we get weekly'}</h2>
          {faqs.map((faq) => (
            <details key={faq.q.en} className="faq">
              <summary>{faq.q[locale]}</summary>
              <p>{faq.a[locale]}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
