// app/gallery/page.js
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

// ===== داده‌های گالری =====
const galleryItems = [
  {
    id: 1,
    src: '/images/aurix/process/thermal.jpg',
    alt: 'فرآیند حرارتی ذوب فلزات گرانبها',
    title: 'فرآیند حرارتی',
    category: 'فرآیندها',
    desc: 'ذوب و تصفیه فلزات گرانبها با تجهیزات پیشرفته',
  },
  {
    id: 2,
    src: '/images/aurix/process/chemical.jpg',
    alt: 'فرآیند شیمیایی جداسازی فلزات',
    title: 'فرآیند شیمیایی',
    category: 'فرآیندها',
    desc: 'جداسازی و خالص‌سازی با روش‌های استاندارد',
  },
  {
    id: 3,
    src: '/images/aurix/services/fire-assay.jpg',
    alt: 'آنالیز Fire Assay',
    title: 'آنالیز Fire Assay',
    category: 'آنالیز',
    desc: 'دقیق‌ترین روش عیارسنجی فلزات گرانبها',
  },
  {
    id: 4,
    src: '/images/aurix/services/waste-recycling.jpg',
    alt: 'بازیافت ضایعات الکترونیکی',
    title: 'بازیافت الکترونیکی',
    category: 'بازیافت',
    desc: 'استحصال طلا از بردها و قطعات الکترونیکی',
  },
  {
    id: 5,
    src: '/images/aurix/services/rhodium.jpg',
    alt: 'فرآوری رودیوم',
    title: 'فرآوری رودیوم',
    category: 'فلزات گرانبها',
    desc: 'تخصص ویژه AurixMetals در فرآوری رودیوم',
  },
  {
    id: 6,
    src: '/images/aurix/services/iridium.jpg',
    alt: 'فرآوری ایریدیوم',
    title: 'فرآوری ایریدیوم',
    category: 'فلزات گرانبها',
    desc: 'استحصال ایریدیوم با بالاترین نقطه ذوب',
  },
  {
    id: 7,
    src: '/images/aurix/services/gold.jpg',
    alt: 'فرآوری طلا',
    title: 'فرآوری طلا',
    category: 'فلزات گرانبها',
    desc: 'استحصال طلا از خاک، الکترونیکی و جواهرات',
  },
  {
    id: 8,
    src: '/images/aurix/services/silver.jpg',
    alt: 'فرآوری نقره',
    title: 'فرآوری نقره',
    category: 'فلزات گرانبها',
    desc: 'بازیابی نقره از لجن و ضایعات',
  },
  {
    id: 9,
    src: '/images/aurix/gemstone/gemstone.jpg',
    alt: 'جداسازی سنگ جواهر از طلای سفید',
    title: 'جداسازی سنگ جواهر',
    category: 'خدمات ویژه',
    desc: 'جداسازی تخصصی سنگ‌های قیمتی با حفظ کیفیت',
  },
];

const categories = ['همه', ...new Set(galleryItems.map((item) => item.category))];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('همه');
  const [lightbox, setLightbox] = useState(null);

  const filteredItems =
    activeCategory === 'همه'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* ===== JSON-LD: ImageGallery + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'ImageGallery',
                '@id': 'https://aurixmetals.ir/gallery#gallery',
                name: 'گالری نمونه کارهای AurixMetals',
                description:
                  'گالری تصاویر پروژه‌ها و نمونه کارهای AurixMetals در زمینه قالکاری، آنالیز و فرآوری فلزات گرانبها.',
                url: 'https://aurixmetals.ir/gallery',
                inLanguage: 'fa-IR',
                image: galleryItems.map((item) => ({
                  '@type': 'ImageObject',
                  contentUrl: `https://aurixmetals.ir${item.src}`,
                  name: item.title,
                  description: item.desc,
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
                    name: 'نمونه کارها',
                    item: 'https://aurixmetals.ir/gallery',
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
          alt="گالری نمونه کارهای AurixMetals"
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
            <span>نمونه کارها</span>
          </nav>
          <h1 className={styles.heroTitle}>گالری نمونه کارها</h1>
          <p className={styles.heroSub}>
            نگاهی به پروژه‌ها و نمونه کارهای AurixMetals در قالکاری، آنالیز و
            فرآوری فلزات گرانبها
          </p>
        </div>
      </section>

      <div className={styles.container}>
        {/* ===== مقدمه ===== */}
        <section className={styles.introSection}>
          <p className={styles.introText}>
            در AurixMetals، هر پروژه با دقت و شفافیت کامل انجام می‌شود. در این
            گالری، نمونه‌ای از فرآیندها، تجهیزات و پروژه‌های ما را مشاهده
            می‌کنید.
          </p>
        </section>

        {/* ===== فیلتر دسته‌بندی ===== */}
        <section className={styles.filterSection}>
          <div className={styles.filterBar}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${styles.filterBtn} ${
                  activeCategory === cat ? styles.filterActive : ''
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* ===== گرید گالری ===== */}
        <section className={styles.gallerySection}>
          <div className={styles.galleryGrid}>
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.galleryCard}
                onClick={() => setLightbox(item)}
              >
                <div className={styles.galleryImage}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className={styles.galleryOverlay}>
                    <span className={styles.galleryZoom}>🔍</span>
                  </div>
                </div>
                <div className={styles.galleryInfo}>
                  <span className={styles.galleryCategory}>{item.category}</span>
                  <h3 className={styles.galleryTitle}>{item.title}</h3>
                  <p className={styles.galleryDesc}>{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <h2>می‌خواهید پروژه شما بعدی باشد؟</h2>
            <p>
              برای مشاوره رایگان و هماهنگی فرآوری بار خود، با ما تماس بگیرید.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.primaryCta}>
                تماس با ما
              </Link>
              <Link href="/services" className={styles.secondaryCta}>
                همه خدمات
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ===== لایت‌باکس ===== */}
      {lightbox && (
        <div
          className={styles.lightbox}
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label="نمایش بزرگ تصویر"
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setLightbox(null)}
            aria-label="بستن"
          >
            ✕
          </button>
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.lightboxImage}>
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="90vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div className={styles.lightboxInfo}>
              <h3>{lightbox.title}</h3>
              <p>{lightbox.desc}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}