import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { team } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{ar ? 'الفريق' : 'Team'}</p>
            <h2>{ar ? 'أربعة، وكلهم هنا' : 'Four people, all of them here'}</h2>
            <p>
              {ar
                ? 'محدش بيأجر كرسي في لومين. كل واحد موظف، وبياخد وقته في كل عميل، عشان كده بنحجز ميعاد واحد لكل ستايلست في نفس الوقت.'
                : 'Nobody rents a chair at Lumen. Everyone is employed, takes their time with each client, and that is why we book one client per stylist at a time.'}
            </p>
          </div>
          <Link className="btn" href={`/${locale}/book`}>{ar ? 'احجز مع حد منهم' : 'Book with one of them'}</Link>
        </div>
        <div className="team">
          {team.map((person) => (
            <article key={person.name} className="person">
              <img src={person.image} alt="" />
              <div>
                <h3>{person.name}</h3>
                <p className="role">{person.role[locale]}</p>
                <p>{person.line[locale]}</p>
                <p className="spec">
                  {person.speciality[locale]} · {person.years} {ar ? 'سنة خبرة' : 'years'}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
