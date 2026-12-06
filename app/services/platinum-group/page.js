// app/services/platinum-group/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './platinum-group.module.css';

export const metadata = {
  title: 'فرآوری فلزات گروه پلاتین (PGMs) | پلاتین، پالادیوم، رودیوم و ایریدیوم | AurixMetals',
  description:
    'فرآوری تخصصی فلزات گروه پلاتین: پلاتین، پالادیوم، رودیوم و ایریدیوم. استحصال از کاتالیست‌های خودرو، ضایعات الکترونیکی و صنعتی با بالاترین راندمان و شفافیت کامل در AurixMetals.',
  keywords: [
    'فرآوری پلاتین',
    'فرآوری پالادیوم',
    'فرآوری رودیوم',
    'فرآوری ایریدیوم',
    'فلزات گروه پلاتین',
    'PGM',
    'استحصال رودیوم',
    'استحصال ایریدیوم',
    'بازیافت کاتالیست خودرو',
    'استحصال پلاتین از کاتالیست',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/platinum-group',
  },
  openGraph: {
    title: 'فرآوری فلزات گروه پلاتین (PGMs) | پلاتین، پالادیوم، رودیوم و ایریدیوم',
    description:
      'فرآوری تخصصی فلزات گروه پلاتین از کاتالیست‌های خودرو، ضایعات الکترونیکی و صنعتی با بالاترین راندمان.',
    url: 'https://aurixmetals.ir/services/platinum-group',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/services/platinum-group.jpg',
        width: 1200,
        height: 630,
        alt: 'فرآوری فلزات گروه پلاتین - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function PlatinumGroupPage() {
  const faqs = [
    {
      q: 'فلزات گروه پلاتین (PGMs) شامل چه فلزاتی هستند؟',
      a: 'فلزات گروه پلاتین شامل شش فلز است: پلاتین (Pt)، پالادیوم (Pd)، رودیوم (Rh)، ایریدیوم (Ir)، روتنیوم (Ru) و اسمیوم (Os). در AurixMetals تخصص اصلی ما روی چهار فلز ارزشمند پلاتین، پالادیوم، رودیوم و ایریدیوم است.',
    },
    {
      q: 'رودیوم در چه منابعی یافت می‌شود؟',
      a: 'رودیوم عمدتاً در کاتالیست‌های خودرو (مبدل کاتالیستی)، ضایعات الکترونیکی، آلیاژهای صنعتی و برخی کانسنگ‌های پلاتینیوم یافت می‌شود. رودیوم یکی از گران‌ترین فلزات جهان است و فرآوری آن نیاز به تخصص بالا دارد.',
    },
    {
      q: 'ایریدیوم چه کاربردهایی دارد؟',
      a: 'ایریدیوم به دلیل نقطه ذوب بسیار بالا (بیش از ۲۴۰۰ درجه سانتی‌گراد) و مقاومت شیمیایی عالی، در صنایع هوافضا، الکترونیک، کاتالیست‌های پیشرفته، بوته‌های ذوب و شمع‌های خودرو استفاده می‌شود.',
    },
    {
      q: 'آیا از کاتالیست خودرو می‌توان پلاتین، پالادیوم و رودیوم استحصال کرد؟',
      a: 'بله، کاتالیست‌های خودرو (مبدل کاتالیستی) یکی از مهم‌ترین منابع پلاتین، پالادیوم و رودیوم هستند. فرآوری تخصصی این کاتالیست‌ها نیاز به تجهیزات و دانش فنی بالا دارد تا راندمان بازیابی حداکثر شود.',
    },
    {
      q: 'چرا فرآوری PGMs تخصصی است؟',
      a: 'فلزات گروه پلاتین دارای خواص شیمیایی مشابه و نقطه ذوب بالا هستند و جداسازی آن‌ها از یکدیگر نیاز به فرآیندهای پیچیده شیمیایی و حرارتی دارد. راندمان بازیابی و خلوص نهایی به شدت به تخصص کارگاه بستگی دارد.',
    },
    {
      q: 'میزان بازیابی PGMs در AurixMetals چقدر است؟',
      a: 'در فرآیند تخصصی و صنعتی، بسته به نوع بار ورودی، راندمان بازیابی فلزات گروه پلاتین معمولاً بین ۹۵ تا ۹۹ درصد است.',
    },
  ];

  const toc = [
    { id: 'intro', label: 'فلزات گروه پلاتین (PGMs) چیست؟' },
    { id: 'platinum', label: 'پلاتین (Platinum)' },
    { id: 'palladium', label: 'پالادیوم (Palladium)' },
    { id: 'rhodium', label: 'رودیوم (Rhodium) — تخصص ویژه' },
    { id: 'iridium', label: 'ایریدیوم (Iridium) — تخصص ویژه' },
    { id: 'sources', label: 'منابع و کاربردهای PGMs' },
    { id: 'comparison', label: 'جدول مقایسه چهار فلز' },
    { id: 'faq', label: 'سوالات متداول' },
  ];

  // ===== اطلاعات چهار فلز =====
  const metals = [
    {
      id: 'platinum',
      slug: 'platinum',
      icon: '💠',
      name: 'پلاتین (Platinum)',
      symbol: 'Pt',
      meltingPoint: '۱۷۶۸°C',
      source: 'کاتالیست خودرو، جواهرات',
      application: 'جواهرسازی، کاتالیست، پزشکی',
      desc: 'پلاتین یکی از شناخته‌شده‌ترین فلزات گروه پلاتین است که به دلیل مقاومت بالا در برابر خوردگی، نقطه ذوب بالا و خواص کاتالیستی عالی، در جواهرسازی، صنایع خودرو (کاتالیست)، الکترونیک و پزشکی کاربرد دارد.',
      specialty: false,
    },
    {
      id: 'palladium',
      slug: 'palladium',
      icon: '💜',
      name: 'پالادیوم (Palladium)',
      symbol: 'Pd',
      meltingPoint: '۱۵۵۵°C',
      source: 'کاتالیست خودرو، الکترونیک',
      application: 'الکترونیک، دندان‌پزشکی',
      desc: 'پالادیوم فلزی با چگالی کمتر و نقطه ذوب پایین‌تر نسبت به پلاتین است و به دلیل خواص کاتالیستی عالی، در کاتالیست‌های خودرو، الکترونیک، دندان‌پزشکی و جواهرسازی کاربرد گسترده‌ای دارد.',
      specialty: false,
    },
    {
      id: 'rhodium',
      slug: 'rhodium',
      icon: '🔷',
      name: 'رودیوم (Rhodium)',
      symbol: 'Rh',
      meltingPoint: '۱۹۶۴°C',
      source: 'کاتالیست خودرو، صنعتی',
      application: 'پوشش نوری، کاتالیست',
      desc: 'رودیوم یکی از گران‌ترین فلزات جهان است و به دلیل مقاومت بسیار بالا در برابر خوردگی و خواص کاتالیستی منحصربه‌فرد، در کاتالیست‌های خودرو، صنایع شیشه‌سازی، الکترونیک و جواهرسازی کاربرد دارد.',
      specialty: true,
    },
    {
      id: 'iridium',
      slug: 'iridium',
      icon: '⚪',
      name: 'ایریدیوم (Iridium)',
      symbol: 'Ir',
      meltingPoint: '۲۴۴۶°C',
      source: 'کاتالیست پیشرفته، هوافضا',
      application: 'هوافضا، الکترونیک',
      desc: 'ایریدیوم دارای بالاترین نقطه ذوب در بین فلزات (بیش از ۲۴۰۰ درجه سانتی‌گراد) و مقاومت شیمیایی فوق‌العاده است. این فلز در صنایع هوافضا، الکترونیک، کاتالیست‌های پیشرفته، بوته‌های ذوب و شمع‌های خودرو کاربرد دارد.',
      specialty: true,
    },
  ];

  return (
    <>
      {/* ===== JSON-LD: Service + Article + FAQPage + BreadcrumbList + ItemList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': 'https://aurixmetals.ir/services/platinum-group#service',
                name: 'فرآوری فلزات گروه پلاتین (PGMs)',
                serviceType: 'فرآوری فلزات گرانبها',
                description:
                  'فرآوری تخصصی پلاتین، پالادیوم، رودیوم و ایریدیوم از کاتالیست‌های خودرو، ضایعات الکترونیکی و صنعتی.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/platinum-group',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/platinum-group#article',
                headline:
                  'فرآوری تخصصی فلزات گروه پلاتین (PGMs): پلاتین، پالادیوم، رودیوم و ایریدیوم',
                description:
                  'راهنمای کامل فرآوری و استحصال فلزات گروه پلاتین از کاتالیست خودرو، ضایعات الکترونیکی و صنعتی.',
                image: [
                  'https://aurixmetals.ir/images/aurix/services/platinum-group.jpg',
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
                  'https://aurixmetals.ir/services/platinum-group',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'ItemList',
                '@id': 'https://aurixmetals.ir/services/platinum-group#metals',
                name: 'فلزات گروه پلاتین قابل فرآوری',
                itemListElement: metals.map((metal, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  name: metal.name,
                  description: metal.desc,
                  url: `https://aurixmetals.ir/services/${metal.slug}`,
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/platinum-group#faq',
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
                    name: 'فلزات گروه پلاتین',
                    item: 'https://aurixmetals.ir/services/platinum-group',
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
          src="/images/aurix/services/platinum-group.jpg"
          alt="فرآوری فلزات گروه پلاتین در AurixMetals"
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
            <span>فلزات گروه پلاتین</span>
          </nav>
          <h1 className={styles.heroTitle}>
            فرآوری تخصصی فلزات گروه پلاتین (PGMs)
          </h1>
          <p className={styles.heroSub}>
            پلاتین، پالادیوم، رودیوم و ایریدیوم — استحصال از کاتالیست خودرو،
            ضایعات الکترونیکی و صنعتی با راندمان ۹۵-۹۹٪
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
              درخواست آنالیز PGMs
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* مقدمه */}
            <section id="intro">
              <h2>فلزات گروه پلاتین (PGMs) چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>فلزات گروه پلاتین (PGMs)</strong> شامل شش فلز با خواص
                شیمیایی مشابه هستند: پلاتین (Pt)، پالادیوم (Pd)، رودیوم (Rh)،
                ایریدیوم (Ir)، روتنیوم (Ru) و اسمیوم (Os). این فلزات به دلیل
                <strong>نقطه ذوب بالا</strong>،{' '}
                <strong>مقاومت شیمیایی عالی</strong> و{' '}
                <strong>خواص کاتالیستی منحصربه‌فرد</strong>، در صنایع پیشرفته
                کاربرد گسترده‌ای دارند.
              </p>
              <p>
                در AurixMetals تخصص اصلی ما روی چهار فلز ارزشمند{' '}
                <strong>پلاتین، پالادیوم، رودیوم و ایریدیوم</strong> است. این
                چهار فلز به دلیل ارزش بالا و کاربردهای صنعتی حیاتی، از مهم‌ترین
                فلزات گرانبها محسوب می‌شوند و فرآوری آن‌ها نیاز به دانش فنی و
                تجهیزات تخصصی دارد.
              </p>
            </section>

            {/* چهار فلز — کارت‌های لینک‌دار */}
            {metals.map((metal) => (
              <section key={metal.id} id={metal.id}>
                <div className={styles.metalHeader}>
                  <h2>
                    {metal.icon} {metal.name}
                  </h2>
                  {metal.specialty && (
                    <div className={styles.specialtyBadge}>⭐ تخصص ویژه</div>
                  )}
                </div>
                <div className={styles.goldDivider} />
                <p>{metal.desc}</p>

                <div className={styles.metalInfoGrid}>
                  <div className={styles.metalInfoItem}>
                    <strong>نماد شیمیایی</strong>
                    <span>{metal.symbol}</span>
                  </div>
                  <div className={styles.metalInfoItem}>
                    <strong>نقطه ذوب</strong>
                    <span>{metal.meltingPoint}</span>
                  </div>
                  <div className={styles.metalInfoItem}>
                    <strong>منبع اصلی</strong>
                    <span>{metal.source}</span>
                  </div>
                  <div className={styles.metalInfoItem}>
                    <strong>کاربرد شاخص</strong>
                    <span>{metal.application}</span>
                  </div>
                </div>

                <Link
                  href={`/services/${metal.slug}`}
                  className={styles.metalDetailLink}
                >
                  مشاهده صفحه تخصصی {metal.name} ←
                </Link>
              </section>
            ))}

            {/* منابع */}
            <section id="sources">
              <h2>منابع و کاربردهای PGMs</h2>
              <div className={styles.goldDivider} />
              <p>
                فلزات گروه پلاتین از منابع مختلفی استحصال می‌شوند. مهم‌ترین
                منابع عبارت‌اند از:
              </p>
              <div className={styles.sourcesGrid}>
                {[
                  { icon: '🚗', title: 'کاتالیست خودرو', desc: 'مبدل کاتالیستی خودروها — مهم‌ترین منبع PGMs' },
                  { icon: '💻', title: 'ضایعات الکترونیکی', desc: 'بردها، کانکتورها و قطعات الکترونیکی' },
                  { icon: '🏭', title: 'ضایعات صنعتی', desc: 'آلیاژها، بوته‌های ذوب و تجهیزات صنعتی' },
                  { icon: '🧪', title: 'کاتالیست‌های شیمیایی', desc: 'کاتالیست‌های مصرف‌شده در صنایع شیمیایی' },
                  { icon: '💍', title: 'جواهرات و آلیاژها', desc: 'جواهرات حاوی پلاتین و پالادیوم' },
                  { icon: '🩺', title: 'تجهیزات پزشکی', desc: 'ابزارهای پزشکی و آلیاژهای دندانی' },
                ].map((item) => (
                  <div key={item.title} className={styles.sourceCard}>
                    <span className={styles.sourceIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* جدول مقایسه */}
            <section id="comparison">
              <h2>جدول مقایسه چهار فلز</h2>
              <div className={styles.goldDivider} />
              <div className={styles.compareTable}>
                <div className={styles.compareHeader}>
                  <span>فلز</span>
                  <span>نماد</span>
                  <span>نقطه ذوب</span>
                  <span>منبع اصلی</span>
                  <span>کاربرد شاخص</span>
                </div>
                {metals.map((metal) => (
                  <div key={metal.id} className={styles.compareRow}>
                    <span>
                      <Link
                        href={`/services/${metal.slug}`}
                        className={styles.tableLink}
                      >
                        {metal.name.split(' (')[0]}
                      </Link>
                    </span>
                    <span>{metal.symbol}</span>
                    <span>{metal.meltingPoint}</span>
                    <span>{metal.source}</span>
                    <span>{metal.application}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره فلزات گروه پلاتین</h2>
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
                <h2>بار حاوی PGMs خود را برای آنالیز ارسال کنید</h2>
                <p>
                  کاتالیست خودرو، ضایعات الکترونیکی یا صنعتی حاوی پلاتین،
                  پالادیوم، رودیوم و ایریدیوم — برای آنالیز و فرآوری تخصصی با
                  ما تماس بگیرید.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست آنالیز بار
                  </Link>
                  <Link href="/services/fire-assay" className={styles.secondaryCta}>
                    آنالیز Fire Assay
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