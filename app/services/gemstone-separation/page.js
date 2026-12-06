// app/services/gemstone-separation/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './gemstone-separation.module.css';

export const metadata = {
  title: 'جداسازی سنگ جواهر از طلای سفید | خدمات تخصصی | AurixMetals',
  description:
    'خدمات تخصصی جداسازی و بازیابی سنگ‌های قیمتی از طلای سفید و آلیاژهای گرانبها با دقت بالا و حفظ کیفیت سنگ‌ها. جداسازی الماس، یاقوت، زمرد و سنگ‌های نیمه‌قیمتی در AurixMetals.',
  keywords: [
    'جداسازی سنگ جواهر',
    'جداسازی سنگ از طلای سفید',
    'بازیابی سنگ قیمتی',
    'جداسازی الماس از طلا',
    'جداسازی یاقوت',
    'جداسازی زمرد',
    'استخراج سنگ از جواهرات',
    'Gemstone separation',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/services/gemstone-separation',
  },
  openGraph: {
    title: 'جداسازی سنگ جواهر از طلای سفید | AurixMetals',
    description:
      'خدمات تخصصی جداسازی و بازیابی سنگ‌های قیمتی از طلای سفید و آلیاژهای گرانبها با دقت بالا.',
    url: 'https://aurixmetals.ir/services/gemstone-separation',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/gemstone/gemstone.jpg',
        width: 1200,
        height: 630,
        alt: 'جداسازی سنگ جواهر از طلای سفید - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'article',
  },
};

export default function GemstoneSeparationPage() {
  const faqs = [
    {
      q: 'جداسازی سنگ جواهر از طلای سفید چیست؟',
      a: 'جداسازی سنگ جواهر فرآیندی تخصصی است که طی آن، سنگ‌های قیمتی (مانند الماس، یاقوت، زمرد و...) از قالب طلای سفید یا سایر آلیاژهای گرانبها جدا می‌شوند. این کار معمولاً برای بازیابی سنگ‌ها از جواهرات مستعمل، شکسته یا تغییر مدل انجام می‌شود.',
    },
    {
      q: 'آیا جداسازی سنگ به سنگ آسیب می‌زند؟',
      a: 'در روش تخصصی AurixMetals، جداسازی با دقت بالا و با استفاده از تجهیزات مناسب انجام می‌شود تا کمترین آسیب به سنگ‌ها وارد شود. حفظ کیفیت و سالم ماندن سنگ‌ها اولویت اصلی ماست.',
    },
    {
      q: 'چه سنگ‌هایی قابل جداسازی هستند؟',
      a: 'تمام سنگ‌های قیمتی و نیمه‌قیمتی مانند الماس، یاقوت، زمرد، sapphire، توپاز، آمتیست و... قابل جداسازی هستند. همچنین سنگ‌های تزئینی و مروارید نیز با روش تخصصی جدا می‌شوند.',
    },
    {
      q: 'جداسازی سنگ جواهر چه کاربردی دارد؟',
      a: 'جداسازی سنگ جواهر کاربردهای مختلفی دارد: بازیابی سنگ‌های قیمتی از جواهرات مستعمل، تغییر مدل جواهرات، تعمیر جواهرات شکسته، و بازیابی طلا و سنگ به صورت جداگانه برای فروش یا استفاده مجدد.',
    },
    {
      q: 'آیا می‌توانم هنگام جداسازی سنگ حضور داشته باشم؟',
      a: 'بله، در AurixMetals حضور صاحب بار در مراحل کلیدی مانند تحویل، جداسازی و تحویل نهایی تشویق می‌شود تا شفافیت کامل فرآیند تضمین گردد.',
    },
    {
      q: 'مدت زمان جداسازی سنگ جواهر چقدر است؟',
      a: 'مدت زمان بسته به تعداد قطعات و پیچیدگی کار متفاوت است. معمولاً برای چند قطعه، چند ساعت تا یک روز کاری زمان می‌برد. برای اطلاع دقیق، با ما تماس بگیرید.',
    },
  ];

  const toc = [
    { id: 'what-is', label: 'جداسازی سنگ جواهر چیست؟' },
    { id: 'why', label: 'چرا جداسازی سنگ مهم است؟' },
    { id: 'stones', label: 'سنگ‌های قابل جداسازی' },
    { id: 'process', label: 'فرآیند جداسازی در AurixMetals' },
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
                '@id': 'https://aurixmetals.ir/services/gemstone-separation#service',
                name: 'جداسازی سنگ جواهر از طلای سفید',
                serviceType: 'خدمات جواهرسازی',
                description:
                  'خدمات تخصصی جداسازی و بازیابی سنگ‌های قیمتی از طلای سفید و آلیاژهای گرانبها با دقت بالا و حفظ کیفیت سنگ‌ها.',
                provider: {
                  '@type': 'LocalBusiness',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  telephone: '+98-9120336514',
                },
                areaServed: { '@type': 'City', name: 'تهران' },
                url: 'https://aurixmetals.ir/services/gemstone-separation',
              },
              {
                '@type': 'Article',
                '@id': 'https://aurixmetals.ir/services/gemstone-separation#article',
                headline: 'جداسازی سنگ جواهر از طلای سفید',
                description:
                  'راهنمای کامل جداسازی سنگ‌های قیمتی از طلای سفید و آلیاژهای گرانبها.',
                image: [
                  'https://aurixmetals.ir/images/aurix/gemstone/gemstone.jpg',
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
                  'https://aurixmetals.ir/services/gemstone-separation',
                inLanguage: 'fa-IR',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://aurixmetals.ir/services/gemstone-separation#faq',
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
                    name: 'جداسازی سنگ جواهر',
                    item: 'https://aurixmetals.ir/services/gemstone-separation',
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
          src="/images/aurix/gemstone/gemstone.jpg"
          alt="جداسازی سنگ جواهر از طلای سفید در AurixMetals"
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
            <span>جداسازی سنگ جواهر</span>
          </nav>
          <h1 className={styles.heroTitle}>
            جداسازی سنگ جواهر از طلای سفید
          </h1>
          <p className={styles.heroSub}>
            💎 خدمات تخصصی جداسازی و بازیابی سنگ‌های قیمتی با دقت بالا و حفظ
            کیفیت سنگ‌ها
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
              درخواست خدمات
            </Link>
          </aside>

          {/* ===== محتوای اصلی ===== */}
          <article className={styles.content}>
            {/* جداسازی سنگ جواهر چیست */}
            <section id="what-is">
              <h2>جداسازی سنگ جواهر چیست؟</h2>
              <div className={styles.goldDivider} />
              <p className={styles.lead}>
                <strong>جداسازی سنگ جواهر</strong> فرآیندی تخصصی است که طی آن،
                سنگ‌های قیمتی (مانند الماس، یاقوت، زمرد و...) از قالب طلای سفید
                یا سایر آلیاژهای گرانبها جدا می‌شوند. این کار معمولاً برای
                بازیابی سنگ‌ها از جواهرات مستعمل، شکسته یا تغییر مدل انجام
                می‌شود.
              </p>
              <p>
                در AurixMetals، جداسازی سنگ با دقت بالا و با استفاده از تجهیزات
                مناسب انجام می‌شود تا کمترین آسیب به سنگ‌ها وارد شود. حفظ کیفیت
                و سالم ماندن سنگ‌ها اولویت اصلی ماست.
              </p>
            </section>

            {/* چرا مهم است */}
            <section id="why">
              <h2>چرا جداسازی سنگ جواهر مهم است؟</h2>
              <div className={styles.goldDivider} />
              <p>
                جداسازی سنگ جواهر از طلای سفید کاربردهای مختلفی دارد:
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>بازیابی سنگ‌های قیمتی:</strong> سنگ‌های قیمتی از
                  جواهرات مستعمل یا شکسته بازیابی می‌شوند و می‌توانند دوباره
                  استفاده شوند.
                </li>
                <li>
                  <strong>تغییر مدل جواهرات:</strong> برای تغییر مدل یا طراحی
                  مجدد جواهرات، ابتدا باید سنگ‌ها جدا شوند.
                </li>
                <li>
                  <strong>تعمیر جواهرات شکسته:</strong> در صورت شکستگی قالب
                  طلا، جداسازی سنگ‌ها برای تعمیر ضروری است.
                </li>
                <li>
                  <strong>فروش جداگانه:</strong> گاهی سنگ و طلا به صورت جداگانه
                  ارزش بیشتری دارند.
                </li>
              </ul>
            </section>

            {/* سنگ‌های قابل جداسازی */}
            <section id="stones">
              <h2>سنگ‌های قابل جداسازی</h2>
              <div className={styles.goldDivider} />
              <p>
                تمام سنگ‌های قیمتی و نیمه‌قیمتی قابل جداسازی هستند. برخی از
                مهم‌ترین این سنگ‌ها عبارت‌اند از:
              </p>
              <div className={styles.stonesGrid}>
                {[
                  { icon: '💎', title: 'الماس', desc: 'سخت‌ترین سنگ قیمتی' },
                  { icon: '🔴', title: 'یاقوت', desc: 'سنگ قیمتی قرمز' },
                  { icon: '💚', title: 'زمرد', desc: 'سنگ قیمتی سبز' },
                  { icon: '🔵', title: 'سافایر', desc: 'سنگ قیمتی آبی' },
                  { icon: '💜', title: 'آمتیست', desc: 'سنگ نیمه‌قیمتی بنفش' },
                  { icon: '🟡', title: 'توپاز', desc: 'سنگ نیمه‌قیمتی زرد' },
                  { icon: '⚪', title: 'مروارید', desc: 'سنگ آلی گرانبها' },
                  { icon: '🟢', title: 'فیروزه', desc: 'سنگ تزئینی محبوب' },
                ].map((item) => (
                  <div key={item.title} className={styles.stoneCard}>
                    <span className={styles.stoneIcon}>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* فرآیند */}
            <section id="process">
              <h2>فرآیند جداسازی در AurixMetals</h2>
              <div className={styles.goldDivider} />
              <p>
                فرآیند جداسازی سنگ جواهر در AurixMetals با دقت و شفافیت کامل
                انجام می‌شود:
              </p>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۱</span>
                <h3>بررسی و ارزیابی اولیه</h3>
                <p>
                  جواهرات ورودی بررسی می‌شوند و نوع سنگ‌ها، قالب طلا و روش
                  جداسازی مناسب تعیین می‌گردد.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۲</span>
                <h3>جداسازی تخصصی سنگ‌ها</h3>
                <p>
                  سنگ‌ها با استفاده از تجهیزات تخصصی و با دقت بالا از قالب طلا
                  جدا می‌شوند. کمترین آسیب به سنگ‌ها وارد می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۳</span>
                <h3>بررسی و تحویل سنگ‌ها</h3>
                <p>
                  سنگ‌های جدا‌شده بررسی و به همراه گزارش کامل تحویل داده
                  می‌شوند. طلای باقی‌مانده نیز برای فرآوری بیشتر آماده می‌شود.
                </p>
              </div>

              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>مرحله ۴</span>
                <h3>فرآوری طلای باقی‌مانده (اختیاری)</h3>
                <p>
                  در صورت تمایل، طلای باقی‌مانده نیز می‌تواند برای فرآوری و
                  بازیابی به بخش قالکاری AurixMetals ارسال شود.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2>سوالات متداول درباره جداسازی سنگ جواهر</h2>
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
                <h2>برای جداسازی سنگ جواهر با ما تماس بگیرید</h2>
                <p>
                  جواهرات مستعمل، شکسته یا نیازمند تغییر مدل دارید؟ خدمات
                  تخصصی جداسازی سنگ با دقت بالا و حفظ کیفیت در AurixMetals.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    درخواست خدمات
                  </Link>
                  <Link href="/services/gold" className={styles.secondaryCta}>
                    فرآوری طلا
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