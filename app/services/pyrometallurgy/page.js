// app/services/pyrometallurgy/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './pyrometallurgy.module.css';

export const metadata = {
  title: 'روش‌های حرارتی (پیرومتالورژی) در فرآوری فلزات گرانبها | AurixMetals',
  description:
    'پیرومتالورژی (Pyrometallurgy) یا روش‌های حرارتی، شامل ذوب، کوپلاسیون و قالکاری برای استحصال طلا، نقره و فلزات گروه پلاتین. راهنمای کامل اصول، تجهیزات و کاربردها در AurixMetals.',
  keywords: [
    'پیرومتالورژی',
    'روش‌های حرارتی',
    'Pyrometallurgy',
    'ذوب فلزات گرانبها',
    'کوپلاسیون',
    'قالکاری',
    'استحصال حرارتی طلا',
    'کوره القایی',
    'روش‌های حرارتی استحصال طلا',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/pyrometallurgy',
  },
  openGraph: {
    title: 'روش‌های حرارتی (پیرومتالورژی) در فرآوری فلزات گرانبها',
    description:
      'راهنمای کامل پیرومتالورژی: ذوب، کوپلاسیون و قالکاری برای استحصال فلزات گرانبها.',
    url: 'https://aurixmetals.ir/services/pyrometallurgy',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/process/thermal.jpg',
        width: 1200,
        height: 630,
        alt: 'روش‌های حرارتی (پیرومتالورژی) - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function PyrometallurgyPage() {
  const faqs = [
    {
      q: 'پیرومتالورژی (Pyrometallurgy) چیست؟',
      a: 'پیرومتالورژی یا روش‌های حرارتی، شاخه‌ای از متالورژی است که در آن فلزات از طریق فرآیندهای حرارتی در دمای بالا (ذوب، تصفیه و جداسازی) از ناخالصی‌ها جدا می‌شوند. در فرآوری فلزات گرانبها، پیرومتالورژی شامل ذوب، کوپلاسیون و قالکاری است.',
    },
    {
      q: 'مهم‌ترین فرآیندهای پیرومتالورژی در استحصال طلا کدام‌اند؟',
      a: 'مهم‌ترین فرآیندهای پیرومتالورژی در استحصال طلا عبارت‌اند از: ذوب با کمک ذوب، کوپلاسیون (جداسازی سرب)، قالکاری (ذوب و جداسازی حرارتی) و تصفیه حرارتی. این فرآیندها معمولاً به عنوان پیش‌فرآوری یا استحصال نهایی استفاده می‌شوند.',
    },
    {
      q: 'تفاوت پیرومتالورژی و هیدرومتالورژی چیست؟',
      a: 'پیرومتالورژی با دمای بالا (ذوب و جداسازی حرارتی) کار می‌کند، در حالی که هیدرومتالورژی با محلول‌های شیمیایی (حل کردن فلز در محلول) انجام می‌شود. پیرومتالورژی برای پیش‌فرآوری و ضایعات کارگاهی عالی است و هیدرومتالورژی برای استحصال نهایی و خاک‌های کم‌عیار.',
    },
    {
      q: 'کوره القایی چیست و چه نقشی در پیرومتالورژی دارد؟',
      a: 'کوره القایی (Induction Furnace) نوعی کوره برقی است که با استفاده از میدان مغناطیسی، فلز را سریع و یکنواخت ذوب می‌کند. این کوره در AurixMetals برای ذوب بارهای حاوی فلزات گرانبها استفاده می‌شود و مزایایی مانند سرعت بالا، کنترل دقیق دما و کاهش اکسیداسیون دارد.',
    },
    {
      q: 'آیا پیرومتالورژی برای محیط زیست خطرناک است؟',
      a: 'پیرومتالورژی در مقایسه با روش‌های شیمیایی، خطرات زیست‌محیطی کمتری دارد، زیرا از محلول‌های سمی استفاده نمی‌کند. با این حال، انتشار گازها و مدیریت سرباره نیاز به کنترل دارد. در AurixMetals تمام فرآیندهای حرارتی با رعایت استانداردهای زیست‌محیطی انجام می‌شود.',
    },
    {
      q: 'میزان بازیابی فلزات در روش‌های حرارتی چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی و روش انتخاب‌شده، راندمان بازیابی فلزات گرانبها در روش‌های حرارتی معمولاً بین ۹۵ تا ۹۹ درصد است.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'پیرومتالورژی چیست؟' },
    { id: 'principles', label: 'اصول علمی پیرومتالورژی' },
    { id: 'processes', label: 'فرآیندهای اصلی' },
    { id: 'equipment', label: 'تجهیزات مورد استفاده' },
    { id: 'applications', label: 'کاربردها در AurixMetals' },
    { id: 'pros-cons', label: 'مزایا و محدودیت‌ها' },
    { id: 'comparison', label: 'مقایسه با هیدرومتالورژی' },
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
                '@id': 'https://aurixmetals.ir/services/pyrometallurgy#service',
                name: 'روش‌های حرارتی (پیرومتالورژی)',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'خدمات تخصصی پیرومتالورژی شامل ذوب، کوپلاسیون و قالکاری برای استحصال فلزات گرانبها.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/pyrometallurgy',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/pyrometallurgy#article',
                headline:
                  'روش‌های حرارتی (پیرومتالورژی) در فرآوری فلزات گرانبها',
                description:
                  'راهنمای کامل پیرومتالورژی: اصول علمی، فرآیندها، تجهیزات و کاربردها.',
                image: [
                  'https://aurixmetals.ir/images/aurix/process/thermal.jpg',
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
                  'https://aurixmetals.ir/services/pyrometallurgy',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'HowTo',
                '@id': 'https://aurixmetals.ir/services/pyrometallurgy#howto',
                name: 'مراحل کلی پیرومتالورژی (روش‌های حرارتی)',
                description:
                  'مراحل عمومی استحصال فلزات گرانبها با روش‌های حرارتی شامل آماده‌سازی، ذوب، جداسازی و تصفیه.',
                step: [
                  {
                    '@type': 'HowToStep',
                    position: 1,
                    name: 'آماده‌سازی و نمونه‌برداری',
                    text: 'بار ورودی آنالیز و نمونه‌برداری می‌شود.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 2,
                    name: 'ذوب با کمک ذوب',
                    text: 'بار با کمک ذوب مناسب در کوره ذوب می‌شود.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 3,
                    name: 'جداسازی و کوپلاسیون',
                    text: 'فلزات گرانبها از ناخالصی‌ها جدا می‌شوند.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 4,
                    name: 'تصفیه نهایی',
                    text: 'فلز گرانبها تصفیه و با خلوص استاندارد تحویل داده می‌شود.',
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/pyrometallurgy#faq',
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
                    name: 'روش‌های حرارتی (پیرومتالورژی)',
                    item: 'https://aurixmetals.ir/services/pyrometallurgy',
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
          src="/images/aurix/process/thermal.jpg"
          alt="روش‌های حرارتی (پیرومتالورژی) در AurixMetals"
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
            <Link href="/services">خدمات</Link>
            <span>/</span>
            <span>روش‌های حرارتی (پیرومتالورژی)</span>
          </nav>
          <h1 className={styles.heroTitle}>
            روش‌های حرارتی (پیرومتالورژی)
          </h1>
          <p className={styles.heroSub}>
            ذوب، کوپلاسیون و قالکاری — استحصال فلزات گرانبها با روش‌های حرارتی
            پیشرفته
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
              مشاوره رایگان
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* پیرومتالورژی چیست */}
            <section id="what-is">
              <h2>پیرومتالورژی (Pyrometallurgy) چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>پیرومتالورژی</strong> (یا روش‌های حرارتی) شاخه‌ای از
                متالورژی است که در آن فلزات از طریق فرآیندهای حرارتی در دمای
                بالا (ذوب، تصفیه و جداسازی) از ناخالصی‌ها جدا می‌شوند. در
                فرآوری فلزات گرانبها، پیرومتالورژی شامل فرآیندهایی مانند{' '}
                <strong>ذوب با کمک ذوب</strong>، <strong>کوپلاسیون</strong> و{' '}
                <strong>قالکاری</strong> است.
              </p>
              <p>
                این روش‌ها به دلیل سرعت بالا، راندمان خوب و عدم استفاده از
                محلول‌های شیمیایی سمی، در صنعت طلا و فلزات گرانبها جایگاه ویژه‌ای
                دارند. در AurixMetals، پیرومتالورژی به عنوان یکی از ارکان اصلی
                فرآوری فلزات گرانبها استفاده می‌شود.
              </p>
            </section>

            {/* اصول علمی */}
            <section id="principles">
              <h2>اصول علمی پیرومتالورژی</h2>
              <div className={styles.goldDivider} />
              <p>
                پیرومتالورژی بر پایه چند اصل علمی استوار است:
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>ذوب:</strong> تبدیل جامد به مایع با افزایش دما. در
                  این فرآیند، ناخالصی‌ها از فلزات گرانبها جدا می‌شوند.
                </li>
                <li>
                  <strong>کمک ذوب:</strong> ماده‌ای که به بار اضافه
                  می‌شود تا نقطه ذوب را پایین بیاورد و ناخالصی‌ها را به شکل
                  سرباره جدا کند.
                </li>
                <li>
                  <strong>سرباره (Slag):</strong> لایه‌ای از ناخالصی‌ها که روی
                  مذاب جمع می‌شود و قابل جداسازی است.
                </li>
                <li>
                  <strong>کوپلاسیون:</strong> فرآیند جداسازی سرب از فلز گرانبها
                  با استفاده از بوته استخوانی یا روش‌های حرارتی.
                </li>
                <li>
                  <strong>تصفیه حرارتی:</strong> افزایش خلوص فلز گرانبها با
                  روش‌های حرارتی (مانند ذوب مجدد یا اکسیداسیون).
                </li>
              </ul>
            </section>

            {/* فرآیندهای اصلی */}
            <section id="processes">
              <h2>فرآیندهای اصلی پیرومتالورژی</h2>
              <div className={styles.goldDivider} />
              <p>
                مهم‌ترین فرآیندهای پیرومتالورژی در فرآوری فلزات گرانبها
                عبارت‌اند از:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>فرآیند ۱</span>
                <h3> ذوب (Smelting) </h3>
                <p>
                 در این روش مواد حاوی فلزات گران‌بها در کوره‌های صنعتی حرارت داده می‌شوند تا به حالت مذاب تبدیل شوند. ذوب برای تولید شمش، جداسازی سرباره و جمع‌آوری فلزات گران‌بها کاربرد دارد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>فرآیند ۲</span>
                <h3> تشویه (Roasting)</h3>
                <p>
                 تشویه فرآیندی حرارتی است که معمولاً در حضور هوا یا گازهای کنترل‌شده انجام می‌شود. هدف آن تغییر ساختار کانی‌ها، اکسیداسیون ترکیبات سولفیدی و آماده‌سازی مواد معدنی برای مراحل بعدی بازیابی است.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>فرآیند ۳</span>
                <h3> کوپلاسیون (Cupellation)</h3>
                <p>
                کوپلاسیون روشی متداول در آنالیز و عیارسنجی فلزات گران‌بهاست که در آن فلزاتی مانند سرب اکسید شده و از فلزات گران‌بها جدا می‌شوند. این روش در آزمایش‌های تعیین عیار طلا و نقره اهمیت ویژه‌ای دارد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>فرآیند ۴</span>
                <h3> ذوب احیایی (Reduction Smelting)</h3>
                <p>
               در این روش با ایجاد شرایط احیایی مناسب، برخی ترکیبات فلزی به فاز فلزی تبدیل می‌شوند. این تکنیک در بازیابی فلزات از مواد اکسیدی و فرآوری برخی پسماندهای صنعتی کاربرد دارد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>فرآیند ۵</span>
                <h3>تصفیه حرارتی</h3>
                <p>
                 در تصفیه حرارتی از اختلاف رفتار شیمیایی و فیزیکی عناصر در دماهای بالا برای کاهش ناخالصی‌ها و افزایش خلوص فلزات استفاده می‌شود.
                </p>
              </div>
            </section>

            {/* تجهیزات */}
            <section id="equipment">
              <h2>تجهیزات مورد استفاده در پیرومتالورژی</h2>
              <div className={styles.goldDivider} />
              <p>
                در AurixMetals، از تجهیزات پیشرفته برای فرآیندهای حرارتی
                استفاده می‌شود:
              </p>
              <div className={styles.equipmentGrid}>
                {[
                  { icon: '🔥', title: 'کوره القایی', desc: 'ذوب سریع و یکنواخت با میدان مغناطیسی' },
                  { icon: '🏭', title: 'کوره بوته‌ای', desc: 'مناسب برای ذوب بارهای کوچک و نمونه‌برداری' },
                  { icon: '🧪', title: 'بوته استخوانی', desc: 'برای کوپلاسیون و جداسازی سرب' },
                  { icon: '⚖️', title: 'ترازوی دیجیتال دقیق', desc: 'توزین دقیق بار و فلزات گرانبها' },
                  { icon: '🌡️', title: 'کنترل دقیق دما', desc: 'تنظیم دمای کوره برای بهینه‌سازی فرآیند' },
                  { icon: '💨', title: 'سیستم تهویه', desc: 'مدیریت گازها و بخارات فرآیندی' },
                ].map((item) => (
                  <div key={item.title} className={styles.equipmentCard}>
                    <span className={styles.equipmentIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* کاربردها */}
            <section id="applications">
              <h2>کاربردهای پیرومتالورژی در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                در AurixMetals، روش‌های حرارتی (پیرومتالورژی) در موارد زیر
                استفاده می‌شوند:
              </p>
              <ul className={styles.list}>
                <li>
                   روش‌های حرارتی یکی از پایه‌های اصلی فناوری‌های نوین فرآوری فلزات گران‌بها محسوب می‌شوند. انتخاب روش مناسب به نوع خوراک، ترکیب شیمیایی، عیار فلزات و هدف نهایی فرآوری بستگی دارد. ترکیب صحیح روش‌های پیرومتالورژی و هیدرومتالورژی می‌تواند نقش مؤثری در افزایش راندمان بازیابی و بهبود کیفیت محصول نهایی داشته باشد.
                 
                </li>
                <li>
                  
Aurix Metals با تمرکز بر فناوری‌های نوین فرآوری و بازیابی فلزات گران‌بها، در مسیر توسعه راهکارهای تخصصی برای صنعت معدن و متالورژی فعالیت می‌کند.
                </li>
                
              </ul>
            </section>

            {/* مزایا و محدودیت‌ها */}
            <section id="pros-cons">
              <h2>مزایا و محدودیت‌های پیرومتالورژی</h2>
              <div className={styles.goldDivider} />
              <div className={styles.prosConsGrid}>
                <div className={styles.prosCard}>
                  <h3>✅ مزایا</h3>
                  <ul>
                    <li>سرعت بالا در فرآوری</li>
                    <li>عدم استفاده از محلول‌های شیمیایی سمی</li>
                    <li>راندمان بازیابی بالا (۹۵-۹۹٪)</li>
                    <li>مناسب برای پیش‌فرآوری ضایعات</li>
                    <li>قابلیت فرآوری بارهای ناهمگن</li>
                  </ul>
                </div>
                <div className={styles.consCard}>
                  <h3>⚠️ محدودیت‌ها</h3>
                  <ul>
                    <li>نیاز به تجهیزات حرارتی پیشرفته</li>
                    <li>مصرف انرژی بالا</li>
                    <li>انتشار گازها (نیاز به تهویه)</li>
                    <li>مناسب نبودن برای خاک‌های کم‌عیار</li>
                    <li>نیاز به تخصص بالا برای کنترل فرآیند</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* مقایسه */}
            <section id="comparison">
              <h2>مقایسه پیرومتالورژی و هیدرومتالورژی</h2>
              <div className={styles.goldDivider} />
              <div className={styles.compareTable}>
                <div className={styles.compareHeader}>
                  <span>ویژگی</span>
                  <span>پیرومتالورژی (حرارتی)</span>
                  <span>هیدرومتالورژی (شیمیایی)</span>
                </div>
                <div className={styles.compareRow}>
                  <span>روش</span>
                  <span>ذوب و جداسازی حرارتی</span>
                  <span>حل کردن در محلول</span>
                </div>
                <div className={styles.compareRow}>
                  <span>دما</span>
                  <span>بالا (۱۰۰۰-۱۵۰۰°C)</span>
                  <span>پایین (دمای اتاق تا ۱۰۰°C)</span>
                </div>
                <div className={styles.compareRow}>
                  <span>مناسب برای</span>
                  <span>خاک پرعیار و کنسانتره</span>
                  <span>خاک کم‌عیار</span>
                </div>
                <div className={styles.compareRow}>
                  <span>راندمان</span>
                  <span>۹۵-۹۹٪</span>
                  <span>۹۵-۹۹٪</span>
                </div>
                <div className={styles.compareRow}>
                  <span>خطرات زیست‌محیطی</span>
                  <span>کمتر (بدون محلول سمی)</span>
                  <span>بیشتر (پساب شیمیایی)</span>
                </div>
                <div className={styles.compareRow}>
                  <span>هزینه تجهیزات</span>
                  <span>بالا</span>
                  <span>متوسط</span>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره پیرومتالورژی</h2>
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
                <h2>بار حاوی فلزات گرانبهای خود را برای آنالیز ارسال کنید</h2>
                <p>
                  برای مشاوره رایگان و انتخاب بهترین روش فرآوری (حرارتی یا
                  شیمیایی) با ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
                  </Link>
                  <Link href="/services/methods" className={styles.secondaryCta}>
                    همه روش‌های فرآوری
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