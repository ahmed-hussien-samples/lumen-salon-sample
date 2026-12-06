import type { Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

const items = [
  'Lumen Salon is a sample template, not a real salon.',
  'Stylists, prices, opening hours and reviews are fictional.',
  'Photographs are used under the Pexels and Unsplash licences.',
  'Typefaces: Fraunces, Outfit and Cairo, licensed under the SIL Open Font License.',
  'Built with Next.js and React. No tracking, no analytics, no cookies beyond the theme and language choice.',
];

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="eyebrow">{ar ? 'التراخيص' : 'Credits'}</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBlock: '0.5rem 1.2rem' }}>
          {ar ? 'إيه الحقيقي هنا، وإيه لأ' : 'What is real here, and what is not'}
        </h2>
        <ul className="list">
          {(ar
            ? [
                'لومين صالون قالب تجريبي، مش صالون حقيقي.',
                'الستايلستز والأسعار والمواعيد والمراجعات خيالية.',
                'الصور مستخدمة بترخيص Pexels و Unsplash.',
                'الخطوط: Fraunces و Outfit و Cairo بترخيص SIL Open Font.',
                'مبني بـ Next.js و React. مفيش تتبع ولا تحليلات ولا كوكيز غير اختيار الثيم واللغة.',
              ]
            : items
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="small muted" style={{ marginTop: '1.4rem' }}>
          {ar
            ? 'القالب من صنع أحمد حسين. نسخة باسمك بتاخد ألوان وخطوط وصور خاصة بيها.'
            : 'Template by Ahmed Hussien. A version for your own salon gets its own palette, type and photography.'}
        </p>
      </div>
    </section>
  );
}
