// app/services/gold-extraction/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './gold-extraction.module.css';

export const metadata = {
  title: 'روش‌های استحصال طلا | مقایسه سیانیدی، تیزاب، قالکاری و غیرسیانیدی | AurixMetals',
  description:
    'مقایسه جامع روش‌های استحصال طلا: سیانیدی (CIL/CIP)، تیزاب سلطانی، قالکاری و روش‌های غیرسیانیدی. کدام روش برای خاک معدن، ضایعات الکترونیکی و ضایعات کارگاهی مناسب است؟ راهنمای تخصصی AurixMetals.',
  keywords: [
    'استحصال طلا',
    'روش سیانیدی طلا',
    'تیزاب سلطانی',
    'استخراج طلا از خاک',
    'روش غیرسیانیدی',
    'CIL CIP',
    'استحصال طلا از ضایعات',
    'قالکاری',
    'روش‌های استخراج طلا',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/gold-extraction',
  },
  openGraph: {
    title: 'روش‌های استحصال طلا | مقایسه سیانیدی، تیزاب، قالکاری و غیرسیانیدی',
    description:
      'راهنمای تخصصی مقایسه روش‌های استحصال طلا برای خاک معدن، ضایعات الکترونیکی و ضایعات کارگاهی.',
    url: 'https://aurixmetals.ir/services/gold-extraction',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/methods/cyanide.jpg',
        width: 1200,
        height: 630,
        alt: 'روش‌های استحصال طلا - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function GoldExtractionPage() {
  const faqs = [
    {
      q: 'بهترین روش استحصال طلا کدام است؟',
      a: 'بهترین روش به نوع بار ورودی بستگی دارد: برای خاک معدنی کم‌عیار و حجم بالا، روش سیانیدی (CIL/CIP) اقتصادی‌ترین گزینه است. برای ضایعات کارگاهی و براده‌ها، قالکاری بهترین پیش‌فرآوری است. برای ضایعات الکترونیکی، ترکیب قالکاری و تیزاب سلطانی راندمان بالایی دارد و برای پروژه‌های حساس به محیط زیست، روش‌های غیرسیانیدی توصیه می‌شود.',
    },
    {
      q: 'روش سیانیدی استحصال طلا چگونه کار می‌کند؟',
      a: 'در روش سیانیدی، طلا در محلول رقیق سیانید سدیم حل می‌شود و سپس با استفاده از کربن فعال (CIP) یا رزین (CIL) از محلول جدا و بازیابی می‌شود. این روش برای خاک‌های کم‌عیار با حجم بالا بسیار اقتصادی است.',
    },
    {
      q: 'آیا تیزاب سلطانی برای استحصال طلا خطرناک است؟',
      a: 'بله، تیزاب سلطانی (مخلوط اسید کلریدریک و اسید نیتریک) بسیار خورنده و خطرناک است و تنها باید در آزمایشگاه مجهز با تهویه مناسب و تجهیزات ایمنی کامل استفاده شود. استفاده خانگی و بدون تجهیزات می‌تواند بسیار پرخطر باشد.',
    },
    {
      q: 'روش غیرسیانیدی چیست و چه مزیتی دارد؟',
      a: 'روش‌های غیرسیانیدی از مواد جایگزین مانند تیوسولفات، تیواوره یا ترکیبات پلیمری برای حل کردن طلا استفاده می‌کنند. مزیت اصلی آن‌ها کاهش خطرات زیست‌محیطی و سمیت است و برای پروژه‌هایی که استانداردهای زیست‌محیطی سخت‌گیرانه دارند مناسب‌ترند.',
    },
    {
      q: 'قالکاری چه نقشی در استحصال طلا دارد؟',
      a: 'قالکاری به عنوان پیش‌فرآوری، پلاستیک‌ها و عناصر مزاحم را حذف می‌کند و فلزات گرانبها را در یک فاز متمرکز می‌کند. این کار راندمان استحصال نهایی (حتی در روش‌های شیمیایی) را به‌شدت بالا می‌برد و هدر رفت را کاهش می‌دهد.',
    },
    {
      q: 'برای ضایعات الکترونیکی کدام روش مناسب‌تر است؟',
      a: 'برای بردهای الکترونیکی، ابتدا قالکاری برای حذف پلاستیک‌ها و عناصر مزاحم انجام می‌شود و سپس استحصال شیمیایی نهایی (مانند تیزاب سلطانی) صورت می‌گیرد. این ترکیب، راندمان بازیابی طلا را تا ۹۵-۹۹٪ افزایش می‌دهد.',
    },
  ];

  const toc = [
    { id: 'intro', label: 'مقدمه: انتخاب روش مناسب' },
    { id: 'cyanide', label: 'روش سیانیدی (CIL/CIP)' },
    { id: 'aqua-regia', label: 'روش تیزاب سلطانی' },
    { id: 'qalkari', label: 'روش قالکاری' },
    { id: 'non-cyanide', label: 'روش‌های غیرسیانیدی' },
    { id: 'comparison', label: 'جدول مقایسه روش‌ها' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  return (
    <>
      {/* ===== JSON-LD: Article + HowTo + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/gold-extraction#article',
                headline:
                  'مقایسه جامع روش‌های استحصال طلا (سیانیدی، تیزاب، قالکاری و غیرسیانیدی)',
                description:
                  'راهنمای تخصصی مقایسه روش‌های استحصال طلا برای خاک معدن، ضایعات الکترونیکی و ضایعات کارگاهی.',
                image: [
                  'https://aurixmetals.ir/images/aurix/methods/cyanide.jpg',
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
                  'https://aurixmetals.ir/services/gold-extraction',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'HowTo',
                '@id': 'https://aurixmetals.ir/services/gold-extraction#howto',
                name: 'مراحل کلی استحصال طلا',
                description:
                  'مراحل عمومی استحصال طلا از بار ورودی شامل آماده‌سازی، حل‌سازی، جداسازی و تصفیه نهایی.',
                step: [
                  {
                    '@type': 'HowToStep',
                    position: 1,
                    name: 'آماده‌سازی و آنالیز بار ورودی',
                    text: 'نوع بار (خاک، ضایعات الکترونیکی، براده) و عیار تقریبی آن تعیین می‌شود.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 2,
                    name: 'انتخاب روش استحصال',
                    text: 'بر اساس نوع بار و عیار، روش سیانیدی، تیزاب، قالکاری یا غیرسیانیدی انتخاب می‌شود.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 3,
                    name: 'حل‌سازی و جداسازی',
                    text: 'طلا از مواد همراه جدا و وارد محلول یا فاز مذاب می‌شود.',
                  },
                  {
                    '@type': 'HowToStep',
                    position: 4,
                    name: 'تصفیه نهایی',
                    text: 'طلا با روش‌های شیمیایی یا الکترولیز به خلوص استاندارد می‌رسد.',
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/gold-extraction#faq',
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
                    name: 'استحصال طلا',
                    item: 'https://aurixmetals.ir/services/gold-extraction',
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
          src="/images/aurix/methods/cyanide.jpg"
          alt="روش‌های استحصال طلا در AurixMetals"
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
            <span>استحصال طلا</span>
          </nav>
          <h1 className={styles.heroTitle}>
            مقایسه جامع روش‌های استحصال طلا
          </h1>
          <p className={styles.heroSub}>
            سیانیدی، تیزاب سلطانی، قالکاری و غیرسیانیدی — کدام روش برای بار
            شما مناسب است؟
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
              مشاوره انتخاب روش
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* مقدمه */}
            <section id="intro">
              <h2>انتخاب روش مناسب استحصال طلا</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                هیچ روش واحدی برای استحصال طلا وجود ندارد. انتخاب روش درست به
                سه عامل بستگی دارد: <strong>نوع بار ورودی</strong> (خاک معدن،
                ضایعات الکترونیکی، براده کارگاهی)، <strong>عیار تقریبی</strong> و{' '}
                <strong>محدودیت‌های زیست‌محیطی و اقتصادی</strong>. در این
                راهنما، چهار روش اصلی استحصال طلا را مقایسه می‌کنیم.
              </p>
              <p>
                در AurixMetals پیش از انتخاب روش، بار ورودی شما آنالیز می‌شود و
                سپس اقتصادی‌ترین و کم‌ هدر رفت‌ترین روش پیشنهاد می‌گردد.
              </p>
              <p>
  برای اطلاعات جامع‌تر درباره فرآوری طلا، صفحه{' '}
  <Link href="/services/gold" className={styles.inlineLink}>
    فرآوری طلا
  </Link>{' '}
  را مطالعه کنید.
</p>
            </section>

            {/* روش سیانیدی */}
            <section id="cyanide">
              <h2>روش سیانیدی (CIL/CIP)</h2>
              <div className={styles.goldDivider} />
              <p>
                روش سیانیدی رایج‌ترین روش استحصال طلا در مقیاس صنعتی و معدنی
                است. در این روش، طلا در محلول رقیق سیانید سدیم حل می‌شود و سپس
                با استفاده از کربن فعال (CIP) یا رزین (CIL) از محلول جدا و
                بازیابی می‌گردد.
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>مناسب برای:</strong> خاک معدنی کم‌عیار با حجم بالا
                </li>
                <li>
                  <strong>مزیت:</strong> اقتصادی‌ترین گزینه در مقیاس بزرگ
                </li>
                <li>
                  <strong>محدودیت:</strong> نیاز به تجهیزات صنعتی و مدیریت
                  زیست‌محیطی دقیق
                </li>
              </ul>
            </section>

            {/* تیزاب */}
            <section id="aqua-regia">
              <h2>روش تیزاب سلطانی (Aqua Regia)</h2>
              <div className={styles.goldDivider} />
              <p>
                تیزاب سلطانی مخلوطی از اسید کلریدریک و اسید نیتریک است که طلا را
                در خود حل می‌کند. این روش بیشتر در آزمایشگاه‌ها و کارگاه‌های
                کوچک برای استحصال طلا از ضایعات الکترونیکی و براده‌های
                غنی‌شده استفاده می‌شود.
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>مناسب برای:</strong> ضایعات الکترونیکی و بارهای
                 پرعیار
                </li>
                <li>
                  <strong>مزیت:</strong> سرعت بالا و راندمان خوب در مقیاس کوچک
                </li>
                <li>
                  <strong>محدودیت:</strong> بسیار خورنده و خطرناک؛ نیاز به
                  تهویه و تجهیزات ایمنی کامل
                </li>
              </ul>
              <div className={styles.warningBox}>
                ⚠️ <strong>هشدار:</strong> استفاده از تیزاب سلطانی بدون
                تجهیزات ایمنی و تهویه مناسب بسیار پرخطر است و هرگز نباید در
                محیط خانگی انجام شود.
              </div>
              <p>
  برای تعیین دقیق عیار بار قبل از استحصال،{' '}
  <Link href="/services/fire-assay" className={styles.inlineLink}>
    آنالیز Fire Assay
  </Link>{' '}
  توصیه می‌شود.
</p>
            </section>

            {/* قالکاری */}
            <section id="qalkari">
              <h2>روش قالکاری</h2>
              <div className={styles.goldDivider} />
              <p>
                قالکاری یک روش پیرومتالورژی (حرارتی) است که در آن بار ورودی با
                کمک ذوب مناسب ذوب می‌شود و فلزات گرانبها از ناخالصی‌ها جدا
                می‌شوند. قالکاری به‌ویژه به عنوان <strong>پیش‌فرآوری</strong>{' '}
                برای ضایعات الکترونیکی و ضایعات کارگاهی بسیار مؤثر است، زیرا
                پلاستیک‌ها و عناصر مزاحم را حذف می‌کند.
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>مناسب برای:</strong> ضایعات کارگاهی، براده‌ها، خاک
                  کف کارگاه و پیش‌فرآوری ضایعات الکترونیکی
                </li>
                <li>
                  <strong>مزیت:</strong> راندمان بازیابی بالا و کاهش هدر رفت
                </li>
                <li>
                  <strong>محدودیت:</strong> نیاز به تجهیزات حرارتی و تخصص
                </li>
              </ul>
              <p>
                برای آشنایی کامل با قالکاری، مقاله{' '}
                <Link href="/qalkari/what-is-qalkari" className={styles.inlineLink}>
                  قالکاری چیست؟
                </Link>{' '}
                و صفحه{' '}
                <Link href="/qalkari" className={styles.inlineLink}>
                  خدمات قالکاری AurixMetals
                </Link>{' '}
                را مطالعه کنید.
              </p>
              <p>
  برای بازیافت طلا از ضایعات الکترونیکی، صفحه{' '}
  <Link href="/services/e-waste-recycling" className={styles.inlineLink}>
    بازیافت ضایعات الکترونیکی
  </Link>{' '}
  را مطالعه کنید.
</p>
            </section>

            {/* غیرسیانیدی */}
            <section id="non-cyanide">
              <h2>روش‌های غیرسیانیدی (Green Gold)</h2>
              <div className={styles.goldDivider} />
              <p>
                روش‌های غیرسیانیدی از مواد جایگزین مانند تیوسولفات، تیواوره یا
                ترکیبات پلیمری برای حل کردن طلا استفاده می‌کنند. هدف اصلی این
                روش‌ها، کاهش خطرات زیست‌محیطی و سمیت است.
              </p>
              <p>
  برای فرآوری فلزات گروه پلاتین (پلاتین، پالادیوم، رودیوم و ایریدیوم)، صفحه{' '}
  <Link href="/services/platinum-group" className={styles.inlineLink}>
    فرآوری PGMs
  </Link>{' '}
  را مطالعه کنید.
</p>
              <ul className={styles.list}>
                <li>
                  <strong>مناسب برای:</strong> پروژه‌های حساس به محیط زیست و
                  کانسنگ‌های مقاوم
                </li>
                <li>
                  <strong>مزیت:</strong> سمیت کمتر و سازگاری با محیط زیست
                </li>
                <li>
                  <strong>محدودیت:</strong> در برخی موارد هزینه بالاتر و
                  بلوغ صنعتی کمتر
                </li>
              </ul>
            </section>

            {/* جدول مقایسه */}
            <section id="comparison">
              <h2>جدول مقایسه روش‌های استحصال طلا</h2>
              <div className={styles.goldDivider} />
              <div className={styles.compareTable}>
                <div className={styles.compareHeader}>
                  <span>روش</span>
                  <span>مناسب برای</span>
                  <span>مزیت اصلی</span>
                  <span>محدودیت</span>
                </div>
                <div className={styles.compareRow}>
                  <span>سیانیدی</span>
                  <span>خاک معدنی کم‌عیار</span>
                  <span>اقتصادی در مقیاس بزرگ</span>
                  <span>نیاز به مدیریت زیست‌محیطی</span>
                </div>
                <div className={styles.compareRow}>
                  <span>تیزاب سلطانی</span>
                  <span>ضایعات الکترونیکی</span>
                  <span>سرعت و راندمان بالا</span>
                  <span>خطرناک و خورنده</span>
                </div>
                <div className={styles.compareRow}>
                  <span>قالکاری</span>
                  <span>ضایعات کارگاهی و الکترونیکی</span>
                  <span>کاهش هدر رفت و پیش‌فرآوری عالی</span>
                  <span>نیاز به تجهیزات حرارتی</span>
                </div>
                <div className={styles.compareRow}>
                  <span>غیرسیانیدی</span>
                  <span>پروژه‌های زیست‌محیطی</span>
                  <span>سمیت کمتر</span>
                  <span>هزینه و بلوغ کمتر</span>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره استحصال طلا</h2>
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
                <h2>نمی‌دانید کدام روش برای بار شما مناسب است؟</h2>
                <p>
                  بار خود را برای آنالیز اولیه ارسال کنید تا اقتصادی‌ترین و
                  کم‌ هدر رفت‌ترین روش را به شما پیشنهاد دهیم.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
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