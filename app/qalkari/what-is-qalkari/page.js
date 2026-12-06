// app/qalkari/what-is-qalkari/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './what-is-qalkari.module.css';

export const metadata = {
  title: 'قالکاری چیست؟ راهنمای جامع فرآیند قالکاری و استحصال طلا | AurixMetals',
  description:
    'قالکاری چیست و چگونه انجام می‌شود؟ راهنمای کامل مراحل قالکاری، مواد قابل قالکاری، تفاوت قالکاری سنتی و صنعتی و نقش آن در بازیابی طلا از ضایعات. مقاله تخصصی AurixMetals.',
  keywords: [
    'قالکاری چیست',
    'قالکاری طلا',
    'مراحل قالکاری',
    'قالکاری سنتی',
    'قالکاری صنعتی',
    'فرآیند قالکاری',
    'استحصال طلا با قالکاری',
    'بازیابی طلا از ضایعات',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/qalkari/what-is-qalkari',
  },
  openGraph: {
    title: 'قالکاری چیست؟ راهنمای جامع فرآیند قالکاری و استحصال طلا',
    description:
      'راهنمای کامل مراحل قالکاری، مواد قابل قالکاری، تفاوت قالکاری سنتی و صنعتی و نقش آن در بازیابی طلا از ضایعات.',
    url: 'https://aurixmetals.ir/qalkari/what-is-qalkari',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/fire-assay.jpg',
        width: 1200,
        height: 630,
        alt: 'قالکاری چیست - راهنمای جامع AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function WhatIsQalkariPage() {
  const faqs = [
    {
      q: 'قالکاری به زبان ساده چیست؟',
      a: 'قالکاری فرآیند جداسازی طلا از موادی است که به ظاهر دورریز محسوب می‌شوند؛ مانند خاک کف کارگاه، براده‌های سوهان، دستمال‌های آلوده، لجن و فاضلاب کارگاه طلاسازی. هدف قالکاری، بازیابی حداکثری طلا از این ضایعات است.',
    },
    {
      q: 'تفاوت قالکاری سنتی و قالکاری صنعتی چیست؟',
      a: 'قالکاری سنتی معمولاً با کوره‌های ساده و کنترل کمتر انجام می‌شود و پرت بالایی دارد. قالکاری صنعتی با تجهیزات پیشرفته، کنترل دقیق دما و فلاکس، نمونه‌برداری اصولی و نمونه شاهد انجام می‌شود و راندمان بازیابی را تا ۹۵-۹۹٪ افزایش می‌دهد.',
    },
    {
      q: 'آیا قالکاری برای ضایعات الکترونیکی هم مناسب است؟',
      a: 'بله، برای بردهای الکترونیکی قالکاری به عنوان پیش‌فرآوری توصیه می‌شود؛ زیرا پلاستیک‌ها و عناصر مزاحم را حذف کرده و راندمان استحصال شیمیایی نهایی را به‌شدت بالا می‌برد.',
    },
    {
      q: 'میزان بازیابی طلا در قالکاری چقدر است؟',
      a: 'در فرآیند قالکاری اصولی و صنعتی، بسته به نوع بار ورودی، معمولاً بین ۹۵ تا ۹۹ درصد طلا بازیابی می‌شود.',
    },
    {
      q: 'آیا می‌توانم در مراحل قالکاری حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
    {
      q: 'نمونه شاهد در قالکاری چیست؟',
      a: 'نمونه شاهد بخشی از بار اولیه است که پس از نمونه‌برداری نگهداری می‌شود تا در صورت نیاز، امکان بررسی مجدد و حل اختلاف فراهم باشد. این کار نشانه شفافیت کارگاه قالکاری است.',
    },
  ];

  const toc = [
    { id: 'definition', label: 'قالکاری چیست؟' },
    { id: 'history', label: 'تاریخچه قالکاری' },
    { id: 'materials', label: 'مواد قابل قالکاری' },
    { id: 'steps', label: 'مراحل قالکاری' },
    { id: 'traditional-vs-industrial', label: 'قالکاری سنتی یا صنعتی؟' },
    { id: 'why-for-goldsmiths', label: 'چرا برای طلاسازان حیاتی است؟' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  return (
    <>
      {/* ===== JSON-LD: Article + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/qalkari/what-is-qalkari#article',
                headline: 'قالکاری چیست؟ راهنمای جامع فرآیند قالکاری و استحصال طلا',
                description:
                  'راهنمای کامل مراحل قالکاری، مواد قابل قالکاری، تفاوت قالکاری سنتی و صنعتی و نقش آن در بازیابی طلا از ضایعات.',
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
                  'https://aurixmetals.ir/qalkari/what-is-qalkari',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/qalkari/what-is-qalkari#faq',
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
                    name: 'قالکاری',
                    item: 'https://aurixmetals.ir/qalkari',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'قالکاری چیست؟',
                    item: 'https://aurixmetals.ir/qalkari/what-is-qalkari',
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
          src="/images/aurix/process/chemical.jpg"
          alt="فرآیند قالکاری و جداسازی فلزات گرانبها"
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
            <Link href="/qalkari">قالکاری</Link>
            <span>/</span>
            <span>قالکاری چیست؟</span>
          </nav>
          <h1 className={styles.heroTitle}>
            قالکاری چیست؟ راهنمای جامع فرآیند قالکاری و استحصال طلا
          </h1>
          <p className={styles.heroSub}>
            از خاک کارگاه تا شمش خالص — هر آنچه باید درباره قالکاری، مراحل و
            اهمیت آن بدانید
          </p>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.layout}>
          {/* ===== فهرست مطالب (Sticky) ===== */}
          <aside className={styles.toc}>
            <h2 className={styles.tocTitle}>فهرست مطالب</h2>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
            <Link href="/qalkari" className={styles.tocCta}>
              خدمات قالکاری AurixMetals
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* تعریف */}
            <section id="definition">
              <h2>قالکاری چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>قالکاری</strong> (یا غالکاری) فرآیندی تخصصی در صنعت
                طلاست که طی آن، طلا و فلزات گرانبها از موادی که به ظاهر دورریز
                محسوب می‌شوند، جدا و بازیابی می‌شوند. این مواد می‌توانند شامل
                خاک کف کارگاه طلاسازی، براده‌های سوهان و پرداخت، دستمال‌های
                آلوده، لجن حوضچه‌های شست‌وشو و حتی فاضلاب کارگاه باشند.
              </p>
              <p>
                در واقع قالکاری حلقه‌ای است که بین «ضایعات» و «شمش طلا» قرار
                می‌گیرد. بدون قالکاری اصولی، بخش قابل‌توجهی از طلای کارگاه
                طلاسازی — که در قالب غبار، براده و رسوب در محیط پراکنده شده —
                برای همیشه از دست می‌رود. قالکاری تخصصی این طلای پنهان را به
                چرخه تولید بازمی‌گرداند.
              </p>
              <p>
                از نظر علمی، قالکاری ترکیبی از فرآیندهای{' '}
                <strong>پیرومتالورژی</strong> (ذوب و جداسازی حرارتی) و{' '}
                <strong>هیدرومتالورژی</strong> (جداسازی شیمیایی) است. در
                قالکاری، ابتدا بار ورودی با فلاکس مناسب ذوب می‌شود تا فلزات
                گرانبها از ناخالصی‌ها جدا شوند و سپس در مراحل بعدی، خلوص نهایی
                افزایش می‌یابد.
              </p>
            </section>

            {/* تاریخچه */}
            <section id="history">
              <h2>تاریخچه قالکاری</h2>
              <div className={styles.goldDivider} />
              <p>
                قالکاری ریشه‌ای بسیار قدیمی در تمدن‌های بشری دارد. از دوران
                باستان، زرگران و فلزکاران متوجه می‌شدند که در حین ساخت
                زیورآلات، ذرات طلا در خاک و براده پراکنده می‌شوند. آن‌ها با
                روش‌های ابتدایی مانند خاک‌شویی و ذوب با مواد افزودنی، تلاش
                می‌کردند این ذرات را بازیابی کنند. واژه «قالکاری» نیز از همین
                سنت غال‌گیری و جدا کردن فلز گرانبها از «غال» (ناخالصی) گرفته
                شده است.
              </p>
              <p>
                با پیشرفت صنعت، قالکاری از یک فعالیت کارگاهی ساده به یک فرآیند
                صنعتی دقیق تبدیل شد. امروزه کارگاه‌های قالکاری حرفه‌ای از
                کوره‌های القایی، فلاکس‌های تخصصی، ترازوی دیجیتال دقیق و روش‌های
                نمونه‌برداری استاندارد استفاده می‌کنند تا راندمان بازیابی را به
                حداکثر برسانند.
              </p>
            </section>

            {/* مواد */}
            <section id="materials">
              <h2>مواد قابل قالکاری</h2>
              <div className={styles.goldDivider} />
              <p>
                هر ماده‌ای که در چرخه ساخت و پرداخت طلا تولید می‌شود و احتمال
                وجود ذرات طلا در آن می‌رود، می‌تواند نامزد قالکاری باشد. مهم‌ترین
                این مواد عبارت‌اند از:
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>خاک کف کارگاه طلاسازی:</strong> غبار و خاک حاصل از
                  سوهان‌کاری، پرداخت و جابه‌جایی قطعات.
                </li>
                <li>
                  <strong>براده‌های سوهان و پرداخت:</strong> براده‌های فلزی
                  باقی‌مانده از ساخت زیورآلات.
                </li>
                <li>
                  <strong>دستمال و پارچه‌های آلوده:</strong> دستمال‌هایی که برای
                  پاک کردن قطعات و ابزار استفاده می‌شوند.
                </li>
                <li>
                  <strong>لجن و فاضلاب کارگاه:</strong> رسوبات حوضچه‌های
                  شست‌وشو و فاضلاب کارگاه که حاوی ذرات ریز طلا هستند.
                </li>
                <li>
                  <strong>ضایعات الکترونیکی:</strong> بردها و قطعات الکترونیکی
                  که حاوی طلا هستند و قالکاری پیش‌فرآوری مناسبی برای آن‌هاست.
                </li>
                <li>
                  <strong>پس‌مانده‌های شیمیایی:</strong> رسوبات و محلول‌های
                  حاوی فلزات گرانبها از فرآیندهای قبلی.
                </li>
              </ul>
            </section>

            {/* مراحل */}
            <section id="steps">
              <h2>مراحل قالکاری (از خاک تا شمش)</h2>
              <div className={styles.goldDivider} />
              <p>
                یک فرآیند قالکاری اصولی و صنعتی معمولاً شامل مراحل زیر است.
                توجه داشته باشید که جزئیات دقیق هر مرحله بسته به نوع بار ورودی
                متفاوت است.
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آماده‌سازی و نمونه‌برداری بار</h3>
                <p>
                  ابتدا بار ورودی (خاک، براده، لجن و...) توزین و نمونه‌برداری
                  می‌شود. نمونه‌برداری اصولی بسیار حیاتی است، زیرا مبنای محاسبه
                  عیار و تسویه نهایی قرار می‌گیرد. در این مرحله نمونه شاهد نیز
                  نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>ذوب اولیه با فلاکس</h3>
                <p>
                  بار ورودی در کوره با فلاکس مناسب (مانند بوره، کربنات سدیم و
                  اکسید سرب) ذوب می‌شود. فلاکس باعث می‌شود ناخالصی‌ها به شکل
                  سرباره جدا شوند و فلزات گرانبها در فاز مذاب جمع شوند. در این
                  مرحله، سرب نقش جمع‌کننده فلزات گرانبها را ایفا می‌کند.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>کوپلاسیون (جداسازی سرب)</h3>
                <p>
                  در مرحله کوپلاسیون، سرب از فلز گرانبها جدا می‌شود. این کار
                  معمولاً با استفاده از بوته استخوانی یا روش‌های حرارتی انجام
                  می‌شود. در پایان این مرحله، دکمه‌ای از فلز گرانبها (مانند
                  طلا و نقره) به دست می‌آید.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه نهایی (تیزاب یا الکترولیز)</h3>
                <p>
                  برای رسیدن به خلوص بالا، فلز گرانبها تحت تصفیه شیمیایی (مانند
                  تیزاب سلطانی) یا الکترولیز قرار می‌گیرد. در پایان، طلا به شکل
                  دانه یا شمش با خلوص استاندارد تحویل داده می‌شود.
                </p>
              </div>
            </section>

            {/* سنتی vs صنعتی */}
            <section id="traditional-vs-industrial">
              <h2>قالکاری سنتی یا قالکاری صنعتی؟</h2>
              <div className={styles.goldDivider} />
              <p>
                انتخاب روش قالکاری تأثیر مستقیمی بر میزان بازیابی طلا و
                شفافیت فرآیند دارد. در جدول زیر تفاوت‌های اصلی این دو روش را
                می‌بینید:
              </p>
              <p>
  برای مقایسه قالکاری با سایر روش‌های استحصال طلا، مقاله{' '}
  <Link href="/services/gold-extraction" className={styles.inlineLink}>
    روش‌های استحصال طلا
  </Link>{' '}
  را مطالعه کنید.
</p>

              <div className={styles.compareTable}>
                <div className={styles.compareHeader}>
                  <span>ویژگی</span>
                  <span>قالکاری سنتی</span>
                  <span>قالکاری صنعتی (AurixMetals)</span>
                </div>
                <div className={styles.compareRow}>
                  <span>تجهیزات</span>
                  <span>کوره ساده و ابزار دستی</span>
                  <span>کوره القایی و تجهیزات پیشرفته</span>
                </div>
                <div className={styles.compareRow}>
                  <span>راندمان بازیابی</span>
                  <span>۸۵-۹۰٪</span>
                  <span>۹۵-۹۹٪</span>
                </div>
                <div className={styles.compareRow}>
                  <span>نمونه‌برداری</span>
                  <span>اغلب بدون نمونه شاهد</span>
                  <span>نمونه‌برداری اصولی + نمونه شاهد</span>
                </div>
                <div className={styles.compareRow}>
                  <span>شفافیت</span>
                  <span>محدود</span>
                  <span>حضور صاحب بار در مراحل کلیدی</span>
                </div>
                <div className={styles.compareRow}>
                  <span>کنترل پرت</span>
                  <span>اغلب بدون کنترل دقیق</span>
                  <span>کنترل و اعلام پرت فرآیندی</span>
                </div>
              </div>
            </section>

            {/* چرا برای طلاسازان */}
            <section id="why-for-goldsmiths">
              <h2>چرا قالکاری برای طلاسازان حیاتی است؟</h2>
              <div className={styles.goldDivider} />
              <p>
                در کارگاه طلاسازی، هر عملیات سوهان‌کاری، پرداخت، جوشکاری و
                شست‌وشو مقداری طلا را به شکل غبار و براده در محیط پراکنده
                می‌کند. اگر این ضایعات به‌درستی مدیریت نشوند، در طول ماه و سال،
                سرمایه قابل‌توجهی از دست می‌رود. گزارش‌ها نشان می‌دهد در
                روش‌های غیرتخصصی،{' '}
                <strong>تا ۱۵٪ از طلا ممکن است هدر برود</strong>.
              </p>
              <p>
                قالکاری تخصصی این پرت را به حداقل می‌رساند و طلای بازیابی‌شده
                را به چرخه تولید بازمی‌گرداند. برای یک طلاساز حرفه‌ای، قالکاری
                نه یک هزینه، بلکه یک <strong>سرمایه‌گذاری برای حفظ سرمایه</strong>{' '}
                است. به همین دلیل انتخاب یک کارگاه قالکاری معتبر با شفافیت
                کامل، نمونه شاهد و گزارش‌دهی دقیق، اهمیت حیاتی دارد.
              </p>
              <p>
  اگر در تهران هستید، صفحه{' '}
  <Link href="/qalkari/tehran" className={styles.inlineLink}>
    قالکاری در تهران
  </Link>{' '}
  را مطالعه کنید.
</p>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره قالکاری</h2>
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
                <h2>آماده قالکاری تخصصی بار خود هستید؟</h2>
                <p>
                  در AurixMetals قالکاری را با شفافیت کامل، نمونه شاهد و
                  راندمان بازیابی تا ۹۹٪ انجام می‌دهیم.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/qalkari" className={styles.primaryCta}>
                    خدمات قالکاری
                  </Link>
                  <Link href="/contact" className={styles.secondaryCta}>
                    تماس با ما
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