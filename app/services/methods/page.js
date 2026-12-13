// app/services/methods/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'روش‌های فرآوری فلزات گرانبها | حرارتی، شیمیایی و فیزیکی | AurixMetals',
  description:
    'راهنمای کامل روش‌های فرآوری فلزات گرانبها: قالکاری (حرارتی)، تیزاب سلطانی و سیانیدی (شیمیایی)، خردایش و جداسازی (فیزیکی) و آنالیز Fire Assay. انتخاب بهترین روش برای بار شما در AurixMetals.',
  keywords: [
    'روش‌های فرآوری فلزات گرانبها',
    'روش‌های استحصال طلا',
    'قالکاری',
    'روش سیانیدی',
    'تیزاب سلطانی',
    'روش‌های فیزیکی',
    'آنالیز Fire Assay',
    'پیرومتالورژی',
    'هیدرومتالورژی',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/methods',
  },
  openGraph: {
    title: 'روش‌های فرآوری فلزات گرانبها | AurixMetals',
    description:
      'راهنمای کامل روش‌های فرآوری فلزات گرانبها: حرارتی، شیمیایی، فیزیکی و آنالیز.',
    url: 'https://aurixmetals.ir/services/methods',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/methods/thermal.jpg',
        width: 1200,
        height: 630,
        alt: 'روش‌های فرآوری فلزات گرانبها - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function MethodsPage() {
  // ===== دسته‌بندی روش‌ها =====
  const thermalMethods = [
    {
      icon: '🔥',
      title: 'قالکاری (پیرومتالورژی)',
      desc: 'ذوب و جداسازی حرارتی فلزات گرانبها از ناخالصی‌ها با کمک ذوب مناسب',
      link: '/qalkari',
    },
    {
      icon: '🏭',
      title: 'ذوب و جداسازی',
      desc: 'ذوب بار ورودی در کوره‌های پیشرفته برای جداسازی فلزات گرانبها',
      link: '/services/gold-extraction',
    },
  ];

  const chemicalMethods = [
    {
      icon: '🧪',
      title: 'تیزاب سلطانی (Aqua Regia)',
      desc: 'حل کردن طلا در مخلوط اسید کلریدریک و نیتریک — مناسب برای بارهای پر عیار‌ ',
      link: '/services/gold-extraction',
    },
    {
      icon: '♻️',
      title: 'روش سیانیدی (CIL/CIP)',
      desc: 'حل کردن طلا در محلول سیانید — اقتصادی‌ترین روش برای خاک کم‌عیار',
      link: '/services/gold-extraction',
    },
    {
      icon: '🌿',
      title: 'روش‌های غیرسیانیدی',
      desc: 'روش‌های دوستدار محیط زیست با تیوسولفات و تیواوره',
      link: '/services/gold-extraction',
    },
  ];

  const physicalMethods = [
    {
      icon: '⚙️',
      title: 'خردایش و آسیاب',
      desc: 'خرد کردن بار ورودی برای افزایش سطح تماس در مراحل بعدی',
      link: '/services/e-waste-recycling',
    },
    {
      icon: '🔍',
      title: 'جداسازی مکانیکی',
      desc: 'جداسازی اجزای غیرفلزی (پلاستیک، سرامیک) از فلزات',
      link: '/services/e-waste-recycling',
    },
    {
      icon: '💎',
      title: 'جداسازی سنگ جواهر',
      desc: 'جداسازی تخصصی سنگ‌های قیمتی از طلای سفید و آلیاژها',
      link: '/services/gemstone-separation',
    },
  ];

  const assayMethods = [
    {
      icon: '🔬',
      title: 'آنالیز Fire Assay',
      desc: 'دقیق‌ترین روش عیارسنجی طلا، نقره و فلزات گرانبها',
      link: '/services/fire-assay',
    },
    {
      icon: '📊',
      title: 'آنالیز XRF',
      desc: 'روش سریع و غیرمخرب برای بررسی سطحی عیار',
      link: '/services/fire-assay',
    },
  ];

  const faqs = [
    {
      q: 'کدام روش فرآوری برای بار من مناسب است؟',
      a: 'انتخاب روش بستگی به نوع بار، عیار و حجم دارد. برای ضایعات کارگاهی و براده‌ها، قالکاری بهترین گزینه است. برای خاک معدنی کم‌عیار، روش سیانیدی اقتصادی‌تر است. برای ضایعات الکترونیکی، ترکیب قالکاری و استحصال شیمیایی راندمان بالایی دارد. در AurixMetals پس از آنالیز بار، بهترین روش پیشنهاد می‌شود.',
    },
    {
      q: 'تفاوت روش‌های حرارتی و شیمیایی چیست؟',
      a: 'روش‌های حرارتی (پیرومتالورژی) مانند قالکاری، با ذوب و جداسازی در دمای بالا انجام می‌شوند و برای پیش‌فرآوری عالی هستند. روش‌های شیمیایی (هیدرومتالورژی) مانند تیزاب و سیانیدی، با حل کردن فلز در محلول انجام می‌شوند و برای استحصال نهایی استفاده می‌شوند.',
    },
    {
      q: 'آیا روش‌های فرآوری برای محیط زیست خطرناک هستند؟',
      a: 'برخی روش‌های شیمیایی (مانند سیانیدی و تیزاب) نیاز به مدیریت زیست‌محیطی دقیق دارند. در AurixMetals تمام فرآیندها با رعایت استانداردهای زیست‌محیطی و مدیریت صحیح پساب انجام می‌شوند. همچنین روش‌های غیرسیانیدی به عنوان گزینه‌های دوستدار محیط زیست ارائه می‌شوند.',
    },
    {
      q: 'چرا آنالیز قبل از فرآوری مهم است؟',
      a: 'آنالیز دقیق عیار بار ورودی، مبنای انتخاب روش فرآوری و محاسبه تسویه نهایی است. با آنالیز Fire Assay، عیار واقعی طلا و فلزات گرانبها با دقت بالا تعیین می‌شود و از اختلاف و هدر رفت جلوگیری می‌گردد.',
    },
    {
      q: 'آیا می‌توانم روش فرآوری را خودم انتخاب کنم؟',
      a: 'شما می‌توانید نظر خود را مطرح کنید، اما انتخاب نهایی روش بر اساس آنالیز بار و نظر کارشناسان AurixMetals انجام می‌شود تا بهترین راندمان و کمترین هدر رفت حاصل گردد.',
    },
  ];

  return (
    <>
      {/* ===== JSON-LD: WebPage + ItemList + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': 'https://aurixmetals.ir/services/methods#webpage',
                name: 'روش‌های فرآوری فلزات گرانبها',
                description:
                  'راهنمای کامل روش‌های فرآوری فلزات گرانبها: حرارتی، شیمیایی، فیزیکی و آنالیز.',
                url: 'https://aurixmetals.ir/services/methods',
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'ItemList',
                  name: 'روش‌های فرآوری AurixMetals',
                  itemListElement: [
                    ...thermalMethods.map((s, i) => ({
                      '@type': 'ListItem',
                      position: i + 1,
                      name: s.title,
                      description: s.desc,
                      url: `https://aurixmetals.ir${s.link}`,
                    })),
                    ...chemicalMethods.map((s, i) => ({
                      '@type': 'ListItem',
                      position: thermalMethods.length + i + 1,
                      name: s.title,
                      description: s.desc,
                      url: `https://aurixmetals.ir${s.link}`,
                    })),
                    ...physicalMethods.map((s, i) => ({
                      '@type': 'ListItem',
                      position:
                        thermalMethods.length + chemicalMethods.length + i + 1,
                      name: s.title,
                      description: s.desc,
                      url: `https://aurixmetals.ir${s.link}`,
                    })),
                    ...assayMethods.map((s, i) => ({
                      '@type': 'ListItem',
                      position:
                        thermalMethods.length +
                        chemicalMethods.length +
                        physicalMethods.length +
                        i +
                        1,
                      name: s.title,
                      description: s.desc,
                      url: `https://aurixmetals.ir${s.link}`,
                    })),
                  ],
                },
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/methods#faq',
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
                    name: 'روش‌های فرآوری',
                    item: 'https://aurixmetals.ir/services/methods',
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
    src="/images/aurix/methods/thermal.jpg"
    alt="روش‌های فرآوری فلزات گرانبها در AurixMetals"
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
            <span>روش‌های فرآوری</span>
          </nav>
          <h1 className={styles.heroTitle}>روش‌های فرآوری فلزات گرانبها</h1>
          <p className={styles.heroSub}>
            از روش‌های حرارتی و شیمیایی تا فیزیکی و آنالیز — انتخاب بهترین روش
            برای بار شما
          </p>
        </div>
      </section>

      <div className={styles.container}>
        {/* ===== مقدمه ===== */}
        <section className={styles.introSection}>
          <p className={styles.introText}>
            انتخاب روش فرآوری مناسب، کلید دستیابی به بالاترین راندمان و کمترین
            هدر رفت است. در AurixMetals، پس از آنالیز دقیق بار ورودی، بهترین روش
            (یا ترکیبی از روش‌ها) برای دستیابی به حداکثر بازیابی انتخاب می‌شود.
            در این صفحه، چهار دسته اصلی روش‌های فرآوری را معرفی می‌کنیم.
          </p>
        </section>

        {/* ===== روش‌های حرارتی ===== */}
        <section className={styles.categorySection}>
          <div className={styles.categoryHeader}>
            <h2>🔥 روش‌های حرارتی (پیرومتالورژی)</h2>
            <div className={styles.goldDivider} />
            <p className={styles.categoryDesc}>
              ذوب و جداسازی فلزات گرانبها در دمای بالا — مناسب برای پیش‌فرآوری و
              ضایعات کارگاهی
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {thermalMethods.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.methodCard}
              >
                <span className={styles.methodIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.methodLink}>مشاهده جزئیات ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== روش‌های شیمیایی ===== */}
        <section className={styles.categorySection}>
          <div className={styles.categoryHeader}>
            <h2>🧪 روش‌های شیمیایی (هیدرومتالورژی)</h2>
            <div className={styles.goldDivider} />
            <p className={styles.categoryDesc}>
              حل کردن فلزات گرانبها در محلول‌های شیمیایی — مناسب برای استحصال
              نهایی
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {chemicalMethods.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.methodCard}
              >
                <span className={styles.methodIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.methodLink}>مشاهده جزئیات ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== روش‌های فیزیکی ===== */}
        <section className={styles.categorySection}>
          <div className={styles.categoryHeader}>
            <h2>⚙️ روش‌های فیزیکی و مکانیکی</h2>
            <div className={styles.goldDivider} />
            <p className={styles.categoryDesc}>
              خردایش، جداسازی و آماده‌سازی بار ورودی برای مراحل بعدی
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {physicalMethods.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.methodCard}
              >
                <span className={styles.methodIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.methodLink}>مشاهده جزئیات ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== روش‌های آنالیز ===== */}
        <section className={styles.categorySection}>
          <div className={styles.categoryHeader}>
            <h2>🔬 روش‌های آنالیز و عیارسنجی</h2>
            <div className={styles.goldDivider} />
            <p className={styles.categoryDesc}>
              تعیین دقیق عیار فلزات گرانبها قبل و بعد از فرآوری
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {assayMethods.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.methodCard}
              >
                <span className={styles.methodIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.methodLink}>مشاهده جزئیات ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== جدول مقایسه ===== */}
        <section className={styles.summarySection}>
          <h2>مقایسه روش‌های فرآوری</h2>
          <div className={styles.goldDivider} />
          <div className={styles.summaryTable}>
            <div className={styles.summaryHeader}>
              <span>روش</span>
              <span>نوع</span>
              <span>مناسب برای</span>
              <span>مزیت اصلی</span>
            </div>
            <div className={styles.summaryRow}>
              <span>قالکاری</span>
              <span>حرارتی</span>
              <span>ضایعات کارگاهی، الکترونیکی</span>
              <span>کاهش هدر رفت و پیش‌فرآوری</span>
            </div>
            <div className={styles.summaryRow}>
              <span>سیانیدی</span>
              <span>شیمیایی</span>
              <span>خاک معدنی کم‌عیار</span>
              <span>اقتصادی در مقیاس بزرگ</span>
            </div>
            <div className={styles.summaryRow}>
              <span>تیزاب سلطانی</span>
              <span>شیمیایی</span>
              <span>ضایعات الکترونیکی</span>
              <span>سرعت و راندمان بالا</span>
            </div>
            <div className={styles.summaryRow}>
              <span>غیرسیانیدی</span>
              <span>شیمیایی</span>
              <span>پروژه‌های زیست‌محیطی</span>
              <span>سمیت کمتر</span>
            </div>
            <div className={styles.summaryRow}>
              <span>خردایش و جداسازی</span>
              <span>فیزیکی</span>
              <span>همه بارها</span>
              <span>آماده‌سازی اولیه</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Fire Assay</span>
              <span>آنالیز</span>
              <span>تعیین عیار دقیق</span>
              <span>دقت بالا</span>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className={styles.faqSection}>
          <h2>سوالات متداول درباره روش‌های فرآوری</h2>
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

        {/* ===== CTA ===== */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <h2>نمی‌دانید کدام روش برای بار شما مناسب است؟</h2>
            <p>
              بار خود را برای آنالیز اولیه ارسال کنید تا بهترین روش فرآوری به
              شما پیشنهاد شود. مشاوره اولیه رایگان است.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.primaryCta}>
                درخواست آنالیز بار
              </Link>
              <Link href="/services" className={styles.secondaryCta}>
                همه خدمات
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}