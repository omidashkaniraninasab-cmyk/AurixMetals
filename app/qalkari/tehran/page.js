// app/qalkari/tehran/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './tehran.module.css';

export const metadata = {
  title: 'قالکاری در تهران | خدمات تخصصی قالکاری طلا در AurixMetals',
  description:
    'خدمات تخصصی قالکاری طلا در تهران با راندمان بازیابی ۹۵-۹۹٪ و شفافیت کامل. کارخانه AurixMetals در علی‌آباد، تهران — پذیرش بار از تمام مناطق تهران و شهرهای اطراف. تماس بگیرید.',
  keywords: [
    'قالکاری در تهران',
    'قالکاری طلا تهران',
    'کارگاه قالکاری تهران',
    'قالکاری علی آباد',
    'خدمات قالکاری تهران',
    'قالکاری تهران',
    'بازیافت طلا در تهران',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/qalkari/tehran',
  },
  openGraph: {
    title: 'قالکاری در تهران | خدمات تخصصی قالکاری طلا در AurixMetals',
    description:
      'خدمات تخصصی قالکاری طلا در تهران با راندمان بازیابی ۹۵-۹۹٪ و شفافیت کامل.',
    url: 'https://aurixmetals.ir/qalkari/tehran',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'قالکاری در تهران - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function TehranQalkariPage() {
  const faqs = [
    {
      q: 'قالکاری در تهران کجا انجام می‌شود؟',
      a: 'کارخانه AurixMetals در تهران، بزرگراه خلیج فارس، نرسیده به فرودگاه امام خمینی، خروجی رباط کریم وهن‌آباد، علی‌آباد، خیابان کوثر قرار دارد. پذیرش بار از تمام مناطق تهران و شهرهای اطراف انجام می‌شود.',
    },
    {
      q: 'آیا می‌توانم برای قالکاری حضوری مراجعه کنم؟',
      a: 'بله، شما می‌توانید برای تحویل بار، حضور در مراحل کلیدی مانند نمونه‌برداری و توزین، و تحویل نهایی به کارخانه مراجعه کنید. هماهنگی قبلی توصیه می‌شود.',
    },
    {
      q: 'آیا از شهرهای اطراف تهران هم بار پذیرش می‌شود؟',
      a: 'بله، علاوه بر تهران، از شهرهای اطراف مانند کرج، رباط کریم، اسلامشهر، شهریار و پرند نیز بار پذیرش می‌شود. برای هماهنگی ارسال بار با ما تماس بگیرید.',
    },
    {
      q: 'هزینه قالکاری در تهران چگونه محاسبه می‌شود؟',
      a: 'هزینه قالکاری بر اساس نوع بار، وزن و عیار تقریبی محاسبه می‌شود. پس از آنالیز اولیه، هزینه دقیق به شما اعلام می‌گردد. برای اطلاع از هزینه، با ما تماس بگیرید.',
    },
    {
      q: 'آیا امکان ارسال بار از طریق پست یا باربری وجود دارد؟',
      a: 'بله، برای مشتریانی که امکان مراجعه حضوری ندارند، امکان ارسال بار از طریق باربری معتبر وجود دارد. برای هماهنگی و اطلاع از شرایط، با ما تماس بگیرید.',
    },
    {
      q: 'ساعت کاری کارخانه قالکاری در تهران چگونه است؟',
      a: 'کارخانه AurixMetals شنبه تا چهارشنبه از ساعت ۸:۰۰ تا ۱۸:۰۰ و پنجشنبه از ۸:۰۰ تا ۱۴:۰۰ فعال است. برای مراجعه حضوری، هماهنگی قبلی توصیه می‌شود.',
    },
  ];

  const toc = [
    { id: 'why-tehran', label: 'چرا قالکاری در تهران؟' },
    { id: 'services', label: 'خدمات حضوری و آنلاین' },
    { id: 'location', label: 'مسیر دسترسی و آدرس' },
    { id: 'why-aurix', label: 'چرا AurixMetals در تهران؟' },
    { id: 'areas', label: 'مناطق تحت پوشش' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  return (
    <>
      {/* ===== JSON-LD: LocalBusiness + Service + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'LocalBusiness',
                '@id': 'https://aurixmetals.ir/#organization',
                name: 'AurixMetals',
                description:
                  'خدمات تخصصی قالکاری طلا، فرآوری فلزات گرانبها و آنالیز عیار با روش Fire Assay در تهران.',
                url: 'https://aurixmetals.ir',
                telephone: '+98-9120336514',
                email: 'info@aurixmetals.com',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress:
                    'تهران، بزرگراه خلیج فارس، نرسیده به فرودگاه امام خمینی، خروجی رباط کریم وهن‌آباد، علی‌آباد، خیابان کوثر، کارخانه AurixMetals',
                  addressLocality: 'تهران',
                  addressRegion: 'تهران',
                  addressCountry: 'IR',
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: '35.445480',
                  longitude: '51.180335',
                },
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: [
                      'Saturday',
                      'Sunday',
                      'Monday',
                      'Tuesday',
                      'Wednesday',
                    ],
                    opens: '08:00',
                    closes: '18:00',
                  },
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: 'Thursday',
                    opens: '08:00',
                    closes: '14:00',
                  },
                ],
                priceRange: '$$',
                areaServed: [
                  { '@type': 'City', name: 'تهران' },
                  { '@type': 'City', name: 'کرج' },
                  { '@type': 'City', name: 'رباط کریم' },
                  { '@type': 'City', name: 'اسلامشهر' },
                  { '@type': 'City', name: 'شهریار' },
                  { '@type': 'City', name: 'پرند' },
                ],
              },
              {
                '@type': 'Service',
                '@id': 'https://aurixmetals.ir/qalkari/tehran#service',
                name: 'قالکاری در تهران',
                serviceType: 'قالکاری',
                description:
                  'خدمات تخصصی قالکاری طلا در تهران با راندمان بازیابی ۹۵-۹۹٪ و شفافیت کامل.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/qalkari/tehran',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/qalkari/tehran#faq',
                mainEntity: faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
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
                    name: 'قالکاری',
                    item: 'https://aurixmetals.ir/qalkari',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'قالکاری در تهران',
                    item: 'https://aurixmetals.ir/qalkari/tehran',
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
          src="/images/hero-bg.jpg"
          alt="کارخانه قالکاری AurixMetals در تهران"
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
            <Link href="/qalkari">قالکاری</Link>
            <span>/</span>
            <span>قالکاری در تهران</span>
          </nav>
          <h1 className={styles.heroTitle}>قالکاری در تهران</h1>
          <p className={styles.heroSub}>
            خدمات تخصصی قالکاری طلا با راندمان بازیابی ۹۵-۹۹٪ — کارخانه
            AurixMetals در علی‌آباد، تهران
          </p>
          <div className={styles.heroCtaRow}>
            <Link href="/contact" className={styles.primaryCta}>
              تماس برای هماهنگی
            </Link>
            <Link href="#location" className={styles.secondaryCta}>
              مسیر دسترسی
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.layout}>
          {/* ===== فهرست مطالب ===== */}
          <aside className={styles.toc}>
            <h2 className={styles.tocTitle}>فهرست مطالب</h2>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
            <Link href="/contact" className={styles.tocCta}>
              تماس با ما
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* چرا تهران */}
            <section id="why-tehran">
              <h2>چرا قالکاری در تهران؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                تهران قلب صنعت طلا و جواهر ایران است و بخش بزرگی از کارگاه‌های
                طلاسازی، زرگری و پرداخت در این شهر قرار دارند. به همین دلیل،
                دسترسی به یک <strong>کارگاه قالکاری معتبر در تهران</strong>{' '}
                برای طلاسازان و فعالان این صنعت اهمیت حیاتی دارد. قالکاری
                تخصصی در تهران این امکان را فراهم می‌کند که ضایعات کارگاهی،
                خاک، براده و لجن به‌سرعت و با کمترین هدر رفت بازیابی شوند.
              </p>
              <p>
                کارخانه AurixMetals در تهران با تجهیزات پیشرفته و فرآیند
                شفاف، آماده پذیرش بار از تمام مناطق تهران و شهرهای اطراف است.
              </p>
            </section>

            {/* خدمات */}
            <section id="services">
              <h2>خدمات حضوری و آنلاین</h2>
              <div className={styles.goldDivider} />
              <p>
                ما در AurixMetals تلاش کرده‌ایم فرآیند قالکاری برای شما تا حد
                امکان ساده و شفاف باشد. خدمات ما شامل موارد زیر است:
              </p>
              <div className={styles.serviceGrid}>
                {[
                  {
                    icon: '🏭',
                    title: 'پذیرش حضوری بار',
                    desc: 'تحویل بار در کارخانه با نمونه‌برداری و توزین دقیق در حضور شما',
                  },
                  {
                    icon: '🚚',
                    title: 'ارسال بار از طریق باربری',
                    desc: 'برای مشتریانی که امکان مراجعه حضوری ندارند',
                  },
                  {
                    icon: '👁️',
                    title: 'حضور در مراحل کلیدی',
                    desc: 'شما می‌توانید در نمونه‌برداری، توزین و تحویل نهایی حضور داشته باشید',
                  },
                  {
                    icon: '📊',
                    title: 'گزارش کامل فرآیند',
                    desc: 'گزارش دقیق با تصاویر و نتایج آنالیز',
                  },
                ].map((item) => (
                  <div key={item.title} className={styles.serviceCard}>
                    <span className={styles.serviceIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* آدرس */}
            <section id="location">
              <h2>مسیر دسترسی و آدرس</h2>
              <div className={styles.goldDivider} />
              <div className={styles.locationBox}>
                <div className={styles.locationInfo}>
                  <h3>📍 آدرس کارخانه</h3>
                  <p>
                    تهران، بزرگراه خلیج فارس، نرسیده به فرودگاه امام خمینی،
                    خروجی رباط کریم وهن‌آباد، علی‌آباد، خیابان کوثر، کارخانه
                    AurixMetals
                  </p>
                  <h3>📞 تماس</h3>
                  <p>
                    <a href="tel:+989120336514" className={styles.inlineLink}>
                      ۰۹۱۲۰۳۳۶۵۱۴
                    </a>
                  </p>
                  <h3>🕐 ساعت کاری</h3>
                  <p>
                    شنبه تا چهارشنبه: ۸:۰۰ تا ۱۸:۰۰
                    <br />
                    پنجشنبه: ۸:۰۰ تا ۱۴:۰۰
                  </p>
                </div>
                <div className={styles.locationMap}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.5!2d51.180335!3d35.445480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDI2JzQzLjciTiA1McKwMTAnNDkuMiJF!5e0!3m2!1sfa!2sir!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '350px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="موقعیت کارخانه AurixMetals در تهران"
                  />
                </div>
              </div>
            </section>

            {/* چرا AurixMetals */}
            <section id="why-aurix">
              <h2>چرا AurixMetals در تهران؟</h2>
              <div className={styles.goldDivider} />
              <div className={styles.whyGrid}>
                {[
                  { icon: '📈', title: 'بازیابی ۹۵-۹۹٪', desc: 'بالاترین نرخ بازیابی فلزات' },
                  { icon: '👁️', title: 'شفافیت کامل', desc: 'حضور شما در مراحل کلیدی' },
                  { icon: '🧾', title: 'نمونه شاهد', desc: 'نگهداری نمونه برای بررسی مجدد' },
                  { icon: '⚡', title: 'سرعت بالا', desc: 'انجام سریع فرآیندها' },
                  { icon: '🔬', title: 'تجهیزات پیشرفته', desc: 'کوره القایی و تجهیزات صنعتی' },
                  { icon: '🤝', title: 'مشاوره تخصصی', desc: 'راهنمایی در تمام مراحل' },
                ].map((item) => (
                  <div key={item.title} className={styles.whyCard}>
                    <span className={styles.whyIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* مناطق تحت پوشش */}
            <section id="areas">
              <h2>مناطق تحت پوشش</h2>
              <div className={styles.goldDivider} />
              <p>
                ما از تمام شهرهای کشور به خصوص تمام مناطق تهران و شهرهای اطراف پذیرش بار داریم. برخی از
                مناطق تحت پوشش:
              </p>
              <div className={styles.areasGrid}>
                {[
                  'تهران (تمام مناطق)',
                  'کرج',
                  'رباط کریم',
                  'اسلامشهر',
                  'شهریار',
                  'پرند',
                  'ورامین',
                  'پاکدشت',
                  'قرچک',
                  'چهاردانگه',
                  'همه شهرهای کشور ',
                ].map((area) => (
                  <span key={area} className={styles.areaTag}>
                    📍 {area}
                  </span>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره قالکاری در تهران</h2>
              <div className={styles.goldDivider} />
              <div className={styles.faqList}>
                {faqs.map((f) => (
                  <details key={f.q} className={styles.faqItem}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
              <div className={styles.ctaCard}>
                <h2>برای قالکاری در تهران با ما تماس بگیرید</h2>
                <p>
                  کارخانه AurixMetals در علی‌آباد، تهران آماده پذیرش بار شماست.
                  برای هماهنگی و مشاوره رایگان تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    تماس با ما
                  </Link>
                  <a href="tel:+989120336514" className={styles.secondaryCta}>
                    ۰۹۱۲۰۳۳۶۵۱۴
                  </a>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}