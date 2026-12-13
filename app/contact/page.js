// app/contact/page.js
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'تماس با ما | قالکاری طلا، آنالیز Fire Assay و فرآوری PGMs | AurixMetals',
  description:
    'ارتباط با تیم متخصص AurixMetals برای قالکاری طلا، آنالیز عیار با Fire Assay، فرآوری فلزات گرانبها و تخصص ویژه در رودیوم و ایریدیوم. تماس: ۰۹۱۲۰۳۳۶۵۱۴',
  keywords: [
    'تماس با AurixMetals',
    'شماره تماس قالکاری',
    'قالکاری تهران تماس',
    'آنالیز طلا تماس',
    'فرآوری فلزات گرانبها',
    'آدرس کارخانه قالکاری',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/contact',
  },
  openGraph: {
    title: 'تماس با ما | AurixMetals',
    description:
      'ارتباط با تیم متخصص AurixMetals برای قالکاری، آنالیز Fire Assay و فرآوری فلزات گرانبها.',
    url: 'https://aurixmetals.ir/contact',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'تماس با AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function ContactPage() {
  const faqs = [
    {
      q: 'چگونه می‌توانم برای قالکاری با شما هماهنگ کنم؟',
      a: 'برای هماهنگی قالکاری، می‌توانید با شماره‌های ۰۹۱۲۰۳۳۶۵۱۴ یا ۰۹۱۲۴۵۹۰۹۹۵ تماس بگیرید یا از فرم تماس همین صفحه پیام بفرستید. هماهنگی قبلی برای مراجعه حضوری توصیه می‌شود.',
    },
    {
      q: 'آیا امکان ارسال بار از شهرهای دیگر وجود دارد؟',
      a: 'بله، برای مشتریانی که امکان مراجعه حضوری ندارند، امکان ارسال بار از طریق باربری معتبر وجود دارد. برای هماهنگی و اطلاع از شرایط، با ما تماس بگیرید.',
    },
    {
      q: 'ساعت کاری کارخانه چگونه است؟',
      a: 'کارخانه AurixMetals شنبه تا چهارشنبه از ساعت ۸:۰۰ تا ۱۸:۰۰ و پنجشنبه از ۸:۰۰ تا ۱۴:۰۰ فعال است.',
    },
    {
      q: 'آیا قبل از ارسال بار می‌توانم مشاوره رایگان بگیرم؟',
      a: 'بله، مشاوره اولیه رایگان است. می‌توانید قبل از ارسال بار با ما تماس بگیرید تا بهترین روش فرآوری برای بار شما پیشنهاد شود.',
    },
  ];

  return (
    <>
      {/* ===== JSON-LD: ContactPage + LocalBusiness + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'ContactPage',
                '@id': 'https://aurixmetals.ir/contact#contactpage',
                name: 'تماس با AurixMetals',
                description:
                  'ارتباط با تیم متخصص AurixMetals برای قالکاری طلا، آنالیز عیار و فرآوری فلزات گرانبها.',
                url: 'https://aurixmetals.ir/contact',
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'LocalBusiness',
                  '@id': 'https://aurixmetals.ir/#organization',
                  name: 'AurixMetals',
                  alternateName: 'اوریکس متالز',
                  url: 'https://aurixmetals.ir',
                  telephone: ['+98-9120336514', '+98-9124590995'],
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
                  hasMap:
                    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d203.1485110902733!2d51.180335547316616!3d35.445480380100484!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f920561c4082f83%3A0x9589e0bbf4d222d9!2zQzVXSis2NTYsIEFsaXnEgWLEgWQsgVGVocmFuIFByb3ZpbmNlLCBJcmFu!5e0!3m2!1sen!2sus!4v1785874396075!5m2!1sen!2sus',
                },
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/contact#faq',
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
                    name: 'تماس با ما',
                    item: 'https://aurixmetals.ir/contact',
                  },
                ],
              },
            ],
          }),
        }}
      />

      <section className={styles.contactPage}>
        <div className={styles.contactContainer}>
          {/* ===== هدر صفحه ===== */}
          <div className={styles.contactHeader}>
            <nav className={styles.breadcrumb} aria-label="breadcrumb">
              <Link href="/">خانه</Link>
              <span>/</span>
              <span>تماس با ما</span>
            </nav>
            <h1 className={styles.contactTitle}>تماس با ما</h1>
            <div className={styles.goldDivider} />
            <p className={styles.contactSubtitle}>
              برای مشاوره، هماهنگی قالکاری، آنالیز بار یا هرگونه سوال، با ما در
              تماس باشید
            </p>
          </div>

          {/* ===== دو ستون: اطلاعات و فرم ===== */}
          <div className={styles.contactBox}>
            {/* ستون اطلاعات تماس */}
            <div className={styles.contactInfo}>
              <h3>اطلاعات تماس</h3>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📍</span>
                <div>
                  <strong>آدرس کارخانه</strong>
                  <p>
                    تهران، بزرگراه خلیج فارس، نرسیده به فرودگاه امام خمینی،
                    خروجی رباط کریم وهن‌آباد، علی‌آباد، خیابان کوثر، کارخانه
                    AurixMetals
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📞</span>
                <div>
                  <strong>شماره تماس</strong>
                  <p>
                    <a href="tel:+989120336514" className={styles.phoneLink}>
                      ۰۹۱۲۰۳۳۶۵۱۴
                    </a>
                  </p>
                  <p>
                    <a href="tel:+989124590995" className={styles.phoneLink}>
                      ۰۹۱۲۴۵۹۰۹۹۵
                    </a>
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>✉️</span>
                <div>
                  <strong>ایمیل</strong>
                  <p>
                    <a
                      href="mailto:info@aurixmetals.com"
                      className={styles.phoneLink}
                    >
                      info@aurixmetals.com
                    </a>
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🕐</span>
                <div>
                  <strong>ساعات کاری</strong>
                  <p>شنبه تا چهارشنبه: ۸:۰۰ تا ۱۸:۰۰</p>
                  <p>پنجشنبه: ۸:۰۰ تا ۱۴:۰۰</p>
                </div>
              </div>

              {/* بنر تماس فوری */}
              <div className={styles.quickContactBox}>
                <p>📞 تماس فوری</p>
                <a href="tel:+989120336514" className={styles.quickPhoneLink}>
                  ۰۹۱۲۰۳۳۶۵۱۴
                </a>
                <a href="tel:+989124590995" className={styles.quickPhoneLink}>
                  ۰۹۱۲۴۵۹۰۹۹۵
                </a>
              </div>
            </div>

            {/* ستون فرم تماس */}
            <div className={styles.contactFormWrapper}>
              <h3>ارسال پیام</h3>
              <form
                className={styles.contactForm}
                action="https://formsubmit.co/info@aurixmetals.com"
                method="POST"
              >
                {/* تنظیمات FormSubmit */}
                <input
                  type="hidden"
                  name="_subject"
                  value="پیام جدید از سایت AurixMetals"
                />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://aurixmetals.ir/contact?sent=true" />

                <div className={styles.formGroup}>
                  <label htmlFor="name">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="نام خود را وارد کنید"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">ایمیل</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="ایمیل خود را وارد کنید"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone">شماره تماس (اختیاری)</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="شماره تماس خود را وارد کنید"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">موضوع</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="موضوع پیام را وارد کنید"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">پیام شما</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="پیام خود را بنویسید..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  ارسال پیام
                </button>
              </form>
            </div>
          </div>

          {/* ===== نقشه موقعیت مکانی ===== */}
          <section className={styles.mapSection}>
            <h3>📍 موقعیت مکانی ما</h3>
            <div className={styles.mapContainer}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d203.1485110902733!2d51.180335547316616!3d35.445480380100484!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f920561c4082f83%3A0x9589e0bbf4d222d9!2zQzVXSis2NTYsIEFsaXnEgWLEgWQsgVGVocmFuIFByb3ZpbmNlLCBJcmFu!5e0!3m2!1sen!2sus!4v1785874396075!5m2!1sen!2sus"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="نقشه کارخانه AurixMetals"
              />
            </div>
            <div className={styles.mapAddress}>
              <p>
                📍 تهران، بزرگراه خلیج فارس، نرسیده به فرودگاه امام خمینی،
                خروجی رباط کریم وهن‌آباد، علی‌آباد، خیابان کوثر، کارخانه
                AurixMetals
              </p>
            </div>
          </section>

          {/* ===== خدمات مرتبط ===== */}
          <section className={styles.relatedServices}>
            <h3>خدمات ما</h3>
            <div className={styles.servicesGrid}>
              <Link href="/qalkari" className={styles.serviceLink}>
                ⚒️ قالکاری طلا
              </Link>
              <Link href="/services/fire-assay" className={styles.serviceLink}>
                🔬 آنالیز Fire Assay
              </Link>
              <Link
                href="/services/platinum-group"
                className={styles.serviceLink}
              >
                💠 فرآوری تخصصی فلزات گروه پلاتین PGMs
              </Link>
              <Link
                href="/services/e-waste-recycling"
                className={styles.serviceLink}
              >
                ♻️ بازیافت ضایعات الکترونیکی
              </Link>
            </div>
          </section>

          {/* ===== FAQ ===== */}
          <section className={styles.faqSection}>
            <h3>سوالات متداول</h3>
            <div className={styles.faqList}>
              {faqs.map((f) => (
                <details key={f.q} className={styles.faqItem}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}