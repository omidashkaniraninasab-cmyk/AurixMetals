// app/qalkari/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './qalkari.module.css';

export const metadata = {
  title: 'قالکاری | خدمات تخصصی قالکاری طلا در AurixMetals',
  description:
    'قالکاری چیست و چگونه طلای شما را از ضایعات بازیابی می‌کند؟ خدمات تخصصی قالکاری با بالاترین راندمان بازیابی (۹۵-۹۹٪) و شفافیت کامل در AurixMetals. تماس بگیرید.',
  keywords: [
    'قالکاری',
    'قالکاری طلا',
    'قالکاری چیست',
    'قالکاری در تهران',
    'قالکاری ضایعات طلا',
    'بازیافت طلا با قالکاری',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/qalkari',
  },
  openGraph: {
    title: 'قالکاری | خدمات تخصصی قالکاری طلا در AurixMetals',
    description:
      'قالکاری تخصصی با بالاترین راندمان بازیابی و شفافیت کامل. از خاک کارگاه تا شمش خالص.',
    url: 'https://aurixmetals.ir/qalkari',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/fire-assay.jpg',
        width: 1200,
        height: 630,
        alt: 'قالکاری تخصصی طلا در AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function QalkariPage() {
  const faqs = [
    {
      q: 'قالکاری چیست؟',
      a: 'قالکاری فرآیند تخصصی جداسازی و بازیابی طلا و فلزات گرانبها از موادی است که به ظاهر دورریز محسوب می‌شوند؛ مانند خاک کف کارگاه طلاسازی، براده‌های سوهان، دستمال‌های آلوده، لجن حوضچه‌ها و فاضلاب کارگاه.',
    },
    {
      q: 'آیا قالکاری برای ضایعات الکترونیکی هم انجام می‌شود؟',
      a: 'بله، برای بردهای الکترونیکی نیز قالکاری به عنوان پیش‌فرآوری تخصصی انجام می‌شود تا عناصر مزاحم حذف و راندمان استحصال نهایی به‌شدت افزایش یابد.',
    },
    {
      q: 'میزان بازیابی طلا در قالکاری چقدر است؟',
      a: 'در فرآیند قالکاری اصولی و صنعتی، بسته به نوع بار ورودی، معمولاً بین ۹۵ تا ۹۹ درصد طلا بازیابی می‌شود.',
    },
    {
      q: 'آیا می‌توانم هنگام قالکاری حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود و شفافیت کامل فرآیند تضمین می‌گردد.',
    },
    {
      q: 'چه موادی قابل قالکاری هستند؟',
      a: 'خاک کف کارگاه، براده‌های سوهان و پرداخت، دستمال و پارچه‌های آلوده، لجن و فاضلاب کارگاه، و ضایعات الکترونیکی از جمله مواد قابل قالکاری هستند.',
    },
  ];

  return (
    <>
      {/* ===== JSON-LD: Service + FAQPage + Breadcrumb ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': 'https://aurixmetals.ir/qalkari#service',
                name: 'قالکاری تخصصی طلا',
                serviceType: 'قالکاری',
                description:
                  'خدمات تخصصی قالکاری برای بازیابی طلا از خاک کارگاه، براده، لجن و ضایعات الکترونیکی با بالاترین راندمان و شفافیت کامل.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: {
                  '@type': 'City',
                  name: 'تهران',
                },
                url: 'https://aurixmetals.ir/qalkari',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/qalkari#faq',
                mainEntity: faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.a,
                  },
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
          alt="فرآیند قالکاری طلا در کارخانه AurixMetals"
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
            <span>قالکاری</span>
          </nav>
          <h1 className={styles.heroTitle}>قالکاری</h1>
          <p className={styles.heroSub}>
            بازیابی تخصصی طلا و فلزات گرانبها از ضایعات، خاک کارگاه و لجن — با
            بالاترین راندمان و شفافیت کامل
          </p>
          <div className={styles.heroCtaRow}>
            <Link href="/contact" className={styles.primaryCta}>
              درخواست مشاوره رایگان
            </Link>
            <Link href="#process" className={styles.secondaryCta}>
              فرآیند قالکاری ما
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        {/* ===== قالکاری چیست ===== */}
        <section className={styles.introSection}>
          <h2 className={styles.sectionTitle}>قالکاری دقیقاً چیست؟</h2>
          <div className={styles.goldDivider} />
          <p className={styles.leadText}>
            قالکاری (غالکاری) فرآیند تخصصی جداسازی طلا از موادی است که به نظر
            دورریز می‌آیند؛ از خاک کف کارگاه طلاسازی و براده‌های سوهان گرفته تا
            دستمال‌های آلوده، لجن حوضچه‌های شست‌وشو و حتی فاضلاب کارگاه. در واقع
            قالکاری همان حلقه‌ای است که طلای «پنهان‌شده» در ضایعات شما را به شمش
            با خلوص بالا تبدیل می‌کند.
          </p>
          <p className={styles.text}>
            در AurixMetals قالکاری را نه به روش سنتی، بلکه با تجهیزات صنعتی
            پیشرفته، کنترل دقیق هدر رفت فرآیندی و نمونه‌برداری اصولی انجام می‌دهیم تا
            هیچ ذره‌ای از سرمایه شما هدر نرود.
          </p>
        </section>

        {/* ===== چه چیزهایی قابل قالکاری هستند ===== */}
        <section className={styles.materialsSection}>
          <h2 className={styles.sectionTitle}>چه چیزهایی را می‌شود قالکاری کرد؟</h2>
          <div className={styles.goldDivider} />
          <div className={styles.materialsGrid}>
            {[
              { icon: '🏭', title: 'خاک کف کارگاه طلاسازی', desc: 'خاک و غبار حاصل از سوهان‌کاری و پرداخت' },
              { icon: '🪚', title: 'براده‌های سوهان و پرداخت', desc: 'براده‌های فلزی باقی‌مانده از ساخت زیورآلات' },
              { icon: '🧻', title: 'دستمال و پارچه‌های آلوده', desc: 'دستمال‌های آغشته به طلا و مواد شیمیایی' },
              { icon: '💧', title: 'لجن و فاضلاب کارگاه', desc: 'رسوبات حوضچه‌های شست‌وشو و فاضلاب' },
              { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'بردها و قطعات الکترونیکی حاوی طلا' },
              { icon: '🧪', title: 'پس‌مانده‌های شیمیایی', desc: 'رسوبات و محلول‌های حاوی فلزات گرانبها' },
            ].map((item) => (
              <div key={item.title} className={styles.materialCard}>
                <span className={styles.materialIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== هشدار هدر رفت ===== */}
        <section className={styles.alertSection}>
          <div className={styles.alertCard}>
            <h2 className={styles.alertTitle}>
              چرا قالکاری بدون تخصص، هدر رفت بالایی دارد؟
            </h2>
            <p className={styles.alertText}>
              بسیاری از طلاسازان خاک کارگاه خود را به افراد غیرمتخصص می‌سپارند یا
              با روش‌های سنتی اقدام می‌کنند، در حالی که در همین فرآیند ساده،{' '}
              <strong>تا ۱۵٪ از طلای شما ممکن است هدر برود!</strong> یک فرآیند
              قالکاری اصولی می‌تواند بین ۹۵ تا ۹۹ درصد طلا را بازیابی کند.
            </p>
            <div className={styles.alertStats}>
              <div>
                <span className={styles.alertNumber}>۱۵٪</span>
                <span className={styles.alertLabel}>هدر رفت احتمالی روش‌های سنتی</span>
              </div>
              <div>
                <span className={styles.alertNumber}>۹۹٪</span>
                <span className={styles.alertLabel}>بازیابی در روش تخصصی AurixMetals</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== فرآیند قالکاری در AurixMetals ===== */}
        <section id="process" className={styles.processSection}>
          <h2 className={styles.sectionTitle}>
            قالکاری در AurixMetals چگونه انجام می‌شود؟
          </h2>
          <div className={styles.goldDivider} />
          <div className={styles.processSteps}>
            {[
              {
                step: '۰۱',
                title: 'نمونه‌برداری و توزین دقیق',
                desc: 'با حضور خودتان، نمونه‌برداری اصولی انجام و بار با توزین دیجیتال دقیق ثبت می‌شود.',
              },
              {
                step: '۰۲',
                title: 'فرآیند حرارتی و شیمیایی استاندارد',
                desc: 'ذوب با کمک ذوب مناسب و جداسازی فلزات گرانبها با تجهیزات پیشرفته صنعتی.',
              },
              {
                step: '۰۳',
                title: 'نگهداری نمونه شاهد',
                desc: 'نمونه شاهد برای هر بار نگهداری می‌شود تا در صورت نیاز، دوباره قابل بررسی باشد.',
              },
              {
                step: '۰۴',
                title: 'گزارش کامل و تسویه بعد از تایید',
                desc: 'گزارش کامل با تصاویر ارائه و تسویه فقط پس از تایید نهایی شما انجام می‌شود.',
              },
            ].map((s) => (
              <div key={s.step} className={styles.processStep}>
                <span className={styles.stepNumber}>{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <p>
  با حضور خودتان، نمونه‌برداری اصولی انجام و بار با توزین دیجیتال دقیق ثبت
  می‌شود. برای تعیین عیار دقیق،{' '}
  <Link href="/services/fire-assay" className={styles.inlineLink}>
    آنالیز Fire Assay
  </Link>{' '}
  نیز انجام می‌شود.
</p>
<p>
  برای آشنایی با تیم و ارزش‌های ما، صفحه{' '}
  <Link href="/about" className={styles.inlineLink}>
    درباره ما
  </Link>{' '}
  را مطالعه کنید.
</p>
        </section>

        {/* ===== سوالات متداول ===== */}
        <section className={styles.faqSection}>
          <h2 className={styles.sectionTitle}>سوالات متداول درباره قالکاری</h2>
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
            <h2>برای قالکاری تخصصی و شفاف آماده‌اید؟</h2>
            <p>
              همین حالا با ما تماس بگیرید یا بار خود را برای آنالیز اولیه ارسال
              کنید.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.primaryCta}>
                تماس با ما
              </Link>
              <Link href="/qalkari/what-is-qalkari" className={styles.secondaryCta}>
                مقاله: قالکاری چیست؟
              </Link>
              <Link href="/services/gold-extraction" className={styles.secondaryCta}>
  روش‌های استحصال طلا
</Link>
<Link href="/services/e-waste-recycling" className={styles.secondaryCta}>
  بازیافت ضایعات الکترونیکی
</Link>
<Link href="/qalkari/tehran" className={styles.secondaryCta}>
  قالکاری در تهران
</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}