// app/not-found.js
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata = {
  title: 'صفحه پیدا نشد | AurixMetals',
  description: 'صفحه مورد نظر شما پیدا نشد. از لینک‌های زیر به صفحات اصلی سایت بازگردید.',
};

export default function NotFound() {
  return (
    <div className={styles.notFoundPage}>
      <div className={styles.notFoundContainer}>
        {/* ===== کد ۴۰۴ ===== */}
        <div className={styles.errorCode}>۴۰۴</div>

        {/* ===== آیکون ===== */}
        <div className={styles.errorIcon}>⚒️</div>

        {/* ===== پیام ===== */}
        <h1 className={styles.errorTitle}>صفحه پیدا نشد</h1>
        <p className={styles.errorText}>
          متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا جابه‌جا شده است.
          نگران نباشید — از لینک‌های زیر می‌توانید به صفحات اصلی سایت بازگردید.
        </p>

        {/* ===== دکمه‌های اصلی ===== */}
        <div className={styles.ctaRow}>
          <Link href="/" className={styles.primaryCta}>
            🏠 بازگشت به خانه
          </Link>
          <Link href="/services" className={styles.secondaryCta}>
            🔬 مشاهده خدمات
          </Link>
          <Link href="/contact" className={styles.secondaryCta}>
            📞 تماس با ما
          </Link>
        </div>

        {/* ===== لینک‌های پیشنهادی ===== */}
        <div className={styles.suggestionsSection}>
          <h2 className={styles.suggestionsTitle}>صفحات پیشنهادی</h2>
          <div className={styles.suggestionsGrid}>
            <Link href="/qalkari" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>⚒️</span>
              <span>قالکاری</span>
            </Link>
            <Link href="/services/gold" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>🥇</span>
              <span>فرآوری طلا</span>
            </Link>
            <Link href="/services/fire-assay" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>🔬</span>
              <span>آنالیز Fire Assay</span>
            </Link>
            <Link href="/services/platinum-group" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>💠</span>
              <span>فلزات گروه پلاتین</span>
            </Link>
            <Link href="/services/e-waste-recycling" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>♻️</span>
              <span>بازیافت الکترونیکی</span>
            </Link>
            <Link href="/blog" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>📝</span>
              <span>بلاگ تخصصی</span>
            </Link>
            <Link href="/about" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>ℹ️</span>
              <span>درباره ما</span>
            </Link>
            <Link href="/cooperation" className={styles.suggestionCard}>
              <span className={styles.suggestionIcon}>🤝</span>
              <span>همکاری</span>
            </Link>
          </div>
        </div>

        {/* ===== متن پایانی ===== */}
        <p className={styles.footerText}>
          اگر فکر می‌کنید این یک خطاست، با ما{' '}
          <Link href="/contact" className={styles.inlineLink}>
            تماس بگیرید
          </Link>
          .
        </p>
      </div>
    </div>
  );
}