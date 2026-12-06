import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { services } from '@/lib/content';

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const ar = locale === 'ar';

  return (
    <>
      <section className="wrap detail-hero">
        <div>
          <Link className="back" href={`/${locale}/services`}>{ar ? 'كل الخدمات' : 'All services'}</Link>
          <h1>{service.name[locale]}</h1>
          <p className="lead muted" style={{ maxWidth: '46ch' }}>{service.detail[locale]}</p>
          <dl className="facts">
            <div>
              <dt>{ar ? 'السعر' : 'Price'}</dt>
              <dd dir="ltr">{service.price}</dd>
            </div>
            <div>
              <dt>{ar ? 'المدة' : 'Time'}</dt>
              <dd>{service.duration[locale]}</dd>
            </div>
            <div>
              <dt>{ar ? 'الحجز' : 'Booking'}</dt>
              <dd>{service.slug === 'blow-dry' ? (ar ? 'من غير ميعاد' : 'Walk-in') : (ar ? 'بميعاد' : 'By appointment')}</dd>
            </div>
          </dl>
          <ul className="list" style={{ marginBottom: '1.6rem' }}>
            {service.includes.map((item) => (
              <li key={item.en}>{item[locale]}</li>
            ))}
          </ul>
          <Link className="btn" href={`/${locale}/book`}>{ar ? 'احجز الخدمة' : 'Book this'}</Link>
        </div>
        <img src={service.image} alt="" />
      </section>

      <section className="section section--sage">
        <div className="wrap">
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.2rem' }}>{ar ? 'خدمات تانية' : 'Also on the list'}</h2>
          <div className="cards">
            {services.filter((item) => item.slug !== service.slug).slice(0, 3).map((item) => (
              <Link key={item.slug} className="card" href={`/${locale}/services/${item.slug}`}>
                <img src={item.image} alt="" />
                <div className="card-body">
                  <h3>{item.name[locale]}</h3>
                  <p>{item.blurb[locale]}</p>
                  <div className="card-foot">
                    <span dir="ltr">{item.price}</span>
                    <span className="muted">{item.duration[locale]}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
