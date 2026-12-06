// app/services/fire-assay/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './fire-assay.module.css';

export const metadata = {
  title: 'آنالیز عیار طلا با روش Fire Assay | دقیق‌ترین روش کوپلاسیون | AurixMetals',
  description:
    'آنالیز عیار طلا با روش Fire Assay (کوپلاسیون) — دقیق‌ترین روش عیارسنجی طلا، نقره، پلاتین و پالادیوم. مراحل انجام، اهمیت نمونه شاهد و مقایسه با XRF و سنگ محک. خدمات تخصصی AurixMetals.',
  keywords: [
    'آنالیز عیار طلا',
    'روش Fire Assay',
    'کوپلاسیون طلا',
    'عیارسنجی طلا',
    'آنالیز طلا در تهران',
    'Fire Assay چیست',
    'آنالیز فلزات گرانبها',
    'عیار طلا',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/fire-assay',
  },
  openGraph: {
    title: 'آنالیز عیار طلا با روش Fire Assay | دقیق‌ترین روش کوپلاسیون',
    description:
      'آنالیز عیار طلا با روش Fire Assay (کوپلاسیون) — دقیق‌ترین روش عیارسنجی فلزات گرانبها.',
    url: 'https://aurixmetals.ir/services/fire-assay',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/fire-assay.jpg',
        width: 1200,
        height: 630,
        alt: 'آنالیز عیار طلا با روش Fire Assay - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function FireAssayPage() {
  const faqs = [
    {
      q: 'روش Fire Assay چیست؟',
      a: 'Fire Assay (کوپلاسیون) یک روش کلاسیک و دقیق برای تعیین عیار فلزات گرانبها مانند طلا، نقره، پلاتین و پالادیوم است. در این روش، نمونه با فلاکس و سرب ذوب می‌شود، فلزات گرانبها توسط سرب جمع‌آوری می‌شوند و سپس با کوپلاسیون و تصفیه، عیار دقیق تعیین می‌گردد.',
    },
    {
      q: 'چرا Fire Assay دقیق‌ترین روش عیارسنجی طلاست؟',
      a: 'Fire Assay استاندارد طلایی (Gold Standard) عیارسنجی فلزات گرانبهاست، زیرا کل نمونه را در فرآیند حل می‌کند و فلزات گرانبها را به‌طور کامل جمع‌آوری می‌نماید. این روش برخلاف XRF که فقط سطح را می‌سنجد، عیار کل نمونه را با دقت بالا تعیین می‌کند.',
    },
    {
      q: 'تفاوت Fire Assay با XRF چیست؟',
      a: 'XRF یک روش سطحی و غیرمخرب است که عیار سطح نمونه را می‌سنجد و برای بررسی سریع مناسب است. Fire Assay یک روش مخرب اما بسیار دقیق است که کل نمونه را حل می‌کند و عیار واقعی را تعیین می‌کند. برای معاملات نهایی و تسویه، Fire Assay استاندارد است.',
    },
    {
      q: 'نمونه شاهد در آنالیز Fire Assay چیست؟',
      a: 'نمونه شاهد بخشی از نمونه اولیه است که پس از نمونه‌برداری نگهداری می‌شود تا در صورت نیاز، امکان بررسی مجدد و حل اختلاف فراهم باشد. نگهداری نمونه شاهد نشانه شفافیت کارگاه آنالیز است.',
    },
    {
      q: 'آیا می‌توانم هنگام آنالیز حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
    {
      q: 'آنالیز Fire Assay چقدر طول می‌کشد؟',
      a: 'زمان انجام آنالیز بسته به نوع نمونه و تعداد نمونه‌ها متفاوت است، اما معمولاً چند ساعت تا یک روز کاری زمان می‌برد. برای اطلاع دقیق، با ما تماس بگیرید.',
    },
  ];

  const toc = [
    { id: 'intro', label: 'چرا Fire Assay استاندارد طلایی است؟' },
    { id: 'principles', label: 'اصول علمی Fire Assay' },
    { id: 'steps', label: 'مراحل انجام آنالیز' },
    { id: 'witness', label: 'اهمیت نمونه شاهد' },
    { id: 'comparison', label: 'Fire Assay در مقابل روش‌های دیگر' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  return (
    <>
      {/* ===== JSON-LD: Service + Article + HowTo + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': 'https://aurixmetals.ir/services/fire-assay#service',
                name: 'آنالیز عیار طلا با روش Fire Assay',
                serviceType: 'آنالیز فلزات گرانبها',
                description:
                  'آنالیز دقیق عیار طلا، نقره، پلاتین و پالادیوم با روش Fire Assay (کوپلاسیون) در AurixMetals.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/fire-assay',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/fire-assay#article',
                headline:
                  'آنالیز عیار طلا با روش Fire Assay (دقیق‌ترین روش کوپلاسیون)',
                description:
                  'راهنمای کامل اصول علمی، مراحل و اهمیت روش Fire Assay در عیارسنجی فلزات گرانبها.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/fire-assay.jpg',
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
                mainEntityOfPage:
                  'https://aurixmetals.ir/services/fire-assay',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'HowTo',
                '@id': 'https://aurixmetals.ir/services/fire-assay#howto',
                name: 'مراحل آنالیز عیار طلا با روش Fire Assay',
                description:
                  'مراحل استاندارد آنالیز عیار طلا با روش Fire Assay شامل نمونه‌برداری، ذوب، کوپلاسیون و تصفیه نهایی.',
                step: [
                  {
                    '@type': 'HowToStep',
                    position: 1,
                    name: 'نمونه‌برداری و توزین',
                    text: 'نمونه‌برداری اصولی از بار و توزین دقیق نمونه انجام می‌شود.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 2,
                    name: 'ذوب با فلاکس و سرب',
                    text: 'نمونه با فلاکس مناسب و سرب ذوب می‌شود تا فلزات گرانبها جمع‌آوری شوند.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 3,
                    name: 'کوپلاسیون',
                    text: 'سرب از فلز گرانبها جدا می‌شود و دکمه فلز گرانبها به دست می‌آید.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 4,
                    name: 'تصفیه و توزین نهایی',
                    text: 'فلز گرانبها تصفیه و عیار نهایی با توزین دقیق تعیین می‌شود.',
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/fire-assay#faq',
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
                    name: 'آنالیز Fire Assay',
                    item: 'https://aurixmetals.ir/services/fire-assay',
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
          src="/images/aurix/services/fire-assay.jpg"
          alt="آنالیز عیار طلا با روش Fire Assay در AurixMetals"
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
            <span>آنالیز Fire Assay</span>
          </nav>
          <h1 className={styles.heroTitle}>
            آنالیز عیار طلا با روش Fire Assay
          </h1>
          <p className={styles.heroSub}>
            دقیق‌ترین روش کوپلاسیون برای تعیین عیار طلا، نقره، پلاتین و
            پالادیوم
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
              درخواست آنالیز عیار
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* مقدمه */}
            <section id="intro">
              <h2>چرا Fire Assay استاندارد طلایی عیارسنجی است؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                روش <strong>Fire Assay</strong> (کوپلاسیون) به عنوان{' '}
                <strong>استاندارد طلایی (Gold Standard)</strong> عیارسنجی فلزات
                گرانبها شناخته می‌شود. برخلاف روش‌های سطحی مانند XRF که فقط
                سطح نمونه را می‌سنجند، Fire Assay کل نمونه را در فرآیند حل
                می‌کند و عیار واقعی را با دقت بالا تعیین می‌نماید. به همین دلیل
                برای معاملات نهایی، تسویه و حل اختلاف، Fire Assay روش مرجع است.
              </p>
              <p>
                در AurixMetals آنالیز Fire Assay با تجهیزات استاندارد،
                نمونه‌برداری اصولی و نگهداری نمونه شاهد انجام می‌شود تا نتیجه
                آنالیز قابل اعتماد و قابل پیگیری باشد.
              </p>
              <p>
  علاوه بر طلا و نقره، آنالیز فلزات گروه پلاتین (پلاتین، پالادیوم، رودیوم و
  ایریدیوم) نیز با روش Fire Assay انجام می‌شود. برای جزئیات بیشتر، صفحه{' '}
  <Link href="/services/platinum-group" className={styles.inlineLink}>
    فرآوری PGMs
  </Link>{' '}
  را مطالعه کنید.
</p>
            </section>

            {/* اصول علمی */}
            <section id="principles">
              <h2>اصول علمی Fire Assay</h2>
              <div className={styles.goldDivider} />
              <p>
                Fire Assay ترکیبی از فرآیندهای پیرومتالورژی و شیمیایی است. در
                این روش، نمونه با فلاکس مناسب (مانند بوره، کربنات سدیم و اکسید
                سرب) در کوره ذوب می‌شود. سرب نقش جمع‌کننده فلزات گرانبها را
                ایفا می‌کند و آن‌ها را از ناخالصی‌ها جدا می‌نماید. سپس در مرحله
                کوپلاسیون، سرب از فلز گرانبها جدا شده و دکمه‌ای از فلز گرانبها
                به دست می‌آید که برای توزین نهایی آماده است.
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>فلاکس:</strong> ترکیبی از مواد شیمیایی که باعث ذوب
                  بهتر نمونه و جداسازی ناخالصی‌ها می‌شود.
                </li>
                <li>
                  <strong>سرب:</strong> فلزی که فلزات گرانبها را در خود جمع
                  می‌کند و از ناخالصی‌ها جدا می‌سازد.
                </li>
                <li>
                  <strong>کوپلاسیون:</strong> فرآیند جداسازی سرب از فلز گرانبها
                  با استفاده از بوته استخوانی یا روش‌های حرارتی.
                </li>
                <li>
                  <strong>تصفیه نهایی:</strong> فلز گرانبها با روش‌های شیمیایی
                  (مانند تیزاب) تصفیه و عیار نهایی تعیین می‌شود.
                </li>
              </ul>
            </section>

            {/* مراحل */}
            <section id="steps">
              <h2>مراحل انجام آنالیز Fire Assay</h2>
              <div className={styles.goldDivider} />
              <p>
                یک آنالیز Fire Assay اصولی شامل مراحل زیر است. توجه داشته باشید
                که جزئیات دقیق هر مرحله بسته به نوع نمونه و استاندارد کارگاه
                متفاوت است.
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>نمونه‌برداری و توزین</h3>
                <p>
                  نمونه‌برداری اصولی از بار انجام می‌شود و نمونه با ترازوی دقیق
                  توزین می‌گردد. نمونه شاهد نیز در این مرحله نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>ذوب با فلاکس و سرب</h3>
                <p>
                  نمونه با فلاکس مناسب و سرب در کوره ذوب می‌شود. فلزات گرانبها
                  توسط سرب جمع‌آوری و از ناخالصی‌ها جدا می‌شوند.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>کوپلاسیون</h3>
                <p>
                  سرب از فلز گرانبها جدا می‌شود و دکمه‌ای از فلز گرانبها (مانند
                  طلا و نقره) به دست می‌آید.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و توزین نهایی</h3>
                <p>
                  فلز گرانبها تصفیه و با ترازوی دقیق توزین می‌شود. عیار نهایی
                  بر اساس وزن اولیه و وزن نهایی محاسبه می‌گردد.
                </p>
              </div>
            </section>

            {/* نمونه شاهد */}
            <section id="witness">
              <h2>اهمیت نمونه شاهد و شفافیت</h2>
              <div className={styles.goldDivider} />
              <p>
                <strong>نمونه شاهد</strong> بخشی از نمونه اولیه است که پس از
                نمونه‌برداری نگهداری می‌شود. این کار امکان بررسی مجدد و حل
                اختلاف را فراهم می‌کند و نشانه شفافیت کارگاه آنالیز است. در
                AurixMetals نگهداری نمونه شاهد بخشی از فرآیند استاندارد است و
                حضور صاحب بار در مراحل کلیدی تشویق می‌شود.
              </p>
              <div className={styles.witnessBox}>
                <h3>مزایای نمونه شاهد</h3>
                <ul>
                  <li>امکان بررسی مجدد در صورت اختلاف</li>
                  <li>افزایش اعتماد و شفافیت فرآیند</li>
                  <li>قابلیت پیگیری نتایج آنالیز</li>
                </ul>
              </div>
            </section>

            {/* مقایسه */}
            <section id="comparison">
              <h2>Fire Assay در مقابل روش‌های دیگر</h2>
              <div className={styles.goldDivider} />
              <p>
                روش‌های مختلفی برای عیارسنجی طلا وجود دارد، اما هر کدام کاربرد و
                دقت متفاوتی دارند:
              </p>

              <div className={styles.compareTable}>
                <div className={styles.compareHeader}>
                  <span>روش</span>
                  <span>دقت</span>
                  <span>نوع</span>
                  <span>کاربرد</span>
                </div>
                <div className={styles.compareRow}>
                  <span>Fire Assay</span>
                  <span>بسیار بالا</span>
                  <span>مخرب</span>
                  <span>معاملات نهایی و تسویه</span>
                </div>
                <div className={styles.compareRow}>
                  <span>XRF</span>
                  <span>متوسط</span>
                  <span>غیرمخرب</span>
                  <span>بررسی سریع سطحی</span>
                </div>
                <div className={styles.compareRow}>
                  <span>سنگ محک</span>
                  <span>پایین</span>
                  <span>غیرمخرب</span>
                  <span>تخمین سریع</span>
                </div>
                <div className={styles.compareRow}>
                  <span>تیتراسیون</span>
                  <span>بالا</span>
                  <span>مخرب</span>
                  <span>آنالیز شیمیایی</span>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره آنالیز Fire Assay</h2>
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
                <h2>عیار دقیق طلای خود را بدانید</h2>
                <p>
                  برای آنالیز دقیق عیار طلا، نقره، پلاتین و پالادیوم با روش Fire
                  Assay با ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز عیار
                  </Link>
                  <Link href="/qalkari" className={styles.secondaryCta}>
                    خدمات قالکاری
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