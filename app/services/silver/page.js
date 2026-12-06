// app/services/silver/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './silver.module.css';

export const metadata = {
  title: 'استحصال و فرآوری تخصصی نقره (Silver) | AurixMetals',
  description:
    'فرآوری تخصصی نقره از ضایعات الکترونیکی، لجن، خاک کارگاه، جواهرات مستعمل و پس‌مانده‌های شیمیایی. استحصال نقره با راندمان ۹۵-۹۹٪ و خلوص بالا در AurixMetals.',
  keywords: [
    'استحصال نقره',
    'فرآوری نقره',
    'بازیافت نقره',
    'استخراج نقره از ضایعات',
    'نقره از لجن',
    'نقره از ضایعات الکترونیکی',
    'Silver',
    'قالکاری نقره',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/silver',
  },
  openGraph: {
    title: 'استحصال و فرآوری تخصصی نقره (Silver) | AurixMetals',
    description:
      'فرآوری تخصصی نقره از ضایعات الکترونیکی، لجن، خاک کارگاه و جواهرات مستعمل با راندمان ۹۵-۹۹٪.',
    url: 'https://aurixmetals.ir/services/silver',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/silver.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری تخصصی نقره - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function SilverPage() {
  const faqs = [
    {
      q: 'نقره از چه منابعی قابل استحصال است؟',
      a: 'نقره از منابع مختلفی قابل استحصال است: ضایعات الکترونیکی (بردها و قطعات)، لجن و رسوبات کارگاهی، خاک کف کارگاه طلاسازی، جواهرات مستعمل، آلیاژهای نقره و پس‌مانده‌های شیمیایی (مانند فیلم‌های عکاسی و محلول‌های حاوی نقره).',
    },
    {
      q: 'بهترین روش استحصال نقره کدام است؟',
      a: 'بهترین روش به نوع بار ورودی بستگی دارد: برای لجن و رسوبات، روش‌های شیمیایی (تیزاب یا محلول‌های حاوی نقره) مناسب است. برای ضایعات الکترونیکی، ترکیب قالکاری و استحصال شیمیایی راندمان بالایی دارد. برای جواهرات و آلیاژها، روش‌های حرارتی و شیمیایی تخصصی استفاده می‌شود.',
    },
    {
      q: 'میزان بازیابی نقره در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی نقره معمولاً بین ۹۵ تا ۹۹ درصد است. ما با تجهیزات پیشرفته و فرآیند شفاف، بالاترین راندمان را برای مشتریان فراهم می‌کنیم.',
    },
    {
      q: 'آیا نقره استحصال‌شده خلوص استاندارد دارد؟',
      a: 'بله، نقره استحصال‌شده در AurixMetals با خلوص استاندارد و گواهینامه معتبر تحویل داده می‌شود. خلوص نهایی بسته به روش تصفیه، معمولاً ۹۹.۵٪ تا ۹۹.۹٪ است.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری نقره حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
    {
      q: 'چگونه عیار نقره قبل از فرآوری تعیین می‌شود؟',
      a: 'عیار نقره با روش‌های تخصصی (مانند تیتراسیون یا Fire Assay) تعیین می‌شود. در AurixMetals، آنالیز دقیق عیار نقره با تجهیزات استاندارد انجام می‌شود تا مبنای تسویه نهایی قرار گیرد.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'نقره چیست؟' },
    { id: 'sources', label: 'منابع نقره' },
    { id: 'methods', label: 'روش‌های استحصال نقره' },
    { id: 'process', label: 'فرآیند فرآوری در AurixMetals' },
    { id: 'assay', label: 'آنالیز عیار نقره' },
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
                '@id': 'https://aurixmetals.ir/services/silver#service',
                name: 'استحصال و فرآوری تخصصی نقره',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی نقره از ضایعات الکترونیکی، لجن، خاک کارگاه و جواهرات مستعمل با راندمان ۹۵-۹۹٪.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/silver',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/silver#article',
                headline: 'استحصال و فرآوری تخصصی نقره (Silver)',
                description:
                  'راهنمای کامل منابع نقره، روش‌های استحصال، فرآیند فرآوری و آنالیز عیار.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/silver.jpg',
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
                mainEntityOfPage: 'https://aurixmetals.ir/services/silver',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/silver#faq',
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
                    name: 'فرآوری نقره',
                    item: 'https://aurixmetals.ir/services/silver',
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
          src="/images/aurix/services/silver.jpg"
          alt="فرآوری تخصصی نقره در AurixMetals"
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
            <span>فرآوری نقره</span>
          </nav>
          <h1 className={styles.heroTitle}>
            استحصال و فرآوری تخصصی نقره
          </h1>
          <p className={styles.heroSub}>
            Silver — از ضایعات الکترونیکی و لجن تا شمش خالص — با راندمان
            بازیابی ۹۵-۹۹٪
          </p>
          <div className={styles.heroCtaRow}>
            <Link href="/contact" className={styles.primaryCta}>
              درخواست آنالیز بار
            </Link>
            <Link href="/services/gold" className={styles.secondaryCta}>
              فرآوری طلا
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
              مشاوره رایگان
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* نقره چیست */}
            <section id="what-is">
              <h2>نقره چیست و چرا فرآوری آن مهم است؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>نقره (Silver)</strong> با نماد شیمیایی <strong>Ag</strong>{' '}
                و عدد اتمی ۴۷، یکی از فلزات گرانبها با ارزش صنعتی و زیبایی‌شناسی
                بالاست. این فلز به دلیل{' '}
                <strong>رسانایی الکتریکی و حرارتی بالاترین در بین فلزات</strong>،{' '}
                <strong>خاصیت ضدباکتری</strong> و <strong>درخشش منحصربه‌فرد</strong>،
                در الکترونیک، جواهرسازی، پزشکی و صنایع انرژی خورشیدی کاربرد
                گسترده‌ای دارد.
              </p>
              <p>
                نقره در طبیعت معمولاً همراه با طلا، سرب، روی و مس یافت می‌شود.
                در فرآیند ساخت زیورآلات و قطعات الکترونیکی، بخشی از نقره به شکل
                غبار، براده و رسوب در محیط پراکنده می‌شود.{' '}
                <strong>فرآوری و استحصال تخصصی نقره</strong> این فلز ارزشمند را
                به چرخه تولید بازمی‌گرداند.
              </p>
            </section>

            {/* منابع */}
            <section id="sources">
              <h2>منابع نقره برای فرآوری</h2>
              <div className={styles.goldDivider} />
              <p>
                نقره از منابع مختلفی قابل استحصال است. مهم‌ترین این منابع
                عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'بردها، کانکتورها و قطعات الکترونیکی' },
                  { icon: '🏭', title: 'لجن و رسوبات کارگاهی', desc: 'رسوبات حوضچه‌های شست‌وشو و لجن' },
                  { icon: '💍', title: 'جواهرات مستعمل', desc: 'جواهرات قدیمی و آلیاژهای نقره' },
                  { icon: '🧪', title: 'پس‌مانده‌های شیمیایی', desc: 'محلول‌ها و رسوبات حاوی نقره' },
                  { icon: '📷', title: 'فیلم‌های عکاسی', desc: 'فیلم و کاغذ عکاسی حاوی نقره' },
                  { icon: '🔋', title: 'باتری‌ها و آلیاژها', desc: 'باتری‌های نقره‌ای و آلیاژهای صنعتی' },
                ].map((item) => (
                  <div key={item.title} className={styles.sourceCard}>
                    <span className={styles.sourceIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* روش‌ها */}
            <section id="methods">
              <h2>روش‌های استحصال نقره</h2>
              <div className={styles.goldDivider} />
              <p>
                انتخاب روش استحصال نقره بستگی به نوع بار ورودی، عیار و حجم دارد.
                روش‌های اصلی استحصال نقره عبارت‌اند از:
              </p>
              <div className={styles.methodsGrid}>
                <div className={styles.methodCard}>
                  <h3>🧪 روش شیمیایی (تیزاب)</h3>
                  <p>
                    مناسب برای لجن، رسوبات و بارهای غنی‌شده. نقره در محلول
                    شیمیایی حل و سپس با روش‌های استاندارد جداسازی می‌شود.
                  </p>
                  <Link
                    href="/services/gold-extraction"
                    className={styles.methodLink}
                  >
                    اطلاعات بیشتر ←
                  </Link>
                </div>
                <div className={styles.methodCard}>
                  <h3>🔥 قالکاری</h3>
                  <p>
                    بهترین روش برای پیش‌فرآوری ضایعات کارگاهی و الکترونیکی. با
                    ذوب و جداسازی حرارتی، راندمان استحصال نهایی را بالا می‌برد.
                  </p>
                  <Link href="/qalkari" className={styles.methodLink}>
                    اطلاعات بیشتر ←
                  </Link>
                </div>
                <div className={styles.methodCard}>
                  <h3>♻️ بازیافت الکترونیکی</h3>
                  <p>
                    ترکیب قالکاری و استحصال شیمیایی برای بازیابی نقره از بردها و
                    قطعات الکترونیکی با راندمان ۹۵-۹۹٪.
                  </p>
                  <Link
                    href="/services/e-waste-recycling"
                    className={styles.methodLink}
                  >
                    اطلاعات بیشتر ←
                  </Link>
                </div>
                <div className={styles.methodCard}>
                  <h3>⚗️ الکترولیز</h3>
                  <p>
                    روش تصفیه نهایی برای رسیدن به خلوص بالا. نقره با الکترولیز
                    به خلوص ۹۹.۹٪ می‌رسد.
                  </p>
                  <Link
                    href="/services/fire-assay"
                    className={styles.methodLink}
                  >
                    اطلاعات بیشتر ←
                  </Link>
                </div>
              </div>
            </section>

            {/* فرآیند */}
            <section id="process">
              <h2>فرآیند فرآوری نقره در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآیند فرآوری نقره در AurixMetals با شفافیت کامل و حضور صاحب بار
                در مراحل کلیدی انجام می‌شود:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آنالیز و نمونه‌برداری</h3>
                <p>
                  بار ورودی آنالیز می‌شود تا میزان نقره و سایر فلزات گرانبها
                  تعیین گردد. نمونه شاهد نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>انتخاب روش بهینه</h3>
                <p>
                  بر اساس نوع بار، عیار و حجم، بهترین روش استحصال (شیمیایی،
                  قالکاری، الکترولیز یا ترکیبی) انتخاب می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>فرآوری و استحصال</h3>
                <p>
                  بار ورودی با روش انتخاب‌شده فرآوری می‌شود و نقره از ناخالصی‌ها
                  جدا می‌گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و تحویل شمش</h3>
                <p>
                  نقره با خلوص استاندارد (۹۹.۵٪ تا ۹۹.۹٪) به شکل دانه یا شمش
                  تحویل داده می‌شود. گواهینامه خلوص ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* آنالیز عیار */}
            <section id="assay">
              <h2>آنالیز عیار نقره</h2>
              <div className={styles.goldDivider} />
              <p>
                قبل از فرآوری، تعیین دقیق عیار نقره اهمیت حیاتی دارد. در
                AurixMetals از روش‌های تخصصی (مانند تیتراسیون و Fire Assay)
                برای آنالیز دقیق عیار نقره استفاده می‌شود. این آنالیز مبنای
                محاسبه و تسویه نهایی قرار می‌گیرد.
              </p>
              <div className={styles.highlightBox}>
                <strong>💡 نکته:</strong> برای اطلاعات بیشتر درباره آنالیز دقیق
                عیار، صفحه{' '}
                <Link href="/services/fire-assay" className={styles.inlineLink}>
                  آنالیز Fire Assay
                </Link>{' '}
                را مطالعه کنید.
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره فرآوری نقره</h2>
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
                <h2>بار حاوی نقره خود را برای آنالیز ارسال کنید</h2>
                <p>
                  لجن، رسوبات، ضایعات الکترونیکی یا جواهرات مستعمل — برای آنالیز
                  و فرآوری تخصصی با ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
                  </Link>
                  <Link href="/services/fire-assay" className={styles.secondaryCta}>
                    آنالیز Fire Assay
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