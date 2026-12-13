// app/services/rhodium/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './rhodium.module.css';

export const metadata = {
  title: 'استحصال و فرآوری تخصصی رودیوم (Rhodium) | AurixMetals',
  description:
    'فرآوری تخصصی رودیوم از کاتالیست خودرو، ضایعات الکترونیکی و صنعتی. استحصال رودیوم با بالاترین راندمان و خلوص در AurixMetals — تخصص ویژه ما. تماس بگیرید.',
  keywords: [
    'استحصال رودیوم',
    'فرآوری رودیوم',
    'بازیافت رودیوم',
    'رودیوم از کاتالیست خودرو',
    'قیمت رودیوم',
    'رودیوم چیست',
    'استخراج رودیوم',
    'Rhodium',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/rhodium',
  },
  openGraph: {
    title: 'استحصال و فرآوری تخصصی رودیوم (Rhodium) | AurixMetals',
    description:
      'فرآوری تخصصی رودیوم از کاتالیست خودرو، ضایعات الکترونیکی و صنعتی با بالاترین راندمان.',
    url: 'https://aurixmetals.ir/services/rhodium',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/rhodium.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری تخصصی رودیوم - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function RhodiumPage() {
  const faqs = [
    {
      q: 'رودیوم چیست و چرا گران است؟',
      a: 'رودیوم (Rhodium) یکی از فلزات گروه پلاتین (PGMs) با نماد Rh و عدد اتمی ۴۵ است. این فلز به دلیل کمیابی بسیار بالا، مقاومت عالی در برابر خوردگی و خواص کاتالیستی منحصربه‌فرد، یکی از گران‌ترین فلزات جهان محسوب می‌شود. تولید جهانی رودیوم بسیار محدود است و بیشتر آن به عنوان محصول جانبی استخراج پلاتین و پالادیوم به دست می‌آید.',
    },
    {
      q: 'رودیوم در چه منابعی یافت می‌شود؟',
      a: 'مهم‌ترین منابع رودیوم عبارت‌اند از: کاتالیست‌های خودرو (مبدل کاتالیستی)، ضایعات الکترونیکی، آلیاژهای صنعتی، کاتالیست‌های شیمیایی مصرف‌شده و برخی کانسنگ‌های پلاتینیوم. در ایران، کاتالیست خودرو و ضایعات الکترونیکی مهم‌ترین منابع بازیافت رودیوم هستند.',
    },
    {
      q: 'فرآوری رودیوم چه تفاوتی با سایر فلزات گرانبها دارد؟',
      a: 'فرآوری رودیوم به دلیل خواص شیمیایی خاص و نقطه ذوب بالا (۱۹۶۴ درجه سانتی‌گراد) بسیار پیچیده‌تر از طلا و نقره است. جداسازی رودیوم از سایر فلزات گروه پلاتین نیاز به فرآیندهای شیمیایی تخصصی و تجهیزات ویژه دارد. به همین دلیل، فرآوری رودیوم فقط در کارگاه‌های تخصصی و با دانش فنی بالا انجام می‌شود.',
    },
    {
      q: 'آیا از کاتالیست خودرو می‌توان رودیوم استحصال کرد؟',
      a: 'بله، کاتالیست‌های خودرو (مبدل کاتالیستی) یکی از مهم‌ترین منابع رودیوم هستند. مبدل‌های کاتالیستی حاوی پلاتین، پالادیوم و رودیوم هستند و فرآوری تخصصی آن‌ها می‌تواند راندمان بازیابی بالایی داشته باشد.',
    },
    {
      q: 'میزان بازیابی رودیوم در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی رودیوم معمولاً بین ۹۵ تا ۹۹ درصد است. ما با تجهیزات پیشرفته و فرآیند شفاف، بالاترین راندمان را برای مشتریان فراهم می‌کنیم.',
    },
    {
      q: 'آیا می‌توانم هنگام فرآوری رودیوم حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'رودیوم چیست؟' },
    { id: 'why-expensive', label: 'چرا رودیوم گران است؟' },
    { id: 'sources', label: 'منابع رودیوم' },
    { id: 'process', label: 'فرآیند فرآوری رودیوم' },
    { id: 'applications', label: 'کاربردهای رودیوم' },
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
                '@id': 'https://aurixmetals.ir/services/rhodium#service',
                name: 'استحصال و فرآوری تخصصی رودیوم',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی رودیوم از کاتالیست خودرو، ضایعات الکترونیکی و صنعتی با بالاترین راندمان و خلوص.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/rhodium',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/rhodium#article',
                headline: 'استحصال و فرآوری تخصصی رودیوم (Rhodium)',
                description:
                  'راهنمای کامل رودیوم، منابع، فرآیند فرآوری و کاربردهای آن — تخصص ویژه AurixMetals.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/rhodium.jpg',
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
                mainEntityOfPage: 'https://aurixmetals.ir/services/rhodium',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/rhodium#faq',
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
                    name: 'فرآوری رودیوم',
                    item: 'https://aurixmetals.ir/services/rhodium',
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
          src="/images/aurix/services/rhodium.jpg"
          alt="فرآوری تخصصی رودیوم در AurixMetals"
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
            <span>فرآوری رودیوم</span>
          </nav>
          <h1 className={styles.heroTitle}>
            استحصال و فرآوری تخصصی رودیوم
          </h1>
          <p className={styles.heroSub}>
            Rhodium — یکی از گران‌ترین فلزات جهان — تخصص ویژه AurixMetals
          </p>
          <div className={styles.specialtyBadge}>⭐ تخصص ویژه</div>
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
              درخواست آنالیز رودیوم
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* رودیوم چیست */}
            <section id="what-is">
              <h2>رودیوم چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>رودیوم (Rhodium)</strong> با نماد شیمیایی <strong>Rh</strong>{' '}
                و عدد اتمی ۴۵، یکی از شش فلز گروه پلاتین (PGMs) است. این فلز
                به دلیل <strong>مقاومت فوق‌العاده در برابر خوردگی</strong>،{' '}
                <strong>نقطه ذوب بالا (۱۹۶۴ درجه سانتی‌گراد)</strong> و{' '}
                <strong>خواص کاتالیستی منحصربه‌فرد</strong>، یکی از ارزشمندترین
                و گران‌ترین فلزات جهان محسوب می‌شود.
              </p>
              <p>
                رودیوم معمولاً به عنوان محصول جانبی استخراج پلاتین و پالادیوم
                به دست می‌آید و تولید جهانی آن بسیار محدود است. به همین دلیل،
                قیمت رودیوم در بازارهای جهانی بسیار بالا و نوسانی است. در
                AurixMetals، فرآوری تخصصی رودیوم یکی از تخصص‌های اصلی ماست.
              </p>
            </section>

            {/* چرا گران */}
            <section id="why-expensive">
              <h2>چرا رودیوم گران است؟</h2>
              <div className={styles.goldDivider} />
              <p>
                عوامل متعددی باعث ارزش بالای رودیوم می‌شوند:
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>کمیابی:</strong> رودیوم یکی از نادرترین فلزات روی
                  زمین است و تولید سالانه آن بسیار محدود است.
                </li>
                <li>
                  <strong>تقاضای صنعتی بالا:</strong> رودیوم در کاتالیست‌های
                  خودرو و صنایع شیشه‌سازی کاربرد حیاتی دارد.
                </li>
                <li>
                  <strong>سختی فرآوری:</strong> استحصال و خالص‌سازی رودیوم نیاز
                  به فرآیندهای پیچیده شیمیایی و تجهیزات تخصصی دارد.
                </li>
                <li>
                  <strong>وابستگی به عرضه:</strong> بیشتر رودیوم جهان از
                  آفریقای جنوبی تأمین می‌شود و عرضه آن محدود است.
                </li>
              </ul>
            </section>

            {/* منابع */}
            <section id="sources">
              <h2>منابع رودیوم</h2>
              <div className={styles.goldDivider} />
              <p>
                مهم‌ترین منابع رودیوم برای فرآوری عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'مبدل کاتالیستی خودروها — مهم‌ترین منبع' },
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'بردها و قطعات الکترونیکی' },
                  { icon: '🏭', title: 'ضایعات صنعتی', desc: 'آلیاژها و تجهیزات صنعتی' },
                  { icon: '🧪', title: 'کاتالیست‌های شیمیایی', desc: 'کاتالیست‌های مصرف‌شده صنایع شیمیایی' },
                  { icon: '🪞', title: 'صنایع شیشه‌سازی', desc: 'بوته‌ها و تجهیزات حاوی رودیوم' },
                  { icon: '💍', title: 'جواهرسازی', desc: 'پوشش‌های رودیوم روی جواهرات' },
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
              <h2>فرآیند فرآوری رودیوم در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآوری رودیوم یک فرآیند تخصصی و چندمرحله‌ای است که نیاز به دانش
                فنی بالا و تجهیزات ویژه دارد:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>آنالیز و نمونه‌برداری</h3>
                <p>
                  بار ورودی آنالیز می‌شود تا میزان رودیوم و سایر فلزات گرانبها
                  تعیین گردد. نمونه شاهد نگهداری می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>پیش‌فرآوری و غنی‌سازی</h3>
                <p>
                  بار ورودی با روش‌های مکانیکی و حرارتی پیش‌فرآوری می‌شود تا
                  عناصر مزاحم حذف و رودیوم غنی‌سازی گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>حل‌سازی و جداسازی شیمیایی</h3>
                <p>
                  رودیوم با روش‌های شیمیایی تخصصی از سایر فلزات گروه پلاتین جدا
                  می‌شود. این مرحله نیاز به دانش فنی بالا و کنترل دقیق دارد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>تصفیه و تحویل</h3>
                <p>
                  رودیوم خالص‌سازی شده و به شکل اسفنج یا پودر یا <strong>فلز</strong> با خلوص بالا
                  تحویل داده می‌شود. گزارش کامل فرآیند ارائه می‌گردد.
                </p>
              </div>
            </section>

            {/* کاربردها */}
            <section id="applications">
              <h2>کاربردهای رودیوم</h2>
              <div className={styles.goldDivider} />
              <div className={styles.applicationsGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'کاهش آلایندگی خودروها' },
                  { icon: '🪞', title: 'آینه‌های نوری', desc: 'پوشش بازتابنده در آینه‌ها' },
                  { icon: '💡', title: 'صنایع روشنایی', desc: 'بازتابنده‌های نوری' },
                  { icon: '💍', title: 'جواهرسازی', desc: 'پوشش سفید و درخشان روی جواهرات' },
                  { icon: '🧪', title: 'کاتالیست شیمیایی', desc: 'تسریع واکنش‌های شیمیایی' },
                  { icon: '✈️', title: 'صنایع هوافضا', desc: 'قطعات مقاوم به حرارت' },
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
              <h2>سوالات متداول درباره رودیوم</h2>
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
                <h2>بار حاوی رودیوم خود را برای آنالیز ارسال کنید</h2>
                <p>
                  کاتالیست خودرو، ضایعات الکترونیکی یا صنعتی حاوی رودیوم —
                  برای آنالیز و فرآوری تخصصی با ما تماس بگیرید.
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