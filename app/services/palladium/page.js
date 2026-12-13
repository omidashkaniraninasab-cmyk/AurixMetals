// app/services/palladium/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './palladium.module.css';

export const metadata = {
  title: 'استحصال و فرآوری تخصصی پالادیوم (Palladium) | AurixMetals',
  description:
    'فرآوری تخصصی پالادیوم از کاتالیست خودرو، ضایعات الکترونیکی و آلیاژهای دندانی. استحصال پالادیوم با بالاترین راندمان و خلوص در AurixMetals.',
  keywords: [
    'استحصال پالادیوم',
    'فرآوری پالادیوم',
    'بازیافت پالادیوم',
    'پالادیوم از کاتالیست خودرو',
    'قیمت پالادیوم',
    'پالادیوم چیست',
    'استخراج پالادیوم',
    'Palladium',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/palladium',
  },
  openGraph: {
    title: 'استحصال و فرآوری تخصصی پالادیوم (Palladium) | AurixMetals',
    description:
      'فرآوری تخصصی پالادیوم از کاتالیست خودرو، ضایعات الکترونیکی و آلیاژهای دندانی.',
    url: 'https://aurixmetals.ir/services/palladium',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/palladium.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری تخصصی پالادیوم - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function PalladiumPage() {
  const faqs = [
    {
      q: 'پالادیوم چیست؟',
      a: 'پالادیوم (Palladium) با نماد Pd و عدد اتمی ۴۶، یکی از فلزات گروه پلاتین (PGMs) است. این فلز به دلیل خواص کاتالیستی عالی، مقاومت در برابر خوردگی و چگالی کمتر نسبت به پلاتین، در کاتالیست‌های خودرو، الکترونیک، دندان‌پزشکی و جواهرسازی کاربرد گسترده‌ای دارد.',
    },
    {
      q: 'پالادیوم در چه منابعی یافت می‌شود؟',
      a: 'مهم‌ترین منابع پالادیوم عبارت‌اند از: کاتالیست‌های خودرو (مبدل کاتالیستی)، ضایعات الکترونیکی، آلیاژهای دندانی، جواهرات و کاتالیست‌های شیمیایی. در ایران، کاتالیست خودرو و ضایعات الکترونیکی مهم‌ترین منابع بازیافت پالادیوم هستند.',
    },
    {
      q: 'تفاوت پالادیوم و پلاتین چیست؟',
      a: 'پالادیوم چگالی کمتر و نقطه ذوب پایین‌تری (۱۵۵۵ درجه سانتی‌گراد) نسبت به پلاتین (۱۷۶۸ درجه سانتی‌گراد) دارد. پالادیوم در کاتالیست‌های خودرو بیشتر برای کاهش آلایندگی استفاده می‌شود، در حالی که پلاتین کاربردهای گسترده‌تری در جواهرسازی و صنایع دارد. از نظر قیمت، این دو فلز در بازارهای جهانی نوسان دارند و گاهی پالادیوم گران‌تر و گاهی پلاتین.',
    },
    {
      q: 'آیا از کاتالیست خودرو می‌توان پالادیوم استحصال کرد؟',
      a: 'بله، کاتالیست‌های خودرو (مبدل کاتالیستی) یکی از مهم‌ترین منابع پالادیوم هستند. مبدل‌های کاتالیستی حاوی پلاتین، پالادیوم و رودیوم هستند و فرآوری تخصصی آن‌ها می‌تواند راندمان بازیابی بالایی داشته باشد.',
    },
    {
      q: 'میزان بازیابی پالادیوم در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی پالادیوم معمولاً بین ۹۵ تا ۹۹ درصد است. ما با تجهیزات پیشرفته و فرآیند شفاف، بالاترین راندمان را برای مشتریان فراهم می‌کنیم.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری پالادیوم حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'پالادیوم چیست؟' },
    { id: 'properties', label: 'خواص پالادیوم' },
    { id: 'sources', label: 'منابع پالادیوم' },
    { id: 'process', label: 'فرآیند فرآوری پالادیوم' },
    { id: 'applications', label: 'کاربردهای پالادیوم' },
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
                '@id': 'https://aurixmetals.ir/services/palladium#service',
                name: 'استحصال و فرآوری تخصصی پالادیوم',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی پالادیوم از کاتالیست خودرو، ضایعات الکترونیکی و آلیاژهای دندانی با بالاترین راندمان و خلوص.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/palladium',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/palladium#article',
                headline: 'استحصال و فرآوری تخصصی پالادیوم (Palladium)',
                description:
                  'راهنمای کامل پالادیوم، خواص، منابع، فرآیند فرآوری و کاربردهای آن.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/palladium.jpg',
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
                mainEntityOfPage: 'https://aurixmetals.ir/services/palladium',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/palladium#faq',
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
                    name: 'فرآوری پالادیوم',
                    item: 'https://aurixmetals.ir/services/palladium',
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
          src="/images/aurix/services/palladium.jpg"
          alt="فرآوری تخصصی پالادیوم در AurixMetals"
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
            <span>فرآوری پالادیوم</span>
          </nav>
          <h1 className={styles.heroTitle}>
            استحصال و فرآوری تخصصی پالادیوم
          </h1>
          <p className={styles.heroSub}>
            Palladium — فلز کاتالیستی ارزشمند — فرآوری از کاتالیست خودرو و
            ضایعات الکترونیکی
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
              درخواست آنالیز پالادیوم
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* پالادیوم چیست */}
            <section id="what-is">
              <h2>پالادیوم چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>پالادیوم (Palladium)</strong> با نماد شیمیایی{' '}
                <strong>Pd</strong> و عدد اتمی ۴۶، یکی از شش فلز گروه پلاتین
                (PGMs) است. این فلز به دلیل{' '}
                <strong>خواص کاتالیستی عالی</strong>،{' '}
                <strong>مقاومت در برابر خوردگی</strong> و{' '}
                <strong>چگالی کمتر نسبت به پلاتین</strong>، در کاتالیست‌های
                خودرو، الکترونیک، دندان‌پزشکی و جواهرسازی کاربرد گسترده‌ای
                دارد.
              </p>
              <p>
                پالادیوم در سال‌های اخیر به یکی از پرتقاضاترین فلزات گرانبها
                تبدیل شده است. در AurixMetals، فرآوری تخصصی پالادیوم با
                بالاترین راندمان و شفافیت انجام می‌شود.
              </p>
            </section>

            {/* خواص */}
            <section id="properties">
              <h2>خواص پالادیوم</h2>
              <div className={styles.goldDivider} />
              <ul className={styles.list}>
                <li>
                  <strong>نقطه ذوب:</strong> ۱۵۵۵ درجه سانتی‌گراد — کمتر از
                  پلاتین، اما بالاتر از طلا
                </li>
                <li>
                  <strong>چگالی:</strong> ۱۲.۰۲ گرم بر سانتی‌متر مکعب — سبک‌تر
                  از پلاتین
                </li>
                <li>
                  <strong>مقاومت خوردگی:</strong> عالی — در برابر اکسیداسیون
                  مقاوم است
                </li>
                <li>
                  <strong>خواص کاتالیستی:</strong> عالی — در کاتالیست‌های خودرو
                  کاربرد حیاتی دارد
                </li>
                <li>
                  <strong>قابلیت شکل‌پذیری:</strong> بالا — در جواهرسازی و
                  دندان‌پزشکی استفاده می‌شود
                </li>
              </ul>
            </section>

            {/* منابع */}
            <section id="sources">
              <h2>منابع پالادیوم</h2>
              <div className={styles.goldDivider} />
              <p>
                مهم‌ترین منابع پالادیوم برای فرآوری عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'مبدل کاتالیستی خودروها — مهم‌ترین منبع' },
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'بردها، کانکتورها و قطعات الکترونیکی' },
                  { icon: '🦷', title: 'آلیاژهای دندانی', desc: 'روکش‌ها و قطعات دندان‌پزشکی' },
                  { icon: '💍', title: 'جواهرات', desc: 'آلیاژهای پالادیوم در جواهرسازی' },
                  { icon: '🧪', title: 'کاتالیست‌های شیمیایی', desc: 'کاتالیست‌های مصرف‌شده صنایع شیمیایی' },
                  { icon: '🔬', title: 'تجهیزات آزمایشگاهی', desc: 'بوته‌ها و تجهیزات حاوی پالادیوم' },
                ].map((item) => (
                  <div key={item.title} className={styles.sourceCard}>
                    <span className={styles.sourceIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* فرآیند */}
            <section id="process">
              <h2>فرآیند فرآوری پالادیوم در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآوری پالادیوم یک فرآیند تخصصی و چندمرحله‌ای است:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آنالیز و نمونه‌برداری</h3>
                <p>
                  بار ورودی آنالیز می‌شود تا میزان پالادیوم و سایر فلزات
                  گرانبها تعیین گردد. نمونه شاهد نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>پیش‌فرآوری و غنی‌سازی</h3>
                <p>
                  بار ورودی با روش‌های مکانیکی و حرارتی پیش‌فرآوری می‌شود تا
                  عناصر مزاحم حذف و پالادیوم غنی‌سازی گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>حل‌سازی و جداسازی شیمیایی</h3>
                <p>
                  پالادیوم با روش‌های شیمیایی تخصصی از سایر فلزات گروه پلاتین
                  جدا می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و تحویل</h3>
                <p>
                  پالادیوم خالص‌سازی شده و به شکل اسفنج یا پودر یا <strong>فلز</strong> با خلوص بالا
                  تحویل داده می‌شود. گزارش کامل فرآیند ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* کاربردها */}
            <section id="applications">
              <h2>کاربردهای پالادیوم</h2>
              <div className={styles.goldDivider} />
              <div className={styles.applicationsGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'کاهش آلایندگی خودروها' },
                  { icon: '💻', title: 'الکترونیک', desc: 'اتصالات و قطعات الکترونیکی' },
                  { icon: '🦷', title: 'دندان‌پزشکی', desc: 'روکش‌ها و آلیاژهای دندانی' },
                  { icon: '💍', title: 'جواهرسازی', desc: 'آلیاژهای سفید و مقاوم' },
                  { icon: '🧪', title: 'کاتالیست شیمیایی', desc: 'تسریع واکنش‌های شیمیایی' },
                  { icon: '🔬', title: 'تجهیزات آزمایشگاهی', desc: 'بوته و ظروف مقاوم' },
                ].map((item) => (
                  <div key={item.title} className={styles.applicationCard}>
                    <span className={styles.applicationIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره پالادیوم</h2>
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
                <h2>بار حاوی پالادیوم خود را برای آنالیز ارسال کنید</h2>
                <p>
                  کاتالیست خودرو، ضایعات الکترونیکی یا آلیاژهای دندانی حاوی
                  پالادیوم — برای آنالیز و فرآوری تخصصی با ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
                  </Link>
                  <Link href="/services/platinum-group" className={styles.secondaryCta}>
                    فرآوری PGMs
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