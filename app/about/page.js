// app/about/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'درباره ما | تخصص در قالکاری، آنالیز فلزات گرانبها و PGMs | AurixMetals',
  description:
    'آشنایی با AurixMetals — تیم متخصص قالکاری طلا، آنالیز عیار با Fire Assay، فرآوری فلزات گرانبها و تخصص ویژه در رودیوم و ایریدیوم. از سال ۱۳۹۱ در خدمت صنعت طلا و جواهر ایران.',
  keywords: [
    'درباره AurixMetals',
    'اوریکس متالز',
    'قالکاری',
    'آنالیز فلزات گرانبها',
    'Fire Assay',
    'فرآوری رودیوم',
    'فرآوری ایریدیوم',
    'تخصص PGMs',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/about',
  },
  openGraph: {
    title: 'درباره ما | AurixMetals',
    description:
      'تیم متخصص قالکاری، آنالیز فلزات گرانبها و فرآوری PGMs — با تخصص ویژه در رودیوم و ایریدیوم.',
    url: 'https://aurixmetals.ir/about',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/about-team.jpg',
        width: 1200,
        height: 630,
        alt: 'تیم AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function About() {
  const specialties = [
    {
      icon: '⚒️',
      title: 'قالکاری تخصصی',
      desc: 'بازیابی طلا از خاک، براده، لجن و ضایعات با راندمان ۹۵-۹۹٪',
      link: '/qalkari',
    },
    {
      icon: '🔬',
      title: 'آنالیز Fire Assay',
      desc: 'دقیق‌ترین روش عیارسنجی طلا، نقره و فلزات گرانبها',
      link: '/services/fire-assay',
    },
    {
      icon: '💠',
      title: 'فلزات گروه پلاتین (PGMs)',
      desc: 'فرآوری تخصصی پلاتین، پالادیوم، رودیوم و ایریدیوم',
      link: '/services/platinum-group',
    },
    {
      icon: '♻️',
      title: 'بازیافت ضایعات الکترونیکی',
      desc: 'استحصال طلا و PGMs از بردها و قطعات الکترونیکی',
      link: '/services/e-waste-recycling',
    },
  ];

  const values = [
    { icon: '👁️', title: 'شفافیت کامل', desc: 'حضور صاحب بار در مراحل کلیدی و گزارش‌دهی دقیق' },
    { icon: '🧾', title: 'نمونه شاهد', desc: 'نگهداری نمونه برای بررسی مجدد و حل اختلاف' },
    { icon: '🌿', title: 'تعهد زیست‌محیطی', desc: 'فرآیندهای کم‌آلاینده و مدیریت صحیح پساب' },
    { icon: '🎯', title: 'دقت و کیفیت', desc: 'استانداردهای بین‌المللی و خلوص تضمین‌شده' },
    { icon: '🤝', title: 'مشاوره تخصصی', desc: 'همراهی در تمام مراحل از آنالیز تا تحویل' },
    { icon: '🔐', title: 'امنیت و محرمانگی', desc: 'حفظ اطلاعات و محرمانگی بار مشتریان' },
  ];

  return (
    <>
      {/* ===== JSON-LD: AboutPage + Organization + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'AboutPage',
                '@id': 'https://aurixmetals.ir/about#aboutpage',
                name: 'درباره AurixMetals',
                description:
                  'آشنایی با تیم متخصص AurixMetals در زمینه قالکاری طلا، آنالیز عیار، Fire Assay و فرآوری فلزات گرانبها.',
                url: 'https://aurixmetals.ir/about',
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'Organization',
                  '@id': 'https://aurixmetals.ir/#organization',
                  name: 'AurixMetals',
                  alternateName: 'اوریکس متالز',
                  url: 'https://aurixmetals.ir',
                  logo: 'https://aurixmetals.ir/images/logo.png',
                  foundingDate: '2012',
                  description:
                    'خدمات تخصصی قالکاری طلا، آنالیز فلزات گرانبها با روش Fire Assay، فرآوری فلزات گروه پلاتین (PGMs) و بازیافت ضایعات الکترونیکی.',
                  telephone: '+98-9120336514',
                  email: 'info@aurixmetals.com',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress:
                      'تهران، بزرگراه خلیج فارس، نرسیده به فرودگاه امام خمینی، خروجی رباط کریم و هن‌آباد، علی‌آباد، خیابان کوثر، کارخانه AurixMetals',
                    addressLocality: 'تهران',
                    addressRegion: 'تهران',
                    addressCountry: 'IR',
                  },
                  knowsAbout: [
                    'قالکاری',
                    'آنالیز Fire Assay',
                    'فرآوری طلا',
                    'فرآوری نقره',
                    'فرآوری پلاتین',
                    'فرآوری پالادیوم',
                    'فرآوری رودیوم',
                    'فرآوری ایریدیوم',
                    'فلزات گروه پلاتین (PGMs)',
                    'بازیافت ضایعات الکترونیکی',
                  ],
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'خانه',
                    item: 'https://aurixmetals.ir',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'درباره ما',
                    item: 'https://aurixmetals.ir/about',
                  },
                ],
              },
            ],
          }),
        }}
      />

      {/* ===== هیرو ===== */}
    <section className={styles.hero}>
  <Image
    src="/images/about-team.jpg"
    alt="تیم متخصص AurixMetals — درباره ما"
    fill
    priority
    sizes="100vw"
    className={styles.heroImage}
    style={{ objectFit: 'cover', objectPosition: 'center' }}
  />
  <div className={styles.heroOverlay} />
  <div className={styles.heroContent}>
    <nav className={styles.breadcrumb} aria-label="breadcrumb">
      <Link href="/">خانه</Link>
      <span>/</span>
      <span>درباره ما</span>
    </nav>
    <h1 className={styles.heroTitle}>درباره AurixMetals</h1>
    <p className={styles.heroSub}>
      از سال ۱۳۹۱ در خدمت صنعت طلا و جواهر ایران — با تخصص ویژه در
      قالکاری، آنالیز Fire Assay و فرآوری فلزات گروه پلاتین
    </p>
  </div>
</section>

      <div className={styles.container}>
        {/* ===== معرفی ===== */}
        <section className={styles.introSection}>
          <div className={styles.introGrid}>
            <div className={styles.introImage}>
              <Image
                src="/images/about-team.jpg"
                alt="تیم متخصص AurixMetals"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
            </div>
            <div className={styles.introText}>
              <h2 className={styles.sectionTitle}>ما که هستیم؟</h2>
              <div className={styles.goldDivider} />
              <p>
                <strong>AurixMetals (اوریکس متالز)</strong> در سال ۱۳۹۱ با هدف
                ارائه خدمات حرفه‌ای در زمینه قالکاری و بازیافت فلزات گرانبها
                تأسیس شد. تیم ما متشکل از کارشناسان مجرب شیمی و متالورژی است که
                با استفاده از کوره‌های مدرن و مواد شیمیایی باکیفیت، بهترین
                بازدهی را برای مشتریان خود فراهم می‌کنند.
              </p>
              <p>
                ما با افتخار می‌توانیم ادعا کنیم که نه تنها آنالیز ارائه
                می‌دهیم، بلکه <strong>فلز خالص را در کف دست شما قرار می‌دهیم</strong>.
                تا امروز موفق به بازیابی بیش از ۱۰۰۰ کیلوگرم طلا و نقره از
                ضایعات صنعتی شده‌ایم و رضایت ۱۰۰٪ مشتریان را کسب کرده‌ایم.
              </p>
              <div className={styles.stats}>
                <div className={styles.statBox}>
                  <p className={styles.statNumber}>۱۰۰۰+</p>
                  <p className={styles.statLabel}>کیلوگرم طلا و نقره</p>
                </div>
                <div className={styles.statBox}>
                  <p className={styles.statNumber}>٪۱۰۰</p>
                  <p className={styles.statLabel}>رضایت مشتریان</p>
                </div>
                <div className={styles.statBox}>
                  <p className={styles.statNumber}>۱۴+</p>
                  <p className={styles.statLabel}>سال تجربه</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== تخصص‌ها ===== */}
        <section className={styles.specialtiesSection}>
          <h2 className={styles.sectionTitleCenter}>تخصص‌های ما</h2>
          <div className={styles.goldDivider} />
          <p className={styles.sectionSub}>
            از قالکاری سنتی تا فرآوری پیشرفته فلزات گروه پلاتین — هر آنچه در
            صنعت فلزات گرانبها نیاز دارید
          </p>
          <div className={styles.specialtyGrid}>
            {specialties.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.specialtyCard}
              >
                <span className={styles.specialtyIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.specialtyLink}>مشاهده خدمات ←</span>
              </Link>
            ))}
          </div>
          <div className={styles.pgmHighlight}>
            <Link href="/services/platinum" className={styles.inlineLink}>
  پلاتین (Platinum)
</Link>
            <h3>⭐ تخصص ویژه: پالادیوم ، رودیوم و ایریدیوم</h3>
            <p>
  AurixMetals در فرآوری{' '}
   <Link href="/services/palladium" className={styles.inlineLink}>
  پالادیوم (Palladium)
</Link>،{' '}
  <Link href="/services/rhodium" className={styles.inlineLink}>
    رودیوم (Rhodium)
  </Link>{' '}
  و{' '}
  <Link href="/services/iridium" className={styles.inlineLink}>
    ایریدیوم (Iridium)
  </Link>{' '}
 
  — سه فلز از سخت‌ترین فلزات گروه پلاتین برای استحصال — تخصص ویژه دارد.

</p>
            <p>
               اگر بار حاوی این
              فلزات ارزشمند دارید،{' '}
              <Link href="/services/platinum-group" className={styles.inlineLink}>
                صفحه فرآوری PGMs
              </Link>{' '}
              را مطالعه کنید یا با ما تماس بگیرید.
            </p>
          </div>
        </section>

        {/* ===== ارزش‌ها ===== */}
        <section className={styles.valuesSection}>
          <h2 className={styles.sectionTitleCenter}>ارزش‌های ما</h2>
          <div className={styles.goldDivider} />
          <div className={styles.valuesGrid}>
            {values.map((item) => (
              <div key={item.title} className={styles.valueCard}>
                <span className={styles.valueIcon}>{item.icon}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== شعار ===== */}
        <section className={styles.sloganSection}>
          <div className={styles.sloganCard}>
            <p className={styles.sloganText}>
              ✨ ما آنالیز نمی‌کنیم، فلز را می‌گذاریم کف دست شما! 🪙
            </p>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <h2>آماده همکاری با AurixMetals هستید؟</h2>
            <p>
              برای مشاوره رایگان، آنالیز بار یا هر سوالی درباره خدمات ما، با
              ما تماس بگیرید.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.primaryCta}>
                تماس با ما
              </Link>
              <Link href="/cooperation" className={styles.secondaryCta}>
                همکاری با ما
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}