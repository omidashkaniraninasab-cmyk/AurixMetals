// app/cooperation/page.js
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'همکاری | قالکاری، آنالیز Fire Assay و فرآوری PGMs | AurixMetals',
  description:
    'همکاری با AurixMetals در زمینه قالکاری طلا، آنالیز Fire Assay، استحصال و بازیابی پلاتین، پالادیوم، رودیوم و ایریدیوم. از مشاوره رایگان تا فاز صنعتی — با شفافیت کامل.',
  keywords: [
    'همکاری قالکاری',
    'همکاری با AurixMetals',
    'همکاری طلاسازان',
    'قالکاری قرارداد',
    'فرآوری فلزات گرانبها همکاری',
    'همکاری معدنی طلا',
    'همکاری ضایعات الکترونیکی',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/cooperation',
  },
  openGraph: {
    title: 'همکاری | AurixMetals',
    description:
      'همکاری با AurixMetals در زمینه قالکاری، آنالیز Fire Assay و فرآوری فلزات گرانبها.',
    url: 'https://aurixmetals.ir/cooperation',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'همکاری با AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function CooperationPage() {
  const faqs = [
    {
      q: 'حداقل حجم بار برای همکاری چقدر است؟',
      a: 'برای نمونه‌های آزمایشی، حداقل ۱۰ کیلوگرم و برای فاز صنعتی، ۱۰۰۰ کیلوگرم (یک تن) در نظر گرفته می‌شود. برای اطلاع دقیق‌تر با ما تماس بگیرید.',
    },
    {
      q: 'چه مواد اولیه‌ای قابل پذیرش هستند؟',
      a: 'خاک زرگری، ضایعات الکترونیکی، لجن‌های صنعتی، براده‌ها، فیلترها، کاتالیست خودرو و هر گونه ماده حاوی فلزات گرانبها (طلا، نقره، پلاتین، پالادیوم، رودیوم و ایریدیوم) قابل پذیرش است.',
    },
    {
      q: 'آیا امکان همکاری بلندمدت وجود دارد؟',
      a: 'بله، ما از قراردادهای تک‌باره تا همکاری‌های بلندمدت و مستمر با طلاسازان، شرکت‌ها و معادن همکاری می‌کنیم. برای همکاری بلندمدت، تخفیف ویژه حجم بالا در نظر گرفته می‌شود.',
    },
    {
      q: 'فرآیند تسویه حساب چگونه است؟',
      a: 'تسویه حساب پس از اتمام فرآیند و تحویل فلز خالص انجام می‌شود. پرداخت نقدی و تسویه فوری با ارائه گزارش کامل و گواهینامه خلوص.',
    },
    {
      q: 'آیا نمونه شاهد نگهداری می‌شود؟',
      a: 'بله، نمونه شاهد بخشی از فرآیند استاندارد ماست. این نمونه برای بررسی مجدد و حل اختلاف احتمالی نگهداری می‌شود و نشانه شفافیت کارگاه است.',
    },
    {
      q: 'آیا می‌توانم در مراحل کلیدی حضور داشته باشم؟',
      a: 'بله، حضور صاحب بار در مراحل کلیدی مانند نمونه‌برداری، توزین و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
  ];

  return (
    <>
      {/* ===== JSON-LD: WebPage + Service + FAQPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': 'https://aurixmetals.ir/cooperation#webpage',
                name: 'همکاری با AurixMetals',
                description:
                  'همکاری با AurixMetals در زمینه قالکاری طلا، آنالیز Fire Assay و فرآوری فلزات گرانبها.',
                url: 'https://aurixmetals.ir/cooperation',
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'Service',
                  name: 'همکاری در فرآوری فلزات گرانبها',
                  serviceType: 'همکاری صنعتی',
                  provider: {
                    '@type': 'LocalBusiness',
                    name: 'AurixMetals',
                    url: 'https://aurixmetals.ir',
                    telephone: '+98-9120336514',
                  },
                  areaServed: { '@type': 'City', name: 'تهران' },
                  description:
                    'همکاری از مشاوره اولیه تا فاز صنعتی در زمینه قالکاری، آنالیز Fire Assay و فرآوری PGMs.',
                },
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/cooperation#faq',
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
                    name: 'همکاری',
                    item: 'https://aurixmetals.ir/cooperation',
                  },
                ],
              },
            ],
          }),
        }}
      />

      <section className={styles.cooperationPage}>
        <div className={styles.cooperationContainer}>
          {/* ===== هدر صفحه ===== */}
          <div className={styles.pageHeader}>
            <nav className={styles.breadcrumb} aria-label="breadcrumb">
              <Link href="/">خانه</Link>
              <span>/</span>
              <span>همکاری</span>
            </nav>
            <h1 className={styles.pageTitle}>نحوه همکاری با ما</h1>
            <div className={styles.goldDivider}></div>
            <p className={styles.pageSubtitle}>
              از مشاوره اولیه تا تحویل فلز خالص، همه مراحل با شفافیت و دقت انجام
              می‌شود
            </p>
          </div>

          {/* ===== مراحل همکاری ===== */}
          <section className={styles.stepsSection}>
            <h2 className={styles.sectionTitle}>مراحل همکاری</h2>
            <div className={styles.stepsList}>
              <div className={styles.stepRow}>
                <div className={styles.stepBadge}>۱</div>
                <div className={styles.stepCard}>
                  <h3>تماس و مشاوره اولیه رایگان 📞</h3>
                  <p>
                    با کارشناسان مجرب ما تماس بگیرید و نیاز خود را مطرح کنید.
                    در این مرحله، نوع ماده اولیه، حجم تقریبی و روش‌های پیشنهادی
                    بررسی می‌شود.
                  </p>
                  <div className={styles.stepDetail}>
                    <span>⏱️ زمان: ۱۵-۳۰ دقیقه</span>
                    <span>📋 خروجی: تعیین روش بهینه</span>
                  </div>
                </div>
              </div>

              <div className={styles.stepRow}>
                <div className={styles.stepBadge}>۲</div>
                <div className={styles.stepCard}>
                  <h3>ارسال نمونه (۱۰ کیلوگرم تا ۱ تن) 📦</h3>
                  <p>
                    نمونه خود را برای آزمایش و بررسی به واحد ما ارسال کنید.
                    نمونه‌برداری اصولی با حضور شما یا نماینده‌تان انجام می‌شود.
                  </p>
                  <div className={styles.stepDetail}>
                    <span>📦 حداقل نمونه: ۱۰ کیلوگرم</span>
                    <span>🔬 آنالیز اولیه</span>
                  </div>
                </div>
              </div>

              <div className={styles.stepRow}>
                <div className={styles.stepBadge}>۳</div>
                <div className={styles.stepCard}>
                  <h3>آزمایش و انتخاب بهترین روش فرآوری 🔬</h3>
                  <p>
                    انجام آزمایش‌های تخصصی بر روی نمونه و انتخاب بهینه‌ترین روش
                    فرآوری بر اساس نوع ماده، عیار و حجم.
                  </p>
                  <div className={styles.stepDetail}>
                    <span>🧪 روش‌های فیزیکی، شیمیایی، سیانیدی</span>
                    <span>📊 گزارش کامل آزمایش</span>
                  </div>
                </div>
              </div>

              <div className={styles.stepRow}>
                <div className={styles.stepBadge}>۴</div>
                <div className={styles.stepCard}>
                  <h3>فرآوری و تحویل فلز خالص 💎</h3>
                  <p>
                    انجام فرآیند استحصال با حضور شما در مراحل کلیدی و تحویل فلز
                    خالص به همراه گواهینامه خلوص معتبر.
                  </p>
                  <div className={styles.stepDetail}>
                    <span>📜 گواهینامه خلوص</span>
                    <span>⚡ زمان: ۳-۷ روز کاری</span>
                  </div>
                </div>
              </div>

              <div className={styles.stepRow}>
                <div className={styles.stepBadge}>۵</div>
                <div className={styles.stepCard}>
                  <h3>اجرای فاز صنعتی 🏢</h3>
                  <p>
                    پس از تأیید کیفیت در مرحله آزمایشی، تولید در مقیاس صنعتی با
                    همان استانداردها و کیفیت تضمین شده آغاز می‌شود.
                  </p>
                  <div className={styles.stepDetail}>
                    <span>📈 افزایش راندمان</span>
                    <span>🤝 قراردادهای بلندمدت</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== مزایای همکاری ===== */}
          <section className={styles.benefitsSection}>
            <h2 className={styles.sectionTitle}>مزایای همکاری با ما</h2>
            <div className={styles.benefitsGrid}>
              {[
                { icon: '📈', title: 'بازیابی ۹۵-۹۹٪', desc: 'بالاترین نرخ بازیابی فلزات با استفاده از روش‌های بهینه' },
                { icon: '⚡', title: 'سرعت بالا', desc: 'انجام سریع فرآیندها با حفظ کیفیت و دقت' },
                { icon: '🔬', title: 'تکنولوژی پیشرفته', desc: 'استفاده از جدیدترین تجهیزات و روش‌های روز دنیا' },
                { icon: '💰', title: 'مقرون به صرفه', desc: 'بهینه‌سازی هزینه‌ها با کاهش ضایعات و افزایش بازدهی' },
                { icon: '🌿', title: 'محیط زیست', desc: 'رعایت کامل استانداردهای زیست‌محیطی در تمام مراحل' },
                { icon: '🤝', title: 'پشتیبانی کامل', desc: 'مشاوره و پشتیبانی در تمام مراحل همکاری' },
                { icon: '📊', title: 'گزارش‌دهی دقیق', desc: 'شفافیت کامل در فرآیندها با گزارش‌های تصویری و عددی' },
                { icon: '🎯', title: 'تضمین کیفیت', desc: 'گواهینامه‌های معتبر خلوص با استانداردهای بین‌المللی' },
                { icon: '🔐', title: 'امنیت بالا', desc: 'حفظ محرمانگی اطلاعات و امنیت کامل نمونه‌ها' },
              ].map((item) => (
                <div key={item.title} className={styles.benefitCard}>
                  <span className={styles.benefitIcon}>{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ===== شرایط همکاری ===== */}
          <section className={styles.conditionsSection}>
            <h2 className={styles.sectionTitle}>شرایط همکاری</h2>
            <div className={styles.conditionsBox}>
              {[
                { title: 'حداقل حجم قابل قبول', desc: '۱۰ کیلوگرم برای نمونه‌های آزمایشی و ۱۰۰۰ کیلوگرم برای فاز صنعتی' },
                { title: 'انواع مواد اولیه قابل پذیرش', desc: 'خاک زرگری، ضایعات الکترونیکی، لجن‌های صنعتی، براده‌ها، فیلترها و هر گونه ماده حاوی فلزات گرانبها' },
                { title: 'مدت زمان همکاری', desc: 'از قراردادهای تک‌باره تا همکاری‌های بلندمدت و مستمر' },
                { title: 'تسویه حساب', desc: 'پرداخت نقدی و تسویه فوری پس از اتمام فرآیند و تحویل فلز خالص' },
                { title: 'گواهینامه‌ها', desc: 'صدور گواهینامه خلوص معتبر با قابلیت راستی‌آزمایی' },
              ].map((item) => (
                <div key={item.title} className={styles.conditionItem}>
                  <span className={styles.conditionIcon}>✅</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p>
  انواع مواد اولیه قابل پذیرش:{' '}
  <Link href="/qalkari" className={styles.inlineLink}>خاک زرگری</Link>،{' '}
  <Link href="/services/e-waste-recycling" className={styles.inlineLink}>ضایعات الکترونیکی</Link>،{' '}
  لجن‌های صنعتی، براده‌ها،{' '}
  <Link href="/services/platinum-group" className={styles.inlineLink}>کاتالیست خودرو</Link> و...
</p>
          </section>

          {/* ===== مقایسه ===== */}
          <section className={styles.vsSection}>
            <h2 className={styles.sectionTitle}>
              مقایسه اوریکس متالز با قالکاری معمولی
            </h2>
            <div className={styles.vsGrid}>
              <div className={styles.vsGreenCard}>
                <h4>روش اوریکس ✅</h4>
                <ul>
                  <li>• شفافیت کامل در تمام مراحل</li>
                  <li>• حضور شما در تمام مراحل کلیدی</li>
                  <li>• تا ۹۹٪ بازیافت فلزات</li>
                  <li>• گزارش‌های تصویری و عددی</li>
                  <li>• گواهینامه خلوص معتبر</li>
                </ul>
              </div>

              <div className={styles.vsRedCard}>
                <h4>روش معمولی ❌</h4>
                <ul>
                  <li>• بدون شفافیت در فرآیند</li>
                  <li>• عدم حضور شما در مراحل</li>
                  <li>• تنها ۸۵-۹۰٪ بازیافت</li>
                  <li>• بدون گزارش دقیق</li>
                  <li>• بدون گواهینامه معتبر</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ===== ویژه طلاسازان ===== */}
          <section className={styles.specialSection}>
            <div className={styles.specialCard}>
              <h2>🎁 ویژه طلاسازان</h2>
              <div className={styles.specialItems}>
                <p>بازیافت تا ۹۹٪ <span className={styles.goldCheck}>✓</span></p>
                <p>فرآیند کاملاً شفاف <span className={styles.goldCheck}>✓</span></p>
                <p>قیمت‌گذاری منصفانه <span className={styles.goldCheck}>✓</span></p>
                <p>تخفیف ویژه حجم بالا <span className={styles.goldCheck}>✓</span></p>
              </div>
              <div className={styles.specialDivider}></div>
              <p className={styles.specialSlogan}>کسب‌وکار بهتر = مشتریان راضی</p>
            </div>
          </section>

          {/* ===== FAQ ===== */}
          <section className={styles.faqSection}>
            <h2 className={styles.sectionTitle}>سوالات متداول درباره همکاری</h2>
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
            <div className={styles.ctaBox}>
              <h3>برای شروع همکاری، هم‌اکنون تماس بگیرید</h3>
              <p className={styles.ctaSub}>مشاوره اولیه کاملاً رایگان است</p>
              <div className={styles.ctaPhones}>
                <a href="tel:+989120336514" className={styles.ctaPhone}>
                  📞 ۰۹۱۲۰۳۳۶۵۱۴
                </a>
                <a href="tel:+989124590995" className={styles.ctaPhone}>
                  📞 ۰۹۱۲۴۵۹۰۹۹۵
                </a>
              </div>
              <Link href="/contact" className={styles.ctaBtn}>
                فرم تماس
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}