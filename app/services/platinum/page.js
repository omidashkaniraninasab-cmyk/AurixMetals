// app/services/platinum/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './platinum.module.css';

export const metadata = {
  title: 'استحصال و فرآوری تخصصی پلاتین (Platinum) | AurixMetals',
  description:
    'فرآوری تخصصی پلاتین از کاتالیست خودرو، ضایعات الکترونیکی، جواهرات و تجهیزات آزمایشگاهی. استحصال پلاتین با بالاترین راندمان و خلوص در AurixMetals.',
  keywords: [
    'استحصال پلاتین',
    'فرآوری پلاتین',
    'بازیافت پلاتین',
    'پلاتین از کاتالیست خودرو',
    'قیمت پلاتین',
    'پلاتین چیست',
    'استخراج پلاتین',
    'Platinum',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/platinum',
  },
  openGraph: {
    title: 'استحصال و فرآوری تخصصی پلاتین (Platinum) | AurixMetals',
    description:
      'فرآوری تخصصی پلاتین از کاتالیست خودرو، ضایعات الکترونیکی، جواهرات و تجهیزات آزمایشگاهی.',
    url: 'https://aurixmetals.ir/services/platinum',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/platinum.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری تخصصی پلاتین - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function PlatinumPage() {
  const faqs = [
    {
      q: 'پلاتین چیست؟',
      a: 'پلاتین (Platinum) با نماد Pt و عدد اتمی ۷۸، یکی از شناخته‌شده‌ترین فلزات گروه پلاتین (PGMs) است. این فلز به دلیل مقاومت بالا در برابر خوردگی، نقطه ذوب بالا (۱۷۶۸ درجه سانتی‌گراد) و خواص کاتالیستی عالی، در جواهرسازی، صنایع خودرو (کاتالیست)، الکترونیک و پزشکی کاربرد دارد.',
    },
    {
      q: 'پلاتین در چه منابعی یافت می‌شود؟',
      a: 'مهم‌ترین منابع پلاتین عبارت‌اند از: کاتالیست‌های خودرو (مبدل کاتالیستی)، ضایعات الکترونیکی، جواهرات، تجهیزات آزمایشگاهی، الکترودها و کاتالیست‌های شیمیایی. در ایران، کاتالیست خودرو و ضایعات الکترونیکی مهم‌ترین منابع بازیافت پلاتین هستند.',
    },
    {
      q: 'تفاوت پلاتین و پالادیوم چیست؟',
      a: 'پلاتین چگالی بالاتر و نقطه ذوب بالاتری (۱۷۶۸ درجه سانتی‌گراد) نسبت به پالادیوم (۱۵۵۵ درجه سانتی‌گراد) دارد. پلاتین در جواهرسازی و صنایع پزشکی کاربرد بیشتری دارد، در حالی که پالادیوم بیشتر در کاتالیست‌های خودرو استفاده می‌شود. از نظر قیمت، این دو فلز در بازارهای جهانی نوسان دارند.',
    },
    {
      q: 'آیا از کاتالیست خودرو می‌توان پلاتین استحصال کرد؟',
      a: 'بله، کاتالیست‌های خودرو (مبدل کاتالیستی) یکی از مهم‌ترین منابع پلاتین هستند. مبدل‌های کاتالیستی حاوی پلاتین، پالادیوم و رودیوم هستند و فرآوری تخصصی آن‌ها می‌تواند راندمان بازیابی بالایی داشته باشد.',
    },
    {
      q: 'میزان بازیابی پلاتین در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی پلاتین معمولاً بین ۹۵ تا ۹۹ درصد است. ما با تجهیزات پیشرفته و فرآیند شفاف، بالاترین راندمان را برای مشتریان فراهم می‌کنیم.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری پلاتین حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'پلاتین چیست؟' },
    { id: 'properties', label: 'خواص پلاتین' },
    { id: 'sources', label: 'منابع پلاتین' },
    { id: 'process', label: 'فرآیند فرآوری پلاتین' },
    { id: 'applications', label: 'کاربردهای پلاتین' },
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
                '@id': 'https://aurixmetals.ir/services/platinum#service',
                name: 'استحصال و فرآوری تخصصی پلاتین',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی پلاتین از کاتالیست خودرو، ضایعات الکترونیکی، جواهرات و تجهیزات آزمایشگاهی با بالاترین راندمان و خلوص.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/platinum',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/platinum#article',
                headline: 'استحصال و فرآوری تخصصی پلاتین (Platinum)',
                description:
                  'راهنمای کامل پلاتین، خواص، منابع، فرآیند فرآوری و کاربردهای آن.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/platinum.jpg',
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
                mainEntityOfPage: 'https://aurixmetals.ir/services/platinum',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/platinum#faq',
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
                    name: 'فرآوری پلاتین',
                    item: 'https://aurixmetals.ir/services/platinum',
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
          src="/images/aurix/services/platinum.jpg"
          alt="فرآوری تخصصی پلاتین در AurixMetals"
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
            <span>فرآوری پلاتین</span>
          </nav>
          <h1 className={styles.heroTitle}>
            استحصال و فرآوری تخصصی پلاتین
          </h1>
          <p className={styles.heroSub}>
            Platinum — فلز گرانبهای صنعتی — فرآوری از کاتالیست خودرو، جواهرات و
            تجهیزات آزمایشگاهی
          </p>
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
              درخواست آنالیز پلاتین
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* پلاتین چیست */}
            <section id="what-is">
              <h2>پلاتین چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>پلاتین (Platinum)</strong> با نماد شیمیایی{' '}
                <strong>Pt</strong> و عدد اتمی ۷۸، یکی از شناخته‌شده‌ترین فلزات
                گروه پلاتین (PGMs) است. این فلز به دلیل{' '}
                <strong>مقاومت بالا در برابر خوردگی</strong>،{' '}
                <strong>نقطه ذوب بالا (۱۷۶۸ درجه سانتی‌گراد)</strong> و{' '}
                <strong>خواص کاتالیستی عالی</strong>، در جواهرسازی، صنایع خودرو،
                الکترونیک و پزشکی کاربرد گسترده‌ای دارد.
              </p>
              <p>
                پلاتین یکی از ارزشمندترین فلزات گرانبهاست و به دلیل کاربردهای
                صنعتی حیاتی، تقاضای بالایی در بازارهای جهانی دارد. در
                AurixMetals، فرآوری تخصصی پلاتین با بالاترین راندمان و شفافیت
                انجام می‌شود.
              </p>
            </section>

            {/* خواص */}
            <section id="properties">
              <h2>خواص پلاتین</h2>
              <div className={styles.goldDivider} />
              <ul className={styles.list}>
                <li>
                  <strong>نقطه ذوب:</strong> ۱۷۶۸ درجه سانتی‌گراد — بالاتر از
                  طلا و پالادیوم
                </li>
                <li>
                  <strong>چگالی:</strong> ۲۱.۴۵ گرم بر سانتی‌متر مکعب — یکی از
                  چگال‌ترین فلزات
                </li>
                <li>
                  <strong>مقاومت خوردگی:</strong> عالی — در برابر اکسیداسیون و
                  اسیدها مقاوم است
                </li>
                <li>
                  <strong>خواص کاتالیستی:</strong> عالی — در کاتالیست‌های خودرو
                  کاربرد حیاتی دارد
                </li>
                <li>
                  <strong>قابلیت شکل‌پذیری:</strong> بالا — در جواهرسازی و
                  دندان‌پزشکی استفاده می‌شود
                </li>
              </ul>
            </section>

            {/* منابع */}
            <section id="sources">
              <h2>منابع پلاتین</h2>
              <div className={styles.goldDivider} />
              <p>
                مهم‌ترین منابع پلاتین برای فرآوری عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'مبدل کاتالیستی خودروها — مهم‌ترین منبع' },
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'بردها، کانکتورها و قطعات الکترونیکی' },
                  { icon: '💍', title: 'جواهرات', desc: 'آلیاژهای پلاتین در جواهرسازی' },
                  { icon: '🔬', title: 'تجهیزات آزمایشگاهی', desc: 'بوته‌ها، الکترودها و ظروف آزمایشگاهی' },
                  { icon: '🧪', title: 'کاتالیست‌های شیمیایی', desc: 'کاتالیست‌های مصرف‌شده صنایع شیمیایی' },
                  { icon: '🩺', title: 'تجهیزات پزشکی', desc: 'ابزارهای پزشکی و ایمپلنت‌ها' },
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
              <h2>فرآیند فرآوری پلاتین در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآوری پلاتین یک فرآیند تخصصی و چندمرحله‌ای است:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آنالیز و نمونه‌برداری</h3>
                <p>
                  بار ورودی آنالیز می‌شود تا میزان پلاتین و سایر فلزات گرانبها
                  تعیین گردد. نمونه شاهد نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>پیش‌فرآوری و غنی‌سازی</h3>
                <p>
                  بار ورودی با روش‌های مکانیکی و حرارتی پیش‌فرآوری می‌شود تا
                  عناصر مزاحم حذف و پلاتین غنی‌سازی گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>حل‌سازی و جداسازی شیمیایی</h3>
                <p>
                  پلاتین با روش‌های شیمیایی تخصصی از سایر فلزات گروه پلاتین جدا
                  می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و تحویل</h3>
                <p>
                  پلاتین خالص‌سازی شده و به شکل اسفنج یا پودر یا <strong>فلز</strong> با خلوص بالا تحویل
                  داده می‌شود. گزارش کامل فرآیند ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* کاربردها */}
            <section id="applications">
              <h2>کاربردهای پلاتین</h2>
              <div className={styles.goldDivider} />
              <div className={styles.applicationsGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'کاهش آلایندگی خودروها' },
                  { icon: '💍', title: 'جواهرسازی', desc: 'آلیاژهای گرانبها و مقاوم' },
                  { icon: '🩺', title: 'تجهیزات پزشکی', desc: 'ایمپلنت‌ها و ابزارهای جراحی' },
                  { icon: '🔬', title: 'تجهیزات آزمایشگاهی', desc: 'بوته و الکترودهای مقاوم' },
                  { icon: '🧪', title: 'کاتالیست شیمیایی', desc: 'تسریع واکنش‌های شیمیایی' },
                  { icon: '💻', title: 'الکترونیک', desc: 'اتصالات و قطعات الکترونیکی' },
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
              <h2>سوالات متداول درباره پلاتین</h2>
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
                <h2>بار حاوی پلاتین خود را برای آنالیز ارسال کنید</h2>
                <p>
                  کاتالیست خودرو، جواهرات یا تجهیزات آزمایشگاهی حاوی پلاتین —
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