// app/services/e-waste-recycling/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './e-waste-recycling.module.css';

export const metadata = {
  title: 'بازیافت طلا از ضایعات الکترونیکی | برد موبایل و کامپیوتر | AurixMetals',
  description:
    'بازیافت تخصصی طلا از ضایعات الکترونیکی (برد موبایل، CPU، رم و مادربورد) با روش قالکاری و استحصال شیمیایی. راندمان بازیابی ۹۵-۹۹٪ با شفافیت کامل در AurixMetals.',
  keywords: [
    'بازیافت طلا از برد موبایل',
    'استخراج طلا از ضایعات الکترونیکی',
    'بازیافت ضایعات کامپیوتر',
    'قالکاری برد الکترونیکی',
    'استخراج طلا از CPU',
    'بازیافت طلا از برد الکترونیکی',
    'طلا در برد موبایل',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/e-waste-recycling',
  },
  openGraph: {
    title: 'بازیافت طلا از ضایعات الکترونیکی | برد موبایل و کامپیوتر',
    description:
      'بازیافت تخصصی طلا از ضایعات الکترونیکی با روش قالکاری و استحصال شیمیایی. راندمان بازیابی ۹۵-۹۹٪.',
    url: 'https://aurixmetals.ir/services/e-waste-recycling',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/waste-recycling.jpg',
        width: 1200,
        height: 630,
        alt: 'بازیافت طلا از ضایعات الکترونیکی - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function EWasteRecyclingPage() {
  const faqs = [
    {
      q: 'آیا بردهای موبایل واقعاً طلا دارند؟',
      a: 'بله، بردهای موبایل و کامپیوتر حاوی مقادیر قابل‌توجهی طلا هستند. طلا به دلیل مقاومت بالا در برابر خوردگی و رسانایی عالی، در اتصالات و پین‌های بردهای الکترونیکی استفاده می‌شود. به همین دلیل بازیافت طلا از ضایعات الکترونیکی اقتصادی است.',
    },
    {
      q: 'کدام قطعات الکترونیکی بیشترین طلا را دارند؟',
      a: 'به‌طور کلی، CPU (پردازنده)، رم، مادربورد، کارت گرافیک و کانکتورها بیشترین میزان طلا را دارند. بردهای موبایل و لپ‌تاپ نیز حاوی طلا هستند اما میزان آن بسته به نوع قطعه و نسل دستگاه متفاوت است.',
    },
    {
      q: 'آیا می‌توانم در خانه طلا را از برد موبایل استخراج کنم؟',
      a: 'استخراج طلا از برد موبایل در خانه با روش‌های شیمیایی (مانند تیزاب سلطانی) بسیار خطرناک است و باعث تولید گازهای سمی و آلودگی محیط زیست می‌شود. علاوه بر خطرات ایمنی، راندمان این روش‌ها پایین است و بخش قابل‌توجهی از طلا هدر می‌رود. توصیه می‌شود حتماً به کارگاه تخصصی مراجعه کنید.',
    },
    {
      q: 'قالکاری چه نقشی در بازیافت ضایعات الکترونیکی دارد؟',
      a: 'قالکاری به عنوان پیش‌فرآوری، پلاستیک‌ها و عناصر مزاحم را حذف می‌کند و فلزات گرانبها را در یک فاز متمرکز می‌کند. این کار راندمان استحصال شیمیایی نهایی را به‌شدت بالا می‌برد و هدر رفت را کاهش می‌دهد.',
    },
    {
      q: 'میزان بازیابی طلا از ضایعات الکترونیکی چقدر است؟',
      a: 'در فرآیند تخصصی شامل قالکاری و استحصال شیمیایی، بسته به نوع بار ورودی، معمولاً بین ۹۵ تا ۹۹ درصد طلا بازیابی می‌شود.',
    },
    {
      q: 'آیا می‌توانم هنگام بازیافت بار الکترونیکی حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
  ];

  const toc = [
    { id: 'intro', label: 'چرا بردهای الکترونیکی طلا دارند؟' },
    { id: 'parts', label: 'کدام قطعات طلا دارند؟' },
    { id: 'process', label: 'فرآیند بازیافت (از خردایش تا شمش)' },
    { id: 'why-qalkari', label: 'چرا بدون قالکاری هدر رفت بالاست؟' },
    { id: 'comparison', label: 'مقایسه روش خانگی و صنعتی' },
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
                '@id': 'https://aurixmetals.ir/services/e-waste-recycling#service',
                name: 'بازیافت طلا از ضایعات الکترونیکی',
                serviceType: 'بازیافت ضایعات الکترونیکی',
                description:
                  'بازیافت تخصصی طلا از بردهای موبایل، کامپیوتر، CPU و رم با روش قالکاری و استحصال شیمیایی.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/e-waste-recycling',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/e-waste-recycling#article',
                headline:
                  'بازیافت تخصصی طلا از ضایعات الکترونیکی (برد موبایل و کامپیوتر)',
                description:
                  'راهنمای کامل بازیافت طلا از ضایعات الکترونیکی، قطعات حاوی طلا و فرآیند قالکاری و استحصال شیمیایی.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/waste-recycling.jpg',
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
                  'https://aurixmetals.ir/services/e-waste-recycling',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/e-waste-recycling#faq',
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
                    name: 'بازیافت ضایعات الکترونیکی',
                    item: 'https://aurixmetals.ir/services/e-waste-recycling',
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
          src="/images/aurix/services/waste-recycling.jpg"
          alt="بازیافت طلا از ضایعات الکترونیکی در AurixMetals"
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
            <span>بازیافت ضایعات الکترونیکی</span>
          </nav>
          <h1 className={styles.heroTitle}>
            بازیافت تخصصی طلا از ضایعات الکترونیکی
          </h1>
          <p className={styles.heroSub}>
            برد موبایل، CPU، رم و مادربورد — بازیابی طلا با روش قالکاری و
            استحصال شیمیایی، راندمان ۹۵-۹۹٪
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
              ارسال بار برای آنالیز
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* مقدمه */}
            <section id="intro">
              <h2>چرا بردهای الکترونیکی طلا دارند؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                طلا به دلیل <strong>مقاومت بالا در برابر خوردگی</strong>،{' '}
                <strong>رسانایی عالی</strong> و <strong>پایداری شیمیایی</strong>{' '}
                در اتصالات و پین‌های بردهای الکترونیکی استفاده می‌شود. حتی
                مقادیر بسیار کم طلا در هر قطعه، در مقیاس انبوه (هزاران برد
                موبایل و کامپیوتر) به سرمایه قابل‌توجهی تبدیل می‌شود. به همین
                دلیل بازیافت طلا از ضایعات الکترونیکی یک صنعت پرسود و تخصصی
                است.
              </p>
              <p>
                در AurixMetals ضایعات الکترونیکی شما با روش تخصصی قالکاری
                پیش‌فرآوری و سپس استحصال شیمیایی می‌شوند تا حداکثر طلا بازیابی
                گردد.
              </p>
            </section>

            {/* قطعات */}
            <section id="parts">
              <h2>کدام قطعات الکترونیکی طلا دارند؟</h2>
              <div className={styles.goldDivider} />
              <p>
                میزان طلا در قطعات مختلف الکترونیکی متفاوت است. به‌طور کلی،
                قطعات زیر بیشترین میزان طلا را دارند:
              </p>
              <div className={styles.partsGrid}>
                {[
                  { icon: '🧠', title: 'CPU (پردازنده)', desc: 'پین‌ها و اتصالات طلااندود' },
                  { icon: '💾', title: 'رم (RAM)', desc: 'کانکتورهای طلااندود' },
                  { icon: '🖥️', title: 'مادربورد', desc: 'مسیرها و اتصالات حاوی طلا' },
                  { icon: '🎮', title: 'کارت گرافیک', desc: 'پین‌ها و اتصالات طلااندود' },
                  { icon: '📱', title: 'برد موبایل', desc: 'اتصالات ریز و پین‌های طلا' },
                  { icon: '🔌', title: 'کانکتورها', desc: 'پوشش طلا برای رسانایی بهتر' },
                ].map((item) => (
                  <div key={item.title} className={styles.partCard}>
                    <span className={styles.partIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
              <p>
  برخی از قطعات الکترونیکی حاوی فلزات گروه پلاتین (پلاتین، پالادیوم و
  رودیوم) نیز هستند. برای فرآوری تخصصی این فلزات، صفحه{' '}
  <Link href="/services/platinum-group" className={styles.inlineLink}>
    فرآوری PGMs
  </Link>{' '}
  را مطالعه کنید.
</p>
            </section>

            {/* فرآیند */}
            <section id="process">
              <h2>فرآیند بازیافت (از خردایش تا شمش)</h2>
              <div className={styles.goldDivider} />
              <p>
                بازیافت تخصصی طلا از ضایعات الکترونیکی یک فرآیند چندمرحله‌ای
                است که هر مرحله نقش مهمی در راندمان نهایی دارد:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>جمع‌آوری و دسته‌بندی</h3>
                <p>
                  ضایعات الکترونیکی بر اساس نوع قطعه (CPU، رم، مادربورد و...)
                  دسته‌بندی می‌شوند، زیرا میزان طلای هر دسته متفاوت است.
                </p>
                <p>
  برای تعیین عیار دقیق بار الکترونیکی،{' '}
  <Link href="/services/fire-assay" className={styles.inlineLink}>
    آنالیز Fire Assay
  </Link>{' '}
  انجام می‌شود.
</p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>خردایش و پیش‌فرآوری مکانیکی</h3>
                <p>
                  قطعات خرد و اجزای غیرفلزی (پلاستیک، سرامیک) تا حد امکان جدا
                  می‌شوند تا بار ورودی برای مرحله بعد با عیار‌تر شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>قالکاری (پیش‌فرآوری حرارتی)</h3>
                <p>
                  بار با عیار‌شده با کمک ذوب مناسب ذوب می‌شود تا پلاستیک‌ها و عناصر
                  مزاحم حذف و فلزات گرانبها در یک فاز متمرکز شوند.{' '}
                  <Link href="/qalkari" className={styles.inlineLink}>
                    قالکاری
                  </Link>{' '}
                  راندمان استحصال نهایی را به‌شدت بالا می‌برد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>استحصال شیمیایی نهایی</h3>
                <p>
                  فلزات گرانبها با روش‌های شیمیایی (مانند تیزاب سلطانی) حل و
                  سپس با روش‌های استاندارد جداسازی و تصفیه می‌شوند.{' '}
                  <Link
                    href="/services/gold-extraction"
                    className={styles.inlineLink}
                  >
                    روش‌های استحصال طلا
                  </Link>{' '}
                  را مطالعه کنید.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۵</span>
                <h3>تصفیه نهایی و تحویل شمش</h3>
                <p>
                  طلا به شکل دانه یا شمش با خلوص استاندارد تحویل داده می‌شود و
                  گزارش کامل فرآیند ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* چرا بدون قالکاری */}
            <section id="why-qalkari">
              <h2>چرا بازیافت بدون قالکاری تخصصی هدر رفت بالایی دارد؟</h2>
              <div className={styles.goldDivider} />
              <p>
                بسیاری از افراد تصور می‌کنند با حل کردن بردها در تیزاب
                می‌توانند طلا را استخراج کنند، اما در عمل با چند مشکل جدی
                مواجه می‌شوند:
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>پلاستیک‌ها و عناصر مزاحم:</strong> بردها حاوی مقادیر
                  زیادی پلاستیک و مواد آلی هستند که در محلول شیمیایی اختلال
                  ایجاد می‌کنند و بخشی از طلا را در خود نگه می‌دارند.
                </li>
                <li>
                  <strong>تشکیل ترکیبات مزاحم:</strong> عناصر موجود در بردها
                  می‌توانند با اسید واکنش داده و ترکیباتی ایجاد کنند که جداسازی
                  طلا را دشوار می‌کند.
                </li>
                <li>
                  <strong>هدر رفت در فیلتراسیون و شست‌وشو:</strong> بدون تجهیزات
                  مناسب، بخشی از محلول حاوی طلا در فیلترها و رسوبات باقی
                  می‌ماند.
                </li>
                <li>
                  <strong>خطرات ایمنی و زیست‌محیطی:</strong> گازهای سمی و
                  پساب‌های اسیدی می‌توانند خطرات جدی ایجاد کنند.
                </li>
              </ul>
              <p>
                قالکاری به عنوان پیش‌فرآوری، این مشکلات را تا حد زیادی حل
                می‌کند و راندمان استحصال نهایی را به‌طور چشمگیری افزایش می‌دهد.
              </p>
            </section>

            {/* جدول مقایسه */}
            <section id="comparison">
              <h2>مقایسه روش خانگی و روش صنعتی</h2>
              <div className={styles.goldDivider} />
              <div className={styles.compareTable}>
                <div className={styles.compareHeader}>
                  <span>ویژگی</span>
                  <span>روش خانگی</span>
                  <span>روش صنعتی (AurixMetals)</span>
                </div>
                <div className={styles.compareRow}>
                  <span>راندمان بازیابی</span>
                  <span>پایین (اغلب زیر ۸۰٪)</span>
                  <span>۹۵-۹۹٪</span>
                </div>
                <div className={styles.compareRow}>
                  <span>ایمنی</span>
                  <span>خطر گاز سمی و اسید</span>
                  <span>تجهیزات ایمنی کامل</span>
                </div>
                <div className={styles.compareRow}>
                  <span>محیط زیست</span>
                  <span>آلودگی بالا</span>
                  <span>مدیریت پساب و استانداردها</span>
                </div>
                <div className={styles.compareRow}>
                  <span>شفافیت</span>
                  <span>محدود</span>
                  <span>حضور صاحب بار + نمونه شاهد</span>
                </div>
                <div className={styles.compareRow}>
                  <span>گزارش‌دهی</span>
                  <span>اغلب بدون گزارش</span>
                  <span>گزارش کامل با تصاویر</span>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره بازیافت ضایعات الکترونیکی</h2>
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
                <h2>ضایعات الکترونیکی خود را برای بازیافت تخصصی ارسال کنید</h2>
                <p>
                  بار خود را برای آنالیز اولیه ارسال کنید تا اقتصادی‌ترین و
                  کم‌هدر رفت‌ترین روش بازیافت را به شما پیشنهاد دهیم.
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