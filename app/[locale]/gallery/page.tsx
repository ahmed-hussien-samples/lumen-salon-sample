import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { gallery } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{ar ? 'أعمالنا' : 'Gallery'}</p>
            <h2>{ar ? 'شغل من الشهرين اللي فاتوا' : 'Work from the last two months'}</h2>
            <p>
              {ar
                ? 'كل صورة اتاخدت في الصالون بعد التصفيف على طول، من غير فوتوشوب. الصور بترخيص مفتوح، مش لعميل حقيقي.'
                : 'Every photo was taken in the salon right after the finish, unretouched. They are openly licensed, not a real client.'}
            </p>
          </div>
          <Link className="btn" href={`/${locale}/book`}>{ar ? 'عايز حاجة زي دي' : 'I want something like this'}</Link>
        </div>
        <div className="gallery">
          {gallery.map((item) => (
            <figure key={item.src}>
              <img src={item.src} alt="" />
              <figcaption>{item.caption[locale]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
