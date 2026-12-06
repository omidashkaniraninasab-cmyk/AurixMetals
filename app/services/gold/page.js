// app/services/gold/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './gold.module.css';

export const metadata = {
  title: 'استحصال و فرآوری تخصصی طلا (Gold) | AurixMetals',
  description:
    'فرآوری تخصصی طلا از خاک، ضایعات الکترونیکی، براده و لجن کارگاهی. استحصال و بازیابی طلا با راندمان ۹۵-۹۹٪، آنالیز Fire Assay و تحویل شمش خالص در AurixMetals.',
  keywords: [
    'استحصال طلا',
    'فرآوری طلا',
    'بازیافت طلا',
    'استخراج طلا از خاک',
    'استحصال طلا از ضایعات',
    'قالکاری طلا',
    'آنالیز طلا',
    'شمش طلا',
    'Gold',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/gold',
  },
  openGraph: {
    title: 'استحصال و فرآوری تخصصی طلا (Gold) | AurixMetals',
    description:
      'فرآوری تخصصی طلا از خاک، ضایعات الکترونیکی، براده و لجن کارگاهی با راندمان ۹۵-۹۹٪.',
    url: 'https://aurixmetals.ir/services/gold',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/gold.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری تخصصی طلا - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function GoldPage() {
  const faqs = [
    {
      q: 'طلا از چه منابعی قابل استحصال است؟',
      a: 'طلا از منابع مختلفی قابل استحصال است: خاک معادن طلا، ضایعات الکترونیکی (برد موبایل، CPU، رم)، ضایعات کارگاهی (خاک کف کارگاه، براده، لجن، دستمال آلوده)، جواهرات مستعمل و پس‌مانده‌های شیمیایی. در AurixMetals، تمام این منابع با روش تخصصی فرآوری می‌شوند.',
    },
    {
      q: 'بهترین روش استحصال طلا کدام است؟',
      a: 'بهترین روش به نوع بار ورودی بستگی دارد: برای خاک معدنی کم‌عیار و حجم بالا، روش سیانیدی (CIL/CIP) اقتصادی‌ترین گزینه است. برای ضایعات کارگاهی و براده‌ها، قالکاری بهترین پیش‌فرآوری است. برای ضایعات الکترونیکی، ترکیب قالکاری و استحصال شیمیایی راندمان بالایی دارد.',
    },
    {
      q: 'میزان بازیابی طلا در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی طلا معمولاً بین ۹۵ تا ۹۹ درصد است. ما با تجهیزات پیشرفته و فرآیند شفاف، بالاترین راندمان را برای مشتریان فراهم می‌کنیم.',
    },
    {
      q: 'آیا طلای استحصال‌شده خلوص استاندارد دارد؟',
      a: 'بله، طلای استحصال‌شده در AurixMetals با خلوص استاندارد و گواهینامه معتبر تحویل داده می‌شود. خلوص نهایی بسته به روش تصفیه، معمولاً ۹۹.۵٪ تا ۹۹.۹۹٪ است.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری طلا حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
    {
      q: 'چگونه عیار طلا قبل از فرآوری تعیین می‌شود؟',
      a: 'عیار طلا با روش Fire Assay (کوپلاسیون) — دقیق‌ترین روش عیارسنجی — تعیین می‌شود. در این روش، نمونه با فلاکس و سرب ذوب می‌شود و عیار دقیق طلا محاسبه می‌گردد.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'طلا چیست؟' },
    { id: 'sources', label: 'منابع طلا' },
    { id: 'methods', label: 'روش‌های استحصال طلا' },
    { id: 'process', label: 'فرآیند فرآوری در AurixMetals' },
    { id: 'assay', label: 'آنالیز عیار طلا' },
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
                '@id': 'https://aurixmetals.ir/services/gold#service',
                name: 'استحصال و فرآوری تخصصی طلا',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی طلا از خاک، ضایعات الکترونیکی، براده و لجن کارگاهی با راندمان ۹۵-۹۹٪.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/gold',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/gold#article',
                headline: 'استحصال و فرآوری تخصصی طلا (Gold)',
                description:
                  'راهنمای کامل منابع طلا، روش‌های استحصال، فرآیند فرآوری و آنالیز عیار.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/gold.jpg',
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
                mainEntityOfPage: 'https://aurixmetals.ir/services/gold',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/gold#faq',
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
                    name: 'فرآوری طلا',
                    item: 'https://aurixmetals.ir/services/gold',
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
          src="/images/aurix/services/gold.jpg"
          alt="فرآوری تخصصی طلا در AurixMetals"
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
            <span>فرآوری طلا</span>
          </nav>
          <h1 className={styles.heroTitle}>
            استحصال و فرآوری تخصصی طلا
          </h1>
          <p className={styles.heroSub}>
            Gold — از خاک و ضایعات تا شمش خالص — با راندمان بازیابی ۹۵-۹۹٪ و
            شفافیت کامل
          </p>
          <div className={styles.heroCtaRow}>
            <Link href="/contact" className={styles.primaryCta}>
              درخواست آنالیز بار
            </Link>
            <Link href="/qalkari" className={styles.secondaryCta}>
              خدمات قالکاری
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
            {/* طلا چیست */}
            <section id="what-is">
              <h2>طلا چیست و چرا فرآوری آن مهم است؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>طلا (Gold)</strong> با نماد شیمیایی <strong>Au</strong> و
                عدد اتمی ۷۹، یکی از ارزشمندترین فلزات گرانبهاست. این فلز به دلیل{' '}
                <strong>مقاومت بالا در برابر خوردگی</strong>،{' '}
                <strong>رسانایی عالی</strong> و <strong>درخشش منحصربه‌فرد</strong>،
                در جواهرسازی، الکترونیک، پزشکی و صنایع مالی کاربرد گسترده‌ای
                دارد.
              </p>
              <p>
                طلا در طبیعت به صورت خالص یا همراه با ناخالصی یافت می‌شود. در
                فرآیند ساخت زیورآلات، بخشی از طلا به شکل غبار، براده و رسوب در
                محیط پراکنده می‌شود. <strong>فرآوری و استحصال تخصصی طلا</strong>{' '}
                این طلای پنهان را به چرخه تولید بازمی‌گرداند و از هدر رفتن سرمایه
                جلوگیری می‌کند.
              </p>
            </section>

            {/* منابع */}
            <section id="sources">
              <h2>منابع طلا برای فرآوری</h2>
              <div className={styles.goldDivider} />
              <p>
                طلا از منابع مختلفی قابل استحصال است. مهم‌ترین این منابع
                عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '🏭', title: 'ضایعات کارگاهی', desc: 'خاک کف کارگاه، براده، لجن و دستمال آلوده' },
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'برد موبایل، CPU، رم و مادربورد' },
                  { icon: '⛏️', title: 'خاک معادن طلا', desc: 'کانسنگ‌های طلا و خاک‌های طلادار' },
                  { icon: '💍', title: 'جواهرات مستعمل', desc: 'جواهرات قدیمی و آلیاژهای طلا' },
                  { icon: '🧪', title: 'پس‌مانده‌های شیمیایی', desc: 'رسوبات و محلول‌های حاوی طلا' },
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'منابع حاوی طلا و فلزات گرانبها' },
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
              <h2>روش‌های استحصال طلا</h2>
              <div className={styles.goldDivider} />
              <p>
                انتخاب روش استحصال طلا بستگی به نوع بار ورودی، عیار و حجم دارد.
                چهار روش اصلی استحصال طلا عبارت‌اند از:
              </p>
              <div className={styles.methodsGrid}>
                <div className={styles.methodCard}>
                  <h3>🔥 قالکاری</h3>
                  <p>
                    بهترین روش برای پیش‌فرآوری ضایعات کارگاهی و الکترونیکی. با
                    ذوب و جداسازی حرارتی، راندمان استحصال نهایی را به‌شدت بالا
                    می‌برد.
                  </p>
                  <Link href="/qalkari" className={styles.methodLink}>
                    اطلاعات بیشتر ←
                  </Link>
                </div>
                <div className={styles.methodCard}>
                  <h3>🧪 سیانیدی</h3>
                  <p>
                    اقتصادی‌ترین روش برای خاک معدنی کم‌عیار و حجم بالا. طلا در
                    محلول سیانید حل و سپس با کربن فعال یا رزین بازیابی می‌شود.
                  </p>
                  <Link
                    href="/services/gold-extraction"
                    className={styles.methodLink}
                  >
                    اطلاعات بیشتر ←
                  </Link>
                </div>
                <div className={styles.methodCard}>
                  <h3>⚗️ تیزاب سلطانی</h3>
                  <p>
                    مناسب برای ضایعات الکترونیکی و بارهای غنی‌شده. سرعت بالا
                    اما نیاز به تجهیزات ایمنی کامل دارد.
                  </p>
                  <Link
                    href="/services/gold-extraction"
                    className={styles.methodLink}
                  >
                    اطلاعات بیشتر ←
                  </Link>
                </div>
                <div className={styles.methodCard}>
                  <h3>♻️ بازیافت الکترونیکی</h3>
                  <p>
                    ترکیب قالکاری و استحصال شیمیایی برای بازیابی طلا از بردها و
                    قطعات الکترونیکی با راندمان ۹۵-۹۹٪.
                  </p>
                  <Link
                    href="/services/e-waste-recycling"
                    className={styles.methodLink}
                  >
                    اطلاعات بیشتر ←
                  </Link>
                </div>
              </div>
            </section>

            {/* فرآیند */}
            <section id="process">
              <h2>فرآیند فرآوری طلا در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآیند فرآوری طلا در AurixMetals با شفافیت کامل و حضور صاحب بار
                در مراحل کلیدی انجام می‌شود:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آنالیز و نمونه‌برداری</h3>
                <p>
                  بار ورودی آنالیز می‌شود تا میزان طلا و سایر فلزات گرانبها
                  تعیین گردد. نمونه شاهد نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>انتخاب روش بهینه</h3>
                <p>
                  بر اساس نوع بار، عیار و حجم، بهترین روش استحصال (قالکاری،
                  سیانیدی، تیزاب یا ترکیبی) انتخاب می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>فرآوری و استحصال</h3>
                <p>
                  بار ورودی با روش انتخاب‌شده فرآوری می‌شود و طلا از ناخالصی‌ها
                  جدا می‌گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و تحویل شمش</h3>
                <p>
                  طلا با خلوص استاندارد (۹۹.۵٪ تا ۹۹.۹۹٪) به شکل دانه یا شمش
                  تحویل داده می‌شود. گواهینامه خلوص ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* آنالیز عیار */}
            <section id="assay">
              <h2>آنالیز عیار طلا با Fire Assay</h2>
              <div className={styles.goldDivider} />
              <p>
                قبل از فرآوری، تعیین دقیق عیار طلا اهمیت حیاتی دارد. در
                AurixMetals از روش <strong>Fire Assay (کوپلاسیون)</strong> —
                دقیق‌ترین روش عیارسنجی — استفاده می‌شود. این روش کل نمونه را در
                فرآیند حل می‌کند و عیار واقعی را با دقت بالا تعیین می‌نماید.
              </p>
              <div className={styles.highlightBox}>
                <strong>💡 نکته:</strong> برای معاملات نهایی و تسویه، Fire Assay
                استاندارد طلایی است. برای اطلاعات بیشتر، صفحه{' '}
                <Link href="/services/fire-assay" className={styles.inlineLink}>
                  آنالیز Fire Assay
                </Link>{' '}
                را مطالعه کنید.
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره فرآوری طلا</h2>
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
                <h2>بار حاوی طلای خود را برای آنالیز ارسال کنید</h2>
                <p>
                  خاک، براده، لجن، ضایعات الکترونیکی یا جواهرات مستعمل — برای
                  آنالیز و فرآوری تخصصی با ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                    <Link href="/services/gold" className={styles.secondaryCta}>
  فرآوری طلا
</Link>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
                  </Link>
                  <Link href="/services/fire-assay" className={styles.secondaryCta}>
                    آنالیز Fire Assay
                  </Link>
                  <Link href="/services/silver" className={styles.secondaryCta}>
  فرآوری نقره
</Link>
<Link href="/services/gemstone-separation" className={styles.secondaryCta}>
  جداسازی سنگ جواهر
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