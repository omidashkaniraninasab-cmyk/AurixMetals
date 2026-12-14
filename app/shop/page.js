// app/shop/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { products } from '../data/products';

export const metadata = {
  title: 'فروش محصولات | سولفات مس ۹۹٪ | AurixMetals',
  description:
    'فروش محصولات — سولفات مس با خلوص ۹۹٪ در بسته‌بندی‌های ۱، ۵ و ۲۵ کیلوگرمی و عمده. مناسب کشاورزی، آبکاری، معدن و صنایع شیمیایی. استعلام قیمت: ۰۹۱۲۰۳۳۶۵۱۴',
  keywords: [
    'فروش محصولات',
    'فروش سولفات مس',
    'قیمت سولفات مس',
    'سولفات مس ۹۹٪',
    'خرید سولفات مس',
    'سولفات مس کشاورزی',
    'سولفات مس صنعتی',
    'Copper Sulfate',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/shop',
  },
  openGraph: {
    title: 'فروش محصولات | سولفات مس ۹۹٪ | AurixMetals',
    description:
      'فروش سولفات مس با خلوص ۹۹٪ — مناسب کشاورزی، آبکاری و صنایع شیمیایی.',
    url: 'https://aurixmetals.ir/shop',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/aurix/products/copper-sulfate.jpg',
        width: 1200,
        height: 630,
        alt: 'فروش محصولات - سولفات مس - AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function ShopPage() {
  return (
    <>
      {/* ===== JSON-LD: CollectionPage + ItemList + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': 'https://aurixmetals.ir/shop#webpage',
                name: 'فروش محصولات',
                description:
                  'فروش سولفات مس با خلوص ۹۹٪ در بسته‌بندی‌های مختلف و عمده.',
                url: 'https://aurixmetals.ir/shop',
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'ItemList',
                  name: 'محصولات سولفات مس',
                  itemListElement: products.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p.name,
                    description: p.desc,
                    url: `https://aurixmetals.ir/shop#${p.slug}`,
                  })),
                },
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
                    name: 'فروش محصولات',
                    item: 'https://aurixmetals.ir/shop',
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
          src="/images/aurix/products/copper-sulfate.jpg"
          alt="فروش محصولات — سولفات مس AurixMetals"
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
            <span>فروش محصولات</span>
          </nav>
          <h1 className={styles.heroTitle}>فروش محصولات</h1>
          <p className={styles.heroSub}>
            سولفات مس با خلوص ۹۹٪ — مناسب کشاورزی، آبکاری، معدن و صنایع
            شیمیایی
          </p>
        </div>
      </section>

      <div className={styles.container}>
        {/* ===== مقدمه ===== */}
        <section className={styles.introSection}>
          <p className={styles.introText}>
            AurixMetals سولفات مس با خلوص ۹۹٪ را در بسته‌بندی‌های ۱، ۵ و ۲۵
            کیلوگرمی و به صورت عمده عرضه می‌کند. برای اطلاع از قیمت و موجودی،{' '}
            <Link href="/contact" className={styles.inlineLink}>
              با ما تماس بگیرید
            </Link>
            .
          </p>
        </section>

        {/* ===== گرید محصولات ===== */}
        <section className={styles.productsSection}>
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImage}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                  {product.badge && (
                    <span className={styles.productBadge}>{product.badge}</span>
                  )}
                </div>
                <div className={styles.productContent}>
                  <span className={styles.productCategory}>
                    {product.category}
                  </span>
                  <h3 className={styles.productTitle}>{product.name}</h3>
                  <p className={styles.productDesc}>{product.desc}</p>
                  <div className={styles.productSpecs}>
                    <span>خلوص: {product.purity}</span>
                    <span>وزن: {product.weight}</span>
                  </div>
                  <div className={styles.productFooter}>
                    <span className={styles.productPrice}>{product.price}</span>
                    <Link href="/contact" className={styles.productCta}>
                      استعلام قیمت
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== کاربردهای سولفات مس ===== */}
        <section className={styles.whySection}>
          <div className={styles.sectionHeader}>
            <h2>کاربردهای سولفات مس</h2>
            <div className={styles.goldDivider} />
          </div>
          <div className={styles.whyGrid}>
            {[
              { icon: '🌾', title: 'کشاورزی', desc: 'قارچ‌کش و مکمل خاک — مبارزه با بیماری‌های گیاهی' },
              { icon: '⚙️', title: 'آبکاری', desc: 'آبکاری مسی قطعات فلزی و الکترونیکی' },
              { icon: '⛏️', title: 'معدن', desc: 'شناورسازی کانسنگ‌ها و استخراج مس' },
              { icon: '🧪', title: 'صنایع شیمیایی', desc: 'تولید ترکیبات مسی و کاتالیست' },
              { icon: '🎨', title: 'رنگ و رنگدانه', desc: 'تولید رنگدانه‌های مسی' },
              { icon: '🔋', title: 'باتری و الکترونیک', desc: 'الکترولیت و قطعات الکترونیکی' },
            ].map((item) => (
              <div key={item.title} className={styles.whyCard}>
                <span className={styles.whyIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== چرا از AurixMetals بخرید ===== */}
        <section className={styles.whySection}>
          <div className={styles.sectionHeader}>
            <h2>چرا از AurixMetals بخرید؟</h2>
            <div className={styles.goldDivider} />
          </div>
          <div className={styles.whyGrid}>
            {[
              { icon: '✅', title: 'خلوص تضمین‌شده', desc: 'سولفات مس با خلوص ۹۹٪ و آنالیز دقیق' },
              { icon: '🏭', title: 'تولید مستقیم', desc: 'بدون واسطه — از کارخانه AurixMetals' },
              { icon: '📦', title: 'بسته‌بندی متنوع', desc: '۱، ۵ و ۲۵ کیلوگرمی و عمده' },
              { icon: '💰', title: 'قیمت رقابتی', desc: 'قیمت ویژه برای خرید عمده' },
              { icon: '🚚', title: 'ارسال سریع', desc: 'ارسال به سراسر ایران' },
              { icon: '🤝', title: 'مشاوره تخصصی', desc: 'راهنمایی در انتخاب محصول مناسب' },
            ].map((item) => (
              <div key={item.title} className={styles.whyCard}>
                <span className={styles.whyIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <h2>برای استعلام قیمت و موجودی تماس بگیرید</h2>
            <p>
              قیمت سولفات مس بر اساس نرخ روز و حجم خرید محاسبه می‌شود. برای
              اطلاع از قیمت دقیق و موجودی، با ما تماس بگیرید.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.primaryCta}>
                تماس با ما
              </Link>
              <a href="tel:+989120336514" className={styles.secondaryCta}>
                ۰۹۱۲۰۳۳۶۵۱۴
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}