import Link from 'next/link';
import type { Bi, Locale } from '@/lib/i18n';
import { gallery, reviews, services, stats, team } from '@/lib/content';

const processSteps: { t: Bi; d: Bi }[] = [
    { t: { en: 'Patch test, 48 hours before', ar: 'اختبار حساسية قبلها ٤٨ ساعة' }, d: { en: 'Two minutes at the desk. No test, no colour: that is the only rule we do not bend.', ar: 'دقيقتين على الاستقبال. مفيش اختبار، مفيش صبغة: ده القانون الوحيد اللي مش بنكسره.' } },
    { t: { en: 'Fifteen minutes of consultation', ar: 'ربع ساعة استشارة' }, d: { en: 'We look at your hair dry, in daylight, and agree on one outcome before anything is mixed.', ar: 'بنبص على شعرك ناشف، في النور الطبيعي، ونتفق على نتيجة واحدة قبل ما نخلط أي حاجة.' } },
    { t: { en: 'Seven days to change your mind', ar: '٧ أيام تغيّر رأيك' }, d: { en: 'Tell us within a week and we adjust it, no charge. If it still is not right, the service is refunded.', ar: 'قوللنا في خلال أسبوع وهنظبطها من غير فلوس. ولو لسه مش مظبوطة، الخدمة بترجع.' } },
];

const copy = {
  eyebrow: { en: 'Zamalek · since 2016', ar: 'الزمالك · من ٢٠١٦' },
  h1a: { en: 'Hair that still looks right', ar: 'شعر يفضل حلو' },
  h1b: { en: 'on the third day', ar: 'تاني وتالت يوم' },
  lead: {
    en: 'Four chairs, four stylists, no rush. We cut dry, we test colour 48 hours ahead, and if you do not like it within a week we fix it for free.',
    ar: 'أربع كراسي، أربع ستايلستز، ومن غير استعجال. بنقص ناشف، وبنختبر الصبغة قبلها ٤٨ ساعة، ولو مش عاجبك في خلال أسبوع بنظبطها مجاناً.',
  },
  cta: { en: 'Book an appointment', ar: 'احجز ميعاد' },
  cta2: { en: 'See the price list', ar: 'شوف الأسعار' },
  note: { en: 'Walk-in blow-dries before noon', ar: 'سيشوار من غير ميعاد قبل الضهر' },
  cardTitle: { en: 'Next free colour slot', ar: 'أقرب ميعاد صبغة' },
  cardBody: { en: 'Thursday 6:30 pm with Hana', ar: 'الخميس ٦:٣٠ م مع هناء' },
  menuTitle: { en: 'The price list', ar: 'قائمة الأسعار' },
  menuLead: {
    en: 'Prices are final, including the wash and the finish. A colour consultation is free and takes fifteen minutes.',
    ar: 'الأسعار نهائية، شاملة الغسيل والتصفيف. استشارة الصبغة مجانية وبتاخد ربع ساعة.',
  },
  allServices: { en: 'All services', ar: 'كل الخدمات' },
  processTitle: { en: 'How a colour appointment runs', ar: 'ميعاد الصبغة بيمشي إزاي' },
  galleryTitle: { en: 'Recent work', ar: 'شغل قريب' },
  galleryLead: { en: 'Photographed in the salon, unretouched, on the day.', ar: 'مصوّر في الصالون، من غير تعديل، في نفس اليوم.' },
  teamTitle: { en: 'Who will be holding the scissors', ar: 'مين هيمسك المقص' },
  teamLead: { en: 'All four are employed here. Nobody rents a chair, so nobody is upselling you a treatment they do not believe in.', ar: 'الأربعة موظفين هنا. محدش بيأجر كرسي، فمحدش بيبيعلك علاج مش مقتنع بيه.' },
  teamCta: { en: 'Meet the team', ar: 'اعرف الفريق' },
  ctaTitle: { en: 'Bring three photos. We will tell you which one is possible.', ar: 'هات تلات صور. هنقولك أنهي واحدة ممكنة.' },
  ctaLead: { en: 'A consultation is free, whether or not you book the appointment afterwards.', ar: 'الاستشارة مجانية، سواء حجزت بعدها أو لأ.' },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const l = (key: keyof typeof copy) => copy[key][locale];
  const process = processSteps;

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{l('eyebrow')}</p>
            <h1>
              {l('h1a')} <em>{l('h1b')}</em>
            </h1>
            <p className="lead">{l('lead')}</p>
            <div className="hero-actions">
              <Link className="btn" href={`/${locale}/book`}>{l('cta')}</Link>
              <Link className="btn btn--line" href={`/${locale}/services`}>{l('cta2')}</Link>
              <span className="hero-note">{l('note')}</span>
            </div>
          </div>
          <div className="hero-media">
            <img src="/img/hero.jpg" alt="" />
            <div className="hero-card">
              <h4>{l('cardTitle')}</h4>
              <p><strong>{l('cardBody')}</strong></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="stats">
            {stats.map((stat) => (
              <div key={stat.value} className="stat">
                <strong dir="ltr">{stat.value}</strong>
                <span>{stat.label[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">{locale === 'ar' ? 'الخدمات' : 'Services'}</p>
              <h2>{l('menuTitle')}</h2>
              <p>{l('menuLead')}</p>
            </div>
            <Link className="btn btn--line" href={`/${locale}/services`}>{l('allServices')}</Link>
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

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">{locale === 'ar' ? 'قبل الحجز' : 'Before you book'}</p>
              <h2>{l('processTitle')}</h2>
            </div>
          </div>
          <div className="cards">
            {process.map((step, index) => (
              <article key={step.t.en} className="card">
                <div className="card-body">
                  <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.t[locale]}</h3>
                  <p>{step.d[locale]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">{locale === 'ar' ? 'أعمالنا' : 'Gallery'}</p>
              <h2>{l('galleryTitle')}</h2>
              <p>{l('galleryLead')}</p>
            </div>
            <Link className="btn btn--line" href={`/${locale}/gallery`}>{locale === 'ar' ? 'كل الأعمال' : 'Full gallery'}</Link>
          </div>
          <div className="gallery">
            {gallery.slice(0, 3).map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt="" />
                <figcaption>{item.caption[locale]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">{locale === 'ar' ? 'الفريق' : 'Team'}</p>
              <h2>{l('teamTitle')}</h2>
              <p>{l('teamLead')}</p>
            </div>
            <Link className="btn btn--line" href={`/${locale}/team`}>{l('teamCta')}</Link>
          </div>
          <div className="team">
            {team.slice(0, 2).map((person) => (
              <article key={person.name} className="person">
                <img src={person.image} alt="" />
                <div>
                  <h3>{person.name}</h3>
                  <p className="role">{person.role[locale]}</p>
                  <p>{person.line[locale]}</p>
                  <p className="spec">{person.speciality[locale]} · {person.years} {locale === 'ar' ? 'سنة' : 'years'}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--plum">
        <div className="wrap quote-lead">
          <blockquote>
            {reviews[0].quote[locale]}
            <footer>{reviews[0].name} · {reviews[0].detail[locale]}</footer>
          </blockquote>
          <div className="mini-quotes">
            {reviews.slice(1).map((review) => (
              <div key={review.name}>
                <p>{review.quote[locale]}</p>
                <span>{review.name} · {review.detail[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>{l('ctaTitle')}</h2>
              <p>{l('ctaLead')}</p>
            </div>
            <Link className="btn" href={`/${locale}/book`}>{l('cta')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
