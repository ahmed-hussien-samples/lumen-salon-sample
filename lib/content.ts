import type { Bi } from './i18n';

export type Service = {
  slug: string;
  name: Bi;
  blurb: Bi;
  price: string;
  duration: Bi;
  includes: Bi[];
  detail: Bi;
  image: string;
};

export const services: Service[] = [
  {
    slug: 'cut-and-finish',
    name: { en: 'Cut and finish', ar: 'قص وتصفيف' },
    blurb: { en: 'A shape that works on a Tuesday morning, not just in the chair.', ar: 'قصة تظبط في أي يوم، مش في الصالون بس.' },
    price: 'EGP 650',
    duration: { en: '60 min', ar: '٦٠ دقيقة' },
    includes: [
      { en: 'Consultation and dry-cut check', ar: 'استشارة وقص على الناشف' },
      { en: 'Wash with scalp massage', ar: 'غسيل مع مساج للفروة' },
      { en: 'Blow-dry and finish', ar: 'سيشوار وتصفيف' },
    ],
    detail: {
      en: 'We cut dry first so you see the shape before the water changes it, then refine on wet hair. You leave knowing how to keep it: two minutes with a round brush, not twenty.',
      ar: 'بنقص على الناشف الأول عشان تشوف الشكل قبل ما الماية تغيّره، وبعدين نضبط على الشعر المبلول. وتخرج عارف تحافظ عليه: دقيقتين بالفرشاة، مش عشرين.',
    },
    image: '/img/s1.jpg',
  },
  {
    slug: 'colour',
    name: { en: 'Colour', ar: 'صبغة' },
    blurb: { en: 'Grey coverage or a full change, mixed for your hair, not a chart.', ar: 'تغطية شيب أو تغيير كامل، مخلوط لشعرك مش لكتالوج.' },
    price: 'from EGP 1,200',
    duration: { en: '2 to 3 hours', ar: '٢ لـ ٣ ساعات' },
    includes: [
      { en: 'Patch test 48 hours before', ar: 'اختبار حساسية قبلها ٤٨ ساعة' },
      { en: 'Colour and toner', ar: 'صبغة وتونر' },
      { en: 'Take-home care note', ar: 'ورقة عناية للبيت' },
    ],
    detail: {
      en: 'We test every new client 48 hours before the appointment. If you are covering grey, we match the root to the ends rather than painting one flat colour over both.',
      ar: 'بنعمل اختبار لكل عميل جديد قبل الميعاد بـ ٤٨ ساعة. ولو بتغطي شيب، بنطابق الجذور مع الأطراف بدل ما ندهن لون واحد على الاتنين.',
    },
    image: '/img/hair1.jpg',
  },
  {
    slug: 'balayage',
    name: { en: 'Balayage and lightening', ar: 'بالياج وتفتيح' },
    blurb: { en: 'Hand-painted light, grown out on purpose.', ar: 'تفتيح بالفرشاة، مصمم يطلع حلو وهو بيطول.' },
    price: 'from EGP 2,400',
    duration: { en: '3 to 4 hours', ar: '٣ لـ ٤ ساعات' },
    includes: [
      { en: 'Strand test before we start', ar: 'اختبار خصلة قبل ما نبدأ' },
      { en: 'Bond builder in the mix', ar: 'بوند بيلدر في الخلطة' },
      { en: 'Toner and gloss', ar: 'تونر وجلوس' },
    ],
    detail: {
      en: 'Two or three sessions, never one. We would rather take your hair to a soft level over six weeks than to a broken blonde in an afternoon.',
      ar: 'جلستين أو تلاتة، مش جلسة واحدة. بنفضّل نوصل شعرك لدرجة ناعمة على ٦ أسابيع بدل بلوند مكسور في يوم.',
    },
    image: '/img/hair2.jpg',
  },
  {
    slug: 'keratin-and-smoothing',
    name: { en: 'Keratin and smoothing', ar: 'كيراتين وفرد' },
    blurb: { en: 'For humidity, not for a permanent straight line.', ar: 'للرطوبة، مش لشعر مفرود على طول.' },
    price: 'from EGP 2,800',
    duration: { en: '3 hours', ar: '٣ ساعات' },
    includes: [
      { en: 'Formaldehyde-free formula', ar: 'تركيبة بدون فورمالدهيد' },
      { en: 'Porosity check first', ar: 'فحص مسامية الأول' },
      { en: 'Six-week follow-up', ar: 'متابعة بعد ٦ أسابيع' },
    ],
    detail: {
      en: 'We only book this on hair that can take it. If yours has been lightened twice this year, we will say no and suggest a gloss instead.',
      ar: 'بنعمل الخدمة دي بس على شعر يستحملها. لو شعرك اتفتّح مرتين السنة دي، هنقولك لأ ونقترح جلوس بدالها.',
    },
    image: '/img/s6.jpg',
  },
  {
    slug: 'bridal',
    name: { en: 'Bridal and occasion', ar: 'عروس ومناسبات' },
    blurb: { en: 'A trial, a plan, and someone with you on the day.', ar: 'تجربة، وخطة، وحد معاك يوم الفرح.' },
    price: 'from EGP 4,500',
    duration: { en: 'Trial plus the day', ar: 'تجربة ويوم المناسبة' },
    includes: [
      { en: 'Two-hour trial, photographs kept', ar: 'تجربة ساعتين، والصور بتتحفظ' },
      { en: 'Stylist on site or in salon', ar: 'ستايلست في المكان أو الصالون' },
      { en: 'Touch-up kit', ar: 'شنطة تظبيط' },
    ],
    detail: {
      en: 'The trial is the work: we photograph three versions and you pick one. On the day nobody improvises.',
      ar: 'التجربة هي الشغل: بنصوّر تلات نسخ وانت تختار واحدة. ويوم المناسبة محدش بيعمل حاجة من دماغه.',
    },
    image: '/img/p2.jpg',
  },
  {
    slug: 'blow-dry',
    name: { en: 'Blow-dry', ar: 'سيشوار' },
    blurb: { en: 'Forty minutes, no appointment needed before noon.', ar: '٤٠ دقيقة، من غير ميعاد قبل الضهر.' },
    price: 'EGP 380',
    duration: { en: '40 min', ar: '٤٠ دقيقة' },
    includes: [
      { en: 'Wash included', ar: 'الغسيل شامل' },
      { en: 'Smooth or waves', ar: 'ناعم أو موجات' },
      { en: 'Walk-in before 12:00', ar: 'من غير ميعاد قبل ١٢:٠٠' },
    ],
    detail: {
      en: 'The only service you can walk into. After noon the chairs are booked, so call first.',
      ar: 'الخدمة الوحيدة اللي تقدر تدخلها من غير ميعاد. بعد الضهر الكراسي محجوزة، فكلمنا الأول.',
    },
    image: '/img/s5.jpg',
  },
];

export const team: { name: string; role: Bi; years: string; line: Bi; image: string; speciality: Bi }[] = [
  {
    name: 'Salma Nabil',
    role: { en: 'Founder, colourist', ar: 'المؤسسة، خبيرة صبغة' },
    years: '14',
    line: { en: 'Opened Lumen in 2016 after ten years in other people\'s salons. Still does every balayage consultation herself.', ar: 'فتحت لومين سنة ٢٠١٦ بعد عشر سنين في صالونات غيرها. ولسه بتعمل كل استشارة بالياج بنفسها.' },
    image: '/img/t1.jpg',
    speciality: { en: 'Balayage, colour correction', ar: 'بالياج، تصحيح لون' },
  },
  {
    name: 'Mariam Adel',
    role: { en: 'Senior stylist', ar: 'ستايلست أول' },
    years: '9',
    line: { en: 'Cuts curly hair dry, section by section, and will not let you leave with a shape that needs an hour of work.', ar: 'بتقص الشعر الكيرلي ناشف، بخشة بخشة، ومش هتسيبك تخرج بقصة محتاجة ساعة شغل.' },
    image: '/img/t2.jpg',
    speciality: { en: 'Curly cutting, short shapes', ar: 'قص كيرلي، قصات قصيرة' },
  },
  {
    name: 'Hana Fathy',
    role: { en: 'Colour technician', ar: 'فنية صبغة' },
    years: '7',
    line: { en: 'Mixes every bowl by hand and keeps notes on your formula so the next visit matches.', ar: 'بتخلط كل طبق بإيديها وبتحفظ تركيبتك عشان الزيارة الجاية تطلع زيها.' },
    image: '/img/t4.jpg',
    speciality: { en: 'Blondes, grey coverage', ar: 'بلوند، تغطية شيب' },
  },
  {
    name: 'Nour Tarek',
    role: { en: 'Stylist and bridal', ar: 'ستايلست وعروس' },
    years: '6',
    line: { en: 'Runs the bridal trials. Calm on the day, which is most of the job.', ar: 'مسؤولة تجارب العرايس. هادية يوم المناسبة، وده معظم الشغل.' },
    image: '/img/t3-face.jpg',
    speciality: { en: 'Bridal, occasion styling', ar: 'عروس، تصفيف مناسبات' },
  },
];

export const gallery = [
  { src: '/img/hero.jpg', caption: { en: 'The room, before opening', ar: 'الصالون قبل الفتح' } },
  { src: '/img/s3.jpg', caption: { en: 'The back chairs, photographed in winter light', ar: 'الكراسي الخلفية في نور الشتا' } },
  { src: '/img/p3.jpg', caption: { en: 'Combs, shears and the clipper we actually use', ar: 'أمشاط ومقصات والماكينة اللي بنستخدمها فعلًا' } },
  { src: '/img/p4.jpg', caption: { en: 'The colour chair, reupholstered this year', ar: 'كرسي الصبغة، اتجدّد السنة دي' } },
  { src: '/img/s2.jpg', caption: { en: 'Nail bar, next to the window', ar: 'بار الأظافر، جنب الشباك' } },
  { src: '/img/s5.jpg', caption: { en: 'The brush roll we keep for blow-dries', ar: 'شنطة الفرش اللي بنستخدمها في السيشوار' } },
];

export const hours = [
  { day: { en: 'Saturday to Wednesday', ar: 'السبت للأربع' }, time: { en: '10:00 - 20:00', ar: '١٠:٠٠ - ٢٠:٠٠' } },
  { day: { en: 'Thursday', ar: 'الخميس' }, time: { en: '10:00 - 22:00', ar: '١٠:٠٠ - ٢٢:٠٠' } },
  { day: { en: 'Friday', ar: 'الجمعة' }, time: { en: '14:00 - 22:00', ar: '١٤:٠٠ - ٢٢:٠٠' } },
];

export const reviews: { quote: Bi; name: string; detail: Bi }[] = [
  {
    quote: {
      en: 'I asked for less blonde and they talked me out of the thing I actually wanted, which was more blonde. Two years later I still go.',
      ar: 'طلبت بلوند أقل، وهم أقنعوني أسيب اللي كنت عايزاه فعلًا وهو بلوند أكتر. بعد سنتين لسه بروح.',
    },
    name: 'Dina S.',
    detail: { en: 'Colour, 2 years', ar: 'صبغة، سنتين' },
  },
  {
    quote: {
      en: 'First salon that cut my hair dry and asked what I do in the morning before deciding anything.',
      ar: 'أول صالون يقص شعري ناشف ويسألني بعمل إيه الصبح قبل ما يقرر أي حاجة.',
    },
    name: 'Yasmin K.',
    detail: { en: 'Cut and finish, 18 months', ar: 'قص وتصفيف، ١٨ شهر' },
  },
  {
    quote: {
      en: 'My bridal trial ran two hours and they photographed everything. On the day it took forty minutes and looked the same.',
      ar: 'تجربة العروسة خدت ساعتين وصوّروا كل حاجة. يوم الفرح خدت ٤٠ دقيقة وطلعت زيها.',
    },
    name: 'Menna A.',
    detail: { en: 'Bridal, 2025', ar: 'عروس، ٢٠٢٥' },
  },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'Do you take walk-ins?', ar: 'بتقبلوا من غير ميعاد؟' },
    a: { en: 'Blow-dries before noon, yes. Anything with colour or a cut needs an appointment, because those chairs are booked a week out.', ar: 'السيشوار قبل الضهر، أيوه. أي حاجة فيها صبغة أو قص محتاجة ميعاد، لأن الكراسي دي محجوزة قبلها بأسبوع.' },
  },
  {
    q: { en: 'Why a patch test?', ar: 'ليه اختبار الحساسية؟' },
    a: { en: 'Because a reaction to colour is serious and preventable. It takes two minutes, 48 hours before your first appointment, and it is free.', ar: 'لأن الحساسية من الصبغة حاجة خطيرة وينفع نمنعها. بتاخد دقيقتين، قبل أول ميعاد بـ ٤٨ ساعة، ومجانية.' },
  },
  {
    q: { en: 'Can I bring a photo?', ar: 'أقدر أجيب صورة؟' },
    a: { en: 'Bring three. We will tell you which one your hair can reach in one session, which needs two, and which needs a different cut first.', ar: 'هات تلات صور. هنقولك أنهي واحدة شعرك يوصلها في جلسة، وأنهي محتاجة اتنين، وأنهي محتاجة قص مختلف الأول.' },
  },
  {
    q: { en: 'What if I do not like it?', ar: 'ولو معرفتش أحبه؟' },
    a: { en: 'Tell us within seven days and we fix it at no charge. If it still is not right, the service is refunded. We would rather redo it than have you say nothing.', ar: 'قوللنا في خلال ٧ أيام وهنظبطها من غير فلوس. ولو لسه مش مظبوطة، الخدمة بترجع. إحنا نعيدها أحسن من إنك تسكت.' },
  },
];

export const stats = [
  { value: '2016', label: { en: 'Opened in Zamalek', ar: 'افتتحنا في الزمالك' } },
  { value: '4', label: { en: 'Stylists, all employed', ar: 'ستايلست، كلهم موظفين' } },
  { value: '1', label: { en: 'Colour chair at a time', ar: 'كرسي صبغة في المرة' } },
  { value: '7', label: { en: 'Day fix guarantee', ar: 'أيام ضمان التظبيط' } },
];
