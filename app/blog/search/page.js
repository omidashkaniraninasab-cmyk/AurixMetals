// app/blog/search/page.js
'use client';

import { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from './page.module.css';
import { searchPosts, blogPosts } from '../../data/blog-posts';

// ===== کامپوننت داخلی که از useSearchParams استفاده می‌کند =====
function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // جستجوی اولیه بر اساس پارامتر URL
  useEffect(() => {
    if (initialQuery) {
      const found = searchPosts(initialQuery);
      setResults(found);
      setHasSearched(true);
    }
  }, [initialQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/blog/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  // پیشنهادهای محبوب (وقتی جستجویی انجام نشده)
  const popularPosts = blogPosts.slice(0, 3);

  return (
    <div className={styles.searchPage}>
      <div className={styles.container}>
        {/* ===== breadcrumb ===== */}
        <nav className={styles.breadcrumb} aria-label="breadcrumb">
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/blog">بلاگ</Link>
          <span>/</span>
          <span>جستجو</span>
        </nav>

        {/* ===== هدر ===== */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>🔍 جستجو در مقالات</h1>
          <div className={styles.goldDivider} />
          <p className={styles.pageSubtitle}>
            در مقالات تخصصی AurixMetals جستجو کنید
          </p>
        </div>

        {/* ===== فرم جستجو ===== */}
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در مقالات... (مثلاً: قالکاری، Fire Assay، رودیوم)"
            className={styles.searchInput}
            autoFocus
          />
          <button type="submit" className={styles.searchButton}>
            جستجو
          </button>
        </form>

        {/* ===== نتایج ===== */}
        {hasSearched && (
          <div className={styles.resultsSection}>
            <h2 className={styles.resultsTitle}>
              {results.length > 0
                ? `${results.length} نتیجه برای «${initialQuery}»`
                : `نتیجه‌ای برای «${initialQuery}» یافت نشد`}
            </h2>

            {results.length > 0 ? (
              <div className={styles.resultsGrid}>
                {results.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className={styles.resultCard}
                  >
                    <div className={styles.resultImage}>
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 250px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className={styles.resultContent}>
                      <span className={styles.categoryBadge}>
                        {post.category}
                      </span>
                      <h3 className={styles.resultTitle}>{post.title}</h3>
                      <p className={styles.resultExcerpt}>{post.excerpt}</p>
                      <div className={styles.resultMeta}>
                        <span>📅 {post.date}</span>
                        <span>⏱️ {post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <p className={styles.emptyIcon}>🔍</p>
                <p className={styles.emptyText}>
                  مقاله‌ای با این عبارت پیدا نشد. عبارت دیگری را امتحان کنید یا
                  از دسته‌بندی‌های زیر استفاده کنید.
                </p>
                <div className={styles.suggestions}>
                  {['قالکاری', 'Fire Assay', 'رودیوم', 'ایریدیوم', 'طلا'].map(
                    (term) => (
                      <Link
                        key={term}
                        href={`/blog/search?q=${encodeURIComponent(term)}`}
                        className={styles.suggestionTag}
                      >
                        {term}
                      </Link>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== مقالات محبوب (وقتی جستجویی انجام نشده) ===== */}
        {!hasSearched && (
          <div className={styles.popularSection}>
            <h2 className={styles.popularTitle}>مقالات محبوب</h2>
            <div className={styles.resultsGrid}>
              {popularPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={styles.resultCard}
                >
                  <div className={styles.resultImage}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 250px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className={styles.resultContent}>
                    <span className={styles.categoryBadge}>{post.category}</span>
                    <h3 className={styles.resultTitle}>{post.title}</h3>
                    <p className={styles.resultExcerpt}>{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* ===== لینک به همه مقالات ===== */}
            <div className={styles.backToBlog}>
              <Link href="/blog" className={styles.backLink}>
                مشاهده همه مقالات ←
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ===== کامپوننت اصلی با Suspense =====
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className={styles.searchPage}>
          <div className={styles.container}>
            <p style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              در حال بارگذاری...
            </p>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}