// app/services/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'خدمات تخصصی | فرآوری فلزات گرانبها، قالکاری و آنالیز | AurixMetals',
  description:
    'خدمات تخصصی AurixMetals: فرآوری طلا، نقره، پلاتین، پالادیوم، رودیوم و ایریدیوم، قالکاری، استحصال طلا، بازیافت ضایعات الکترونیکی، آنالیز Fire Assay و جداسازی سنگ جواهر.',
  keywords: [
    'خدمات فرآوری فلزات گرانبها',
    'خدمات قالکاری',
    'فرآوری طلا',
    'فرآوری نقره',
    'فرآوری پلاتین',
    'فرآوری رودیوم',
    'فرآوری ایریدیوم',
    'آنالیز Fire Assay',
    'بازیافت ضایعات الکترونیکی',
    'جداسازی سنگ جواهر',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services',
  },
  openGraph: {
    title: 'خدمات تخصصی | AurixMetals',
    description:
      'خدمات تخصصی فرآوری فلزات گرانبها، قالکاری، آنالیز Fire Assay و بازیافت ضایعات الکترونیکی.',
    url: 'https://aurixmetals.ir/services',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'خدمات تخصصی AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function ServicesPage() {
  // ===== دسته‌بندی خدمات =====
  const metalServices = [
    {
      icon: '🥇',
      title: 'فرآوری طلا',
      desc: 'استحصال و بازیابی طلا از خاک، ضایعات الکترونیکی، براده و لجن با راندمان ۹۵-۹۹٪',
      link: '/services/gold',
    },
    {
      icon: '🥈',
      title: 'فرآوری نقره',
      desc: 'استحصال نقره از لجن، ضایعات الکترونیکی و جواهرات مستعمل با خلوص بالا',
      link: '/services/silver',
    },
    {
      icon: '💠',
      title: 'فلزات گروه پلاتین (PGMs)',
      desc: 'فرآوری تخصصی پلاتین، پالادیوم، رودیوم و ایریدیوم از کاتالیست و ضایعات صنعتی',
      link: '/services/platinum-group',
    },
    {
      icon: '⚪',
      title: 'فرآوری پلاتین',
      desc: 'استحصال پلاتین از کاتالیست خودرو، جواهرات و تجهیزات آزمایشگاهی',
      link: '/services/platinum',
    },
    {
      icon: '💜',
      title: 'فرآوری پالادیوم',
      desc: 'استحصال پالادیوم از کاتالیست خودرو، ضایعات الکترونیکی و آلیاژهای دندانی',
      link: '/services/palladium',
    },
    {
      icon: '🔷',
      title: 'فرآوری رودیوم',
      desc: 'تخصص ویژه AurixMetals — استحصال رودیوم از کاتالیست و ضایعات صنعتی',
      link: '/services/rhodium',
    },
    {
      icon: '⚪',
      title: 'فرآوری ایریدیوم',
      desc: 'تخصص ویژه AurixMetals — استحصال ایریدیوم از کاتالیست پیشرفته و هوافضا',
      link: '/services/iridium',
    },
  ];

  const methodServices = [
    {
      icon: '⚒️',
      title: 'قالکاری تخصصی',
      desc: 'بازیابی طلا و فلزات گرانبها از خاک، براده، لجن و ضایعات کارگاهی با شفافیت کامل',
      link: '/qalkari',
    },
    {
      icon: '🔬',
      title: 'آنالیز Fire Assay',
      desc: 'دقیق‌ترین روش عیارسنجی طلا، نقره و فلزات گرانبها با نمونه شاهد',
      link: '/services/fire-assay',
    },
    {
      icon: '🧪',
      title: 'روش‌های استحصال طلا',
      desc: 'مقایسه و اجرای روش‌های سیانیدی، تیزاب سلطانی و غیرسیانیدی',
      link: '/services/gold-extraction',
    },
    {
      icon: '♻️',
      title: 'بازیافت ضایعات الکترونیکی',
      desc: 'استحصال طلا و PGMs از برد موبایل، CPU، رم و مادربورد',
      link: '/services/e-waste-recycling',
    },
    {
      icon: '💎',
      title: 'جداسازی سنگ جواهر',
      desc: 'جداسازی تخصصی سنگ‌های قیمتی از طلای سفید و آلیاژهای گرانبها',
      link: '/services/gemstone-separation',
    },
  ];

  const faqs = [
    {
      q: 'چه فلزاتی در AurixMetals فرآوری می‌شوند؟',
      a: 'ما طلا، نقره، پلاتین، پالادیوم، رودیوم و ایریدیوم را فرآوری می‌کنیم. تخصص ویژه ما در فرآوری رودیوم و ایریدیوم است که از سخت‌ترین فلزات گروه پلاتین برای استحصال محسوب می‌شوند.',
    },
    {
      q: 'میزان بازیابی فلزات در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی معمولاً بین ۹۵ تا ۹۹ درصد است.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
    {
      q: 'چگونه می‌توانم برای خدمات با شما هماهنگ کنم؟',
      a: 'برای هماهنگی، می‌توانید با شماره‌های ۰۹۱۲۰۳۳۶۵۱۴ یا ۰۹۱۲۴۵۹۰۹۹۵ تماس بگیرید یا از فرم تماس سایت پیام بفرستید. مشاوره اولیه رایگان است.',
    },
    {
      q: 'آیا از شهرهای دیگر هم بار پذیرش می‌شود؟',
      a: 'بله، علاوه بر تهران، از شهرهای اطراف مانند کرج، رباط کریم، اسلامشهر و شهریار نیز بار پذیرش می‌شود. برای هماهنگی ارسال بار با ما تماس بگیرید.',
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
                '@id': 'https://aurixmetals.ir/services#webpage',
                name: 'خدمات تخصصی AurixMetals',
                description:
                  'خدمات تخصصی فرآوری فلزات گرانبها، قالکاری، آنالیز Fire Assay و بازیافت ضایعات الکترونیکی.',
                url: 'https://aurixmetals.ir/services',
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'ItemList',
                  name: 'خدمات AurixMetals',
                  itemListElement: [
                    ...metalServices.map((s, i) => ({
                      '@type': 'ListItem',
                      position: i + 1,
                      name: s.title,
                      description: s.desc,
                      url: `https://aurixmetals.ir${s.link}`,
                    })),
                    ...methodServices.map((s, i) => ({
                      '@type': 'ListItem',
                      position: metalServices.length + i + 1,
                      name: s.title,
                      description: s.desc,
                      url: `https://aurixmetals.ir${s.link}`,
                    })),
                  ],
                },
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services#faq',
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
                ],
              },
            ],
          }),
        }}
      />

      {/* ===== هیرو ===== */}
      <section className={styles.hero}>
         <Image
    src="/images/hero-bg.jpg"
    alt="خدمات تخصصی AurixMetals — فرآوری فلزات گرانبها"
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
          </nav>
          <h1 className={styles.heroTitle}>خدمات تخصصی AurixMetals</h1>
          <p className={styles.heroSub}>
            فرآوری فلزات گرانبها، قالکاری، آنالیز Fire Assay و بازیافت ضایعات
            الکترونیکی — با راندمان ۹۵-۹۹٪ و شفافیت کامل
          </p>
        </div>
      </section>

      <div className={styles.container}>
        {/* ===== مقدمه ===== */}
        <section className={styles.introSection}>
          <p className={styles.introText}>
            AurixMetals با بهره‌گیری از تجهیزات پیشرفته و تیم متخصص، خدمات جامع
            فرآوری و استحصال فلزات گرانبها را ارائه می‌دهد. از قالکاری سنتی تا
            فرآوری پیشرفته فلزات گروه پلاتین — هر آنچه در صنعت فلزات گرانبها
            نیاز دارید، در یکجا.
          </p>
        </section>

        {/* ===== فلزات گرانبها ===== */}
        <section className={styles.categorySection}>
          <div className={styles.categoryHeader}>
            <h2>🥇 فرآوری فلزات گرانبها</h2>
            <div className={styles.goldDivider} />
            <p className={styles.categoryDesc}>
              استحصال و بازیابی طلا، نقره و فلزات گروه پلاتین از منابع مختلف
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {metalServices.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.serviceCard}
              >
                <span className={styles.serviceIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.serviceLink}>مشاهده خدمات ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== روش‌ها و خدمات ===== */}
        <section className={styles.categorySection}>
          <div className={styles.categoryHeader}>
            <h2>🔬 روش‌ها و خدمات تخصصی</h2>
            <div className={styles.goldDivider} />
            <p className={styles.categoryDesc}>
              قالکاری، آنالیز، استحصال، بازیافت و جداسازی سنگ
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {methodServices.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className={styles.serviceCard}
              >
                <span className={styles.serviceIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.serviceLink}>مشاهده خدمات ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== جدول خلاصه ===== */}
        <section className={styles.summarySection}>
          <h2>خلاصه خدمات</h2>
          <div className={styles.goldDivider} />
          <div className={styles.summaryTable}>
            <div className={styles.summaryHeader}>
              <span>خدمت</span>
              <span>مناسب برای</span>
              <span>راندمان</span>
            </div>
            <div className={styles.summaryRow}>
              <span>قالکاری</span>
              <span>ضایعات کارگاهی، براده، لجن</span>
              <span>۹۵-۹۹٪</span>
            </div>
            <div className={styles.summaryRow}>
              <span>فرآوری طلا</span>
              <span>خاک، الکترونیکی، جواهرات</span>
              <span>۹۵-۹۹٪</span>
            </div>
            <div className={styles.summaryRow}>
              <span>فرآوری نقره</span>
              <span>لجن، الکترونیکی، جواهرات</span>
              <span>۹۵-۹۹٪</span>
            </div>
            <div className={styles.summaryRow}>
              <span>فرآوری PGMs</span>
              <span>کاتالیست خودرو، صنعتی</span>
              <span>۹۵-۹۹٪</span>
            </div>
            <div className={styles.summaryRow}>
              <span>آنالیز Fire Assay</span>
              <span>تعیین عیار دقیق</span>
              <span>دقت بالا</span>
            </div>
            <div className={styles.summaryRow}>
              <span>بازیافت الکترونیکی</span>
              <span>برد موبایل، CPU، رم</span>
              <span>۹۵-۹۹٪</span>
            </div>
            <div className={styles.summaryRow}>
              <span>جداسازی سنگ جواهر</span>
              <span>جواهرات مستعمل و شکسته</span>
              <span>حفظ کیفیت</span>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className={styles.faqSection}>
          <h2>سوالات متداول</h2>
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
            <h2>نمی‌دانید کدام خدمت برای شما مناسب است؟</h2>
            <p>
              بار خود را برای آنالیز اولیه ارسال کنید یا با ما تماس بگیرید تا
              بهترین روش فرآوری به شما پیشنهاد شود. مشاوره اولیه رایگان است.
            </p>
            <p className={styles.introText}>
  AurixMetals با بهره‌گیری از تجهیزات پیشرفته و تیم متخصص، خدمات جامع فرآوری
  و استحصال فلزات گرانبها را ارائه می‌دهد. برای آشنایی با{' '}
  <Link href="/services/methods" style={{ color: '#b8912a', fontWeight: 700 }}>
    روش‌های فرآوری
  </Link>{' '}
  ما، صفحه مربوطه را مطالعه کنید.
</p>
<p className={styles.introText}>
  AurixMetals علاوه بر خدمات فرآوری،{' '}
  <Link href="/shop" className={styles.inlineLink}>
    فروش محصولات 
  </Link>{' '}
  را نیز ارائه می‌دهد.
</p>
            <div className={styles.ctaRow}>
                
              <Link href="/contact" className={styles.primaryCta}>
                تماس با ما
              </Link>
              <Link href="/cooperation" className={styles.secondaryCta}>
                نحوه همکاری
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}