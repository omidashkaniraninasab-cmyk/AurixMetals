// app/blog/category/[category]/page.js
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import {
  blogPosts,
  getAllCategories,
  getCategoryInfo,
  getPostsByCategory,
} from '../../../data/blog-posts';

// تولید متادیتای داینامیک
export async function generateMetadata({ params }) {
  const { category } = await params;
  const categoryInfo = getCategoryInfo(category);

  if (!categoryInfo) {
    return { title: 'دسته‌بندی یافت نشد | AurixMetals' };
  }

  return {
    title: `مقالات ${categoryInfo.name} | بلاگ AurixMetals`,
    description: `مقالات تخصصی درباره ${categoryInfo.name} — راهنماها، روش‌ها و نکات کاربردی از AurixMetals.`,
    keywords: [categoryInfo.name, 'بلاگ', 'AurixMetals'],
    alternates: {
      canonical: `https://aurixmetals.ir/blog/category/${categoryInfo.slug}`,
    },
    openGraph: {
      title: `مقالات ${categoryInfo.name} | AurixMetals`,
      description: `مقالات تخصصی درباره ${categoryInfo.name}`,
      url: `https://aurixmetals.ir/blog/category/${categoryInfo.slug}`,
      siteName: 'AurixMetals',
      locale: 'fa_IR',
      type: 'website',
    },
  };
}

// تولید مسیرهای استاتیک
export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({ category: cat.slug }));
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const categoryInfo = getCategoryInfo(category);

  if (!categoryInfo) {
    notFound();
  }

  const posts = getPostsByCategory(categoryInfo.name);
  const allCategories = getAllCategories();

  return (
    <>
      {/* ===== JSON-LD: CollectionPage + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `https://aurixmetals.ir/blog/category/${categoryInfo.slug}#webpage`,
                name: `مقالات ${categoryInfo.name}`,
                description: `مقالات تخصصی درباره ${categoryInfo.name}`,
                url: `https://aurixmetals.ir/blog/category/${categoryInfo.slug}`,
                inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'ItemList',
                  itemListElement: posts.map((post, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: post.title,
                    url: `https://aurixmetals.ir/blog/${post.slug}`,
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
                    name: 'بلاگ',
                    item: 'https://aurixmetals.ir/blog',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: categoryInfo.name,
                    item: `https://aurixmetals.ir/blog/category/${categoryInfo.slug}`,
                  },
                ],
              },
            ],
          }),
        }}
      />

      <div className={styles.categoryPage}>
        <div className={styles.container}>
          {/* ===== هدر ===== */}
          <nav className={styles.breadcrumb} aria-label="breadcrumb">
            <Link href="/">خانه</Link>
            <span>/</span>
            <Link href="/blog">بلاگ</Link>
            <span>/</span>
            <span>{categoryInfo.name}</span>
          </nav>

          <div className={styles.pageHeader}>
            <span className={styles.categoryIcon}>{categoryInfo.icon}</span>
            <h1 className={styles.pageTitle}>مقالات {categoryInfo.name}</h1>
            <div className={styles.goldDivider} />
            <p className={styles.pageSubtitle}>
              {posts.length} مقاله تخصصی درباره {categoryInfo.name}
            </p>
          </div>

          {/* ===== فیلتر دسته‌بندی ===== */}
          <div className={styles.categoryFilter}>
            <Link href="/blog" className={styles.filterItem}>
              همه
            </Link>
            {allCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className={`${styles.filterItem} ${
                  cat.slug === categoryInfo.slug ? styles.filterActive : ''
                }`}
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>

          {/* ===== لیست مقالات ===== */}
          {posts.length > 0 ? (
            <div className={styles.postsGrid}>
              {posts.map((post) => (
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
                    <span className={styles.categoryBadge}>
                      {post.category}
                    </span>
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
          ) : (
            <div className={styles.emptyState}>
              <p>در این دسته‌بندی هنوز مقاله‌ای منتشر نشده است.</p>
              <Link href="/blog" className={styles.backLink}>
                بازگشت به همه مقالات
              </Link>
            </div>
          )}

          {/* ===== CTA ===== */}
          <section className={styles.ctaSection}>
            <div className={styles.ctaCard}>
              <h2>سوالی درباره {categoryInfo.name} دارید؟</h2>
              <p>
                تیم متخصص AurixMetals آماده پاسخ‌گویی به سوالات شما و ارائه
                مشاوره رایگان است.
              </p>
              <div className={styles.ctaRow}>
                <Link href="/contact" className={styles.primaryCta}>
                  تماس با ما
                </Link>
                <Link href="/blog" className={styles.secondaryCta}>
                  همه مقالات
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}