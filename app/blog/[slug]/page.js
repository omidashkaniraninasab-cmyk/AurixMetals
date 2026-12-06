// app/blog/[slug]/page.js
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import {
  blogPosts,
  getPostBySlug,
  getRelatedPosts,
  getCategorySlug,
} from '../../data/blog-posts';

// تولید متادیتای داینامیک برای هر مقاله
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'مقاله یافت نشد | AurixMetals',
    };
  }

  return {
    title: `${post.title} | AurixMetals`,
    description: post.excerpt,
    keywords: [post.category, 'قالکاری', 'فلزات گرانبها', 'AurixMetals'],
    alternates: {
      canonical: `https://aurixmetals.ir/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://aurixmetals.ir/blog/${post.slug}`,
      siteName: 'AurixMetals',
      images: [
        {
          url: `https://aurixmetals.ir${post.image}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: 'fa_IR',
      type: 'article',
      publishedTime: post.date,
    },
  };
}

// تولید مسیرهای استاتیک برای همه مقالات
export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug);

  return (
    <>
      {/* ===== JSON-LD: BlogPosting + BreadcrumbList ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BlogPosting',
                '@id': `https://aurixmetals.ir/blog/${post.slug}#article`,
                headline: post.title,
                description: post.excerpt,
                image: `https://aurixmetals.ir${post.image}`,
                datePublished: post.date,
                dateModified: post.date,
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
                mainEntityOfPage: `https://aurixmetals.ir/blog/${post.slug}`,
                inLanguage: 'fa-IR',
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
                    name: post.title,
                    item: `https://aurixmetals.ir/blog/${post.slug}`,
                  },
                ],
              },
            ],
          }),
        }}
      />

      <div className={styles.postPage}>
        <div className={styles.postContainer}>
          {/* ===== هدر مقاله ===== */}
          <article className={styles.article}>
            <nav className={styles.breadcrumb} aria-label="breadcrumb">
  <Link href="/">خانه</Link>
  <span>/</span>
  <Link href="/blog">بلاگ</Link>
  <span>/</span>
  <Link href={`/blog/category/${getCategorySlug(post.category)}`}>
    {post.category}
  </Link>
  <span>/</span>
  <span>{post.title}</span>
</nav>

            <header className={styles.articleHeader}>
              <span className={styles.categoryBadge}>{post.category}</span>
              <h1 className={styles.articleTitle}>{post.title}</h1>
              <div className={styles.postMeta}>
                <span>📅 {post.date}</span>
                <span>⏱️ {post.readTime}</span>
              </div>
            </header>

            <div className={styles.articleImage}>
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* ===== محتوای مقاله ===== */}
           <div className={styles.articleContent}>
  <p className={styles.lead}>{post.excerpt}</p>
  <div
    className={styles.articleBody}
    dangerouslySetInnerHTML={{ __html: post.content }}
  />
</div>

            {/* ===== مقالات مرتبط ===== */}
            {relatedPosts.length > 0 && (
              <section className={styles.relatedSection}>
                <h2>مقالات مرتبط</h2>
                <div className={styles.relatedGrid}>
                  {relatedPosts.map((rp) => (
                    <Link
                      key={rp.slug}
                      href={`/blog/${rp.slug}`}
                      className={styles.relatedCard}
                    >
                      <div className={styles.relatedImage}>
                        <Image
                          src={rp.image}
                          alt={rp.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 250px"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div className={styles.relatedContent}>
                        <span className={styles.categoryBadge}>
                          {rp.category}
                        </span>
                        <h3>{rp.title}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* ===== CTA ===== */}
            <section className={styles.ctaSection}>
              <div className={styles.ctaCard}>
                <h2>برای مشاوره تخصصی با ما تماس بگیرید</h2>
                <p>
                  تیم AurixMetals آماده پاسخ‌گویی به سوالات شما درباره قالکاری،
                  آنالیز و فرآوری فلزات گرانبهاست.
                </p>
                <div className={styles.ctaRow}>
                  <Link href="/contact" className={styles.primaryCta}>
                    تماس با ما
                  </Link>
                  <Link href="/blog" className={styles.secondaryCta}>
                    بازگشت به بلاگ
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