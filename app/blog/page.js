// app/blog/page.js
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { blogPosts, getAllCategories } from '../data/blog-posts';


export const metadata = {
  title: 'بلاگ تخصصی | مقالات قالکاری، آنالیز و فرآوری فلزات گرانبها | AurixMetals',
  description:
    'مقالات تخصصی AurixMetals درباره قالکاری طلا، آنالیز Fire Assay، استحصال طلا، بازیافت ضایعات الکترونیکی و فرآوری فلزات گروه پلاتین (رودیوم، ایریدیوم).',
  keywords: [
    'بلاگ قالکاری',
    'مقالات طلا',
    'آنالیز طلا',
    'فرآوری فلزات گرانبها',
    'قالکاری چیست',
    'Fire Assay',
    'بازیافت ضایعات الکترونیکی',
    'رودیوم',
    'ایریدیوم',
  ],
  alternates: {
    canonical: 'https://aurixmetals.ir/blog',
  },
  openGraph: {
    title: 'بلاگ تخصصی | AurixMetals',
    description:
      'مقالات تخصصی درباره قالکاری، آنالیز و فرآوری فلزات گرانبها.',
    url: 'https://aurixmetals.ir/blog',
    siteName: 'AurixMetals',
    images: [
      {
        url: 'https://aurixmetals.ir/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'بلاگ AurixMetals',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
};

export default function BlogPage() {
  const featuredPost = blogPosts.find((p) => p.featured);
  const otherPosts = blogPosts.filter((p) => !p.featured);

  return (
    <>
      {/* ===== JSON-LD: Blog + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Blog',
                '@id': 'https://aurixmetals.ir/blog#blog',
                name: 'بلاگ تخصصی AurixMetals',
                description:
                  'مقالات تخصصی درباره قالکاری، آنالیز و فرآوری فلزات گرانبها.',
                url: 'https://aurixmetals.ir/blog',
                inLanguage: 'fa-IR',
                publisher: {
                  '@type': 'Organization',
                  name: 'AurixMetals',
                  url: 'https://aurixmetals.ir',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://aurixmetals.ir/images/logo.png',
                  },
                },
                blogPost: blogPosts.map((post) => ({
                  '@type': 'BlogPosting',
                  headline: post.title,
                  description: post.excerpt,
                  url: `https://aurixmetals.ir/blog/${post.slug}`,
                  datePublished: post.date,
                  image: `https://aurixmetals.ir${post.image}`,
                  author: {
                    '@type': 'Organization',
                    name: 'AurixMetals',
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
                    name: 'بلاگ',
                    item: 'https://aurixmetals.ir/blog',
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
    src="/images/aurix/methods/thermal.jpg"
    alt="بلاگ تخصصی AurixMetals — مقالات قالکاری و فرآوری فلزات گرانبها"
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
      <span>بلاگ</span>
    </nav>
    <h1 className={styles.heroTitle}>بلاگ تخصصی AurixMetals</h1>
    <p className={styles.heroSub}>
      مقالات تخصصی درباره قالکاری، آنالیز فلزات گرانبها و فرآوری PGMs
    </p>
  </div>
</section>
    

{/* ===== فیلتر دسته‌بندی ===== */}
<section className={styles.categoryFilterSection}>
  <div className={styles.categoryFilter}>
    <Link href="/blog" className={`${styles.filterItem} ${styles.filterActive}`}>
      همه
    </Link>
    {getAllCategories().map((cat) => (
      <Link
        key={cat.slug}
        href={`/blog/category/${cat.slug}`}
        className={styles.filterItem}
      >
        {cat.icon} {cat.name}
      </Link>
    ))}
  </div>
  
</section>

      <div className={styles.container}>
        {/* ===== مقاله ویژه ===== */}
        {featuredPost && (
          <section className={styles.featuredSection}>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className={styles.featuredCard}
            >
              <div className={styles.featuredImage}>
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.featuredBadge}>⭐ مقاله ویژه</div>
              </div>
              <div className={styles.featuredContent}>
                <span className={styles.categoryBadge}>
                  {featuredPost.category}
                </span>
                <h2 className={styles.featuredTitle}>{featuredPost.title}</h2>
                <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>
                <div className={styles.postMeta}>
                  <span>📅 {featuredPost.date}</span>
                  <span>⏱️ {featuredPost.readTime}</span>
                </div>
                <span className={styles.readMore}>ادامه مطلب ←</span>
              </div>
            </Link>
          </section>
        )}

        {/* بعد از هیرو یا کنار فیلتر دسته‌بندی */}
<div className={styles.searchBarWrapper}>
  <Link href="/blog/search" className={styles.searchLink}>
    🔍 جستجو در مقالات
  </Link>
</div>

        {/* ===== لیست مقالات ===== */}
        <section className={styles.postsSection}>
          <h2 className={styles.sectionTitle}>آخرین مقالات</h2>
          <div className={styles.goldDivider} />
          <div className={styles.postsGrid}>
            {otherPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={styles.postCard}
              >
                <div className={styles.postImage}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.postContent}>
                  <span className={styles.categoryBadge}>{post.category}</span>
                  <h3 className={styles.postTitle}>{post.title}</h3>
                  <p className={styles.postExcerpt}>{post.excerpt}</p>
                  <div className={styles.postMeta}>
                    <span>📅 {post.date}</span>
                    <span>⏱️ {post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <h2>سوالی درباره قالکاری یا فرآوری فلزات دارید؟</h2>
            <p>
              تیم متخصص AurixMetals آماده پاسخ‌گویی به سوالات شما و ارائه
              مشاوره رایگان است.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.primaryCta}>
                تماس با ما
              </Link>
              <Link href="/qalkari" className={styles.secondaryCta}>
                خدمات قالکاری
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}