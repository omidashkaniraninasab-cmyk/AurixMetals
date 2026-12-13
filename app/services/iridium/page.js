// app/services/iridium/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './iridium.module.css';

export const metadata = {
  title: 'استحصال و فرآوری تخصصی ایریدیوم (Iridium) | AurixMetals',
  description:
    'فرآوری تخصصی ایریدیوم از کاتالیست‌های پیشرفته، ضایعات الکترونیکی و صنایع هوافضا. استحصال ایریدیوم با بالاترین راندمان و خلوص در AurixMetals — تخصص ویژه ما.',
  keywords: [
    'استحصال ایریدیوم',
    'فرآوری ایریدیوم',
    'بازیافت ایریدیوم',
    'ایریدیوم چیست',
    'استخراج ایریدیوم',
    'Iridium',
    'ایریدیوم از کاتالیست',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/iridium',
  },
  openGraph: {
    title: 'استحصال و فرآوری تخصصی ایریدیوم (Iridium) | AurixMetals',
    description:
      'فرآوری تخصصی ایریدیوم از کاتالیست‌های پیشرفته، ضایعات الکترونیکی و صنایع هوافضا.',
    url: 'https://aurixmetals.ir/services/iridium',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/iridium.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری تخصصی ایریدیوم - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function IridiumPage() {
  const faqs = [
    {
      q: 'ایریدیوم چیست؟',
      a: 'ایریدیوم (Iridium) با نماد Ir و عدد اتمی ۷۷، یکی از فلزات گروه پلاتین (PGMs) است. این فلز دارای بالاترین نقطه ذوب среди فلزات (۲۴۴۶ درجه سانتی‌گراد) و مقاومت شیمیایی فوق‌العاده است. ایریدیوم یکی از نادرترین فلزات پوسته زمین محسوب می‌شود.',
    },
    {
      q: 'ایریدیوم در چه منابعی یافت می‌شود؟',
      a: 'مهم‌ترین منابع ایریدیوم عبارت‌اند از: کاتالیست‌های پیشرفته، ضایعات الکترونیکی، آلیاژهای هوافضا، بوته‌های ذوب، شمع‌های خودرو و برخی کانسنگ‌های پلاتینیوم. در ایران، ضایعات الکترونیکی و صنعتی مهم‌ترین منابع بازیافت ایریدیوم هستند.',
    },
    {
      q: 'چرا فرآوری ایریدیوم دشوار است؟',
      a: 'ایریدیوم دارای بالاترین نقطه ذوب среди فلزات است و در برابر بیشتر اسیدها مقاوم است. این خواص باعث می‌شود فرآوری آن نیاز به تجهیزات دمای بالا و روش‌های شیمیایی تخصصی داشته باشد. به همین دلیل، فرآوری ایریدیوم فقط در کارگاه‌های تخصصی و با دانش فنی بالا انجام می‌شود.',
    },
    {
      q: 'ایریدیوم چه کاربردهایی دارد؟',
      a: 'ایریدیوم در صنایع هوافضا (قطعات مقاوم به حرارت)، الکترونیک (اتصالات)، کاتالیست‌های پیشرفته، بوته‌های ذوب کریستال، شمع‌های خودرو و تجهیزات آزمایشگاهی کاربرد دارد.',
    },
    {
      q: 'میزان بازیابی ایریدیوم در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی ایریدیوم معمولاً بین ۹۵ تا ۹۹ درصد است. ما با تجهیزات پیشرفته و فرآیند شفاف، بالاترین راندمان را برای مشتریان فراهم می‌کنیم.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری ایریدیوم حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'ایریدیوم چیست؟' },
    { id: 'properties', label: 'خواص منحصربه‌فرد ایریدیوم' },
    { id: 'sources', label: 'منابع ایریدیوم' },
    { id: 'process', label: 'فرآیند فرآوری ایریدیوم' },
    { id: 'applications', label: 'کاربردهای ایریدیوم' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  return (
    <>
      {/* ===== JSON-LD: Service + Article + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': 'https://aurixmetals.ir/services/iridium#service',
                name: 'استحصال و فرآوری تخصصی ایریدیوم',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی ایریدیوم از کاتالیست‌های پیشرفته، ضایعات الکترونیکی و صنایع هوافضا با بالاترین راندمان.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/iridium',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/iridium#article',
                headline: 'استحصال و فرآوری تخصصی ایریدیوم (Iridium)',
                description:
                  'راهنمای کامل ایریدیوم، خواص، منابع، فرآیند فرآوری و کاربردهای آن — تخصص ویژه AurixMetals.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/iridium.jpg',
                ],
                author: {
                  '@type': 'Organization',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                },
                publisher: {
                  '@type': 'Organization',
                  name: 'AurixMetals',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://aurixmetals.ir/images/logo.png',
                  },
                },
                datePublished: '2025-01-01',
                dateModified: new Date().toISOString().split('T')[0],
                mainEntityOfPage: 'https://aurixmetals.ir/services/iridium',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/iridium#faq',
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
                    name: 'خدمات',
                    item: 'https://aurixmetals.ir/services',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'فرآوری ایریدیوم',
                    item: 'https://aurixmetals.ir/services/iridium',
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
          src="/images/aurix/services/iridium.jpg"
          alt="فرآوری تخصصی ایریدیوم در AurixMetals"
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
            <span>خدمات</span>
            <span>/</span>
            <span>فرآوری ایریدیوم</span>
          </nav>
          <h1 className={styles.heroTitle}>
            استحصال و فرآوری تخصصی ایریدیوم
          </h1>
          <p className={styles.heroSub}>
            Iridium — بالاترین نقطه ذوب среди فلزات — تخصص ویژه AurixMetals
          </p>
          <div className={styles.specialtyBadge}>⭐ تخصص ویژه</div>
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
              درخواست آنالیز ایریدیوم
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* ایریدیوم چیست */}
            <section id="what-is">
              <h2>ایریدیوم چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>ایریدیوم (Iridium)</strong> با نماد شیمیایی{' '}
                <strong>Ir</strong> و عدد اتمی ۷۷، یکی از شش فلز گروه پلاتین
                (PGMs) است. این فلز دارای <strong>بالاترین نقطه ذوب</strong>{' '}
                среди فلزات (۲۴۴۶ درجه سانتی‌گراد) و{' '}
                <strong>مقاومت شیمیایی فوق‌العاده</strong> است. ایریدیوم یکی
                از نادرترین فلزات پوسته زمین محسوب می‌شود و فرآوری آن نیاز به
                تخصص و تجهیزات ویژه دارد.
              </p>
              <p>
                ایریدیوم معمولاً به عنوان محصول جانبی استخراج پلاتین به دست
                می‌آید و تولید جهانی آن بسیار محدود است. در AurixMetals، فرآوری
                تخصصی ایریدیوم یکی از تخصص‌های اصلی ماست.
              </p>
            </section>

            {/* خواص */}
            <section id="properties">
              <h2>خواص منحصربه‌فرد ایریدیوم</h2>
              <div className={styles.goldDivider} />
              <ul className={styles.list}>
                <li>
                  <strong>بالاترین نقطه ذوب:</strong> ۲۴۴۶ درجه سانتی‌گراد —
                  بالاتر از هر فلز دیگر
                </li>
                <li>
                  <strong>مقاومت شیمیایی:</strong> در برابر بیشتر اسیدها و
                  مواد شیمیایی مقاوم است
                </li>
                <li>
                  <strong>چگالی بالا:</strong> یکی از چگال‌ترین فلزات جهان
                </li>
                <li>
                  <strong>سختی بالا:</strong> مقاومت مکانیکی عالی در برابر سایش
                </li>
                <li>
                  <strong>کمیابی:</strong> یکی از نادرترین فلزات پوسته زمین
                </li>
              </ul>
            </section>

            {/* منابع */}
            <section id="sources">
              <h2>منابع ایریدیوم</h2>
              <div className={styles.goldDivider} />
              <p>
                مهم‌ترین منابع ایریدیوم برای فرآوری عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '🧪', title: 'کاتالیست‌های پیشرفته', desc: 'کاتالیست‌های صنایع شیمیایی' },
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'قطعات الکترونیکی پیشرفته' },
                  { icon: '✈️', title: 'آلیاژهای هوافضا', desc: 'قطعات مقاوم به حرارت' },
                  { icon: '🔥', title: 'بوته‌های ذوب', desc: 'بوته‌های ذوب کریستال' },
                  { icon: '🚗', title: 'شمع‌های خودرو', desc: 'شمع‌های ایریدیومی خودرو' },
                  { icon: '🔬', title: 'تجهیزات آزمایشگاهی', desc: 'بوته و تجهیزات مقاوم' },
                ].map((item) => (
                  <div key={item.title} className={styles.sourceCard}>
                    <span className={styles.sourceIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* فرآیند */}
            <section id="process">
              <h2>فرآیند فرآوری ایریدیوم در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآوری ایریدیوم به دلیل نقطه ذوب بالا و مقاومت شیمیایی، یکی از
                سخت‌ترین فرآیندهای استحصال فلزات گرانبهاست. فرآیند ما شامل
                مراحل زیر است:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آنالیز و نمونه‌برداری</h3>
                <p>
                  بار ورودی آنالیز می‌شود تا میزان ایریدیوم و سایر فلزات
                  گرانبها تعیین گردد. نمونه شاهد نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>پیش‌فرآوری و غنی‌سازی</h3>
                <p>
                  بار ورودی با روش‌های مکانیکی و حرارتی پیش‌فرآوری می‌شود تا
                  عناصر مزاحم حذف و ایریدیوم غنی‌سازی گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>حل‌سازی با تجهیزات دمای بالا</h3>
                <p>
                  ایریدیوم با روش‌های شیمیایی تخصصی و تجهیزات دمای بالا از سایر
                  فلزات جدا می‌شود. این مرحله نیاز به دانش فنی بالا دارد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و تحویل</h3>
                <p>
                  ایریدیوم خالص‌سازی شده و به شکل اسفنج یا پودر یا  <strong>فلز</strong> با خلوص بالا
                  تحویل داده می‌شود. گزارش کامل فرآیند ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* کاربردها */}
            <section id="applications">
              <h2>کاربردهای ایریدیوم</h2>
              <div className={styles.goldDivider} />
              <div className={styles.applicationsGrid}>
                {[
                  { icon: '✈️', title: 'صنایع هوافضا', desc: 'قطعات مقاوم به حرارت بالا' },
                  { icon: '💻', title: 'الکترونیک', desc: 'اتصالات و قطعات الکترونیکی' },
                  { icon: '🧪', title: 'کاتالیست پیشرفته', desc: 'تسریع واکنش‌های شیمیایی' },
                  { icon: '🔥', title: 'بوته ذوب کریستال', desc: 'بوته‌های رشد کریستال' },
                  { icon: '🚗', title: 'شمع خودرو', desc: 'شمع‌های ایریدیومی با عمر بالا' },
                  { icon: '🔬', title: 'تجهیزات آزمایشگاهی', desc: 'بوته و ظروف مقاوم' },
                ].map((item) => (
                  <div key={item.title} className={styles.applicationCard}>
                    <span className={styles.applicationIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره ایریدیوم</h2>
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
                <h2>بار حاوی ایریدیوم خود را برای آنالیز ارسال کنید</h2>
                <p>
                  کاتالیست پیشرفته، ضایعات الکترونیکی یا صنعتی حاوی ایریدیوم —
                  برای آنالیز و فرآوری تخصصی با ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
                  </Link>
                  <Link href="/services/platinum-group" className={styles.secondaryCta}>
                    فرآوری PGMs
                  </Link>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}