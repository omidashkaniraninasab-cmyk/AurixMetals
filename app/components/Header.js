// app/components/Header.js
'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const closeAll = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => {
      const next = !prev;
      if (!next) setIsServicesOpen(false);
      return next;
    });
  };

  const toggleServices = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsServicesOpen((prev) => !prev);
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link href="/" className={styles.logoLink} onClick={closeAll}>
          <span className={styles.logoIcon}></span>
          <span className={styles.logoText}>
            <span>Aurix</span>Metals
          </span>
        </Link>

        <button
          type="button"
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-label="باز/بستن منو"
          aria-expanded={isMenuOpen}
        >
          <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen : ''}`} />
          <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen : ''}`} />
          <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen : ''}`} />
        </button>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <Link href="/" className={styles.navLink} onClick={closeAll}>
            <span>🏠</span><span>خانه</span>
          </Link>

          <div className={styles.navDropdown}>
            <button
              type="button"
              className={styles.navLink}
              onClick={toggleServices}
              aria-expanded={isServicesOpen}
            >
              <span>🔬</span>
              <span>خدمات</span>
              <span className={`${styles.dropdownArrow} ${isServicesOpen ? styles.dropdownArrowOpen : ''}`}>▾</span>
            </button>

            <div className={`${styles.dropdownMenu} ${isServicesOpen ? styles.dropdownMenuOpen : ''}`}>
              <Link href="/services" className={styles.dropdownItem} onClick={closeAll}><strong>همه خدمات</strong></Link>
              <div className={styles.dropdownGroup}>قالکاری</div>
              <Link href="/qalkari" className={styles.dropdownItem} onClick={closeAll}>قالکاری</Link>
              <Link href="/qalkari/what-is-qalkari" className={styles.dropdownItem} onClick={closeAll}>قالکاری چیست؟</Link>
              <Link href="/qalkari/tehran" className={styles.dropdownItem} onClick={closeAll}>قالکاری در تهران</Link>
              <div className={styles.dropdownGroup}>فلزات گرانبها</div>
              <Link href="/services/gold" className={styles.dropdownItem} onClick={closeAll}>فرآوری طلا</Link>
              <Link href="/services/silver" className={styles.dropdownItem} onClick={closeAll}>فرآوری نقره</Link>
              <Link href="/services/platinum-group" className={styles.dropdownItem} onClick={closeAll}>فلزات گروه پلاتین (PGMs)</Link>
              <Link href="/services/platinum" className={styles.dropdownItem} onClick={closeAll}>فرآوری پلاتین</Link>
              <Link href="/services/palladium" className={styles.dropdownItem} onClick={closeAll}>فرآوری پالادیوم</Link>
              <Link href="/services/rhodium" className={styles.dropdownItem} onClick={closeAll}>فرآوری رودیوم</Link>
              <Link href="/services/iridium" className={styles.dropdownItem} onClick={closeAll}>فرآوری ایریدیوم</Link>
              <div className={styles.dropdownGroup}>روش‌ها و خدمات</div>
              <Link href="/services/methods" className={styles.dropdownItem} onClick={closeAll}><strong>همه روش‌های فرآوری</strong></Link>
              <Link href="/services/gold-extraction" className={styles.dropdownItem} onClick={closeAll}>روش‌های استحصال طلا</Link>
              <Link href="/services/pyrometallurgy" className={styles.dropdownItem}>
  روش‌های حرارتی (پیرومتالورژی)
</Link>
              <Link href="/services/e-waste-recycling" className={styles.dropdownItem} onClick={closeAll}>بازیافت ضایعات الکترونیکی</Link>
              <Link href="/services/fire-assay" className={styles.dropdownItem} onClick={closeAll}>آنالیز Fire Assay</Link>
              <Link href="/services/gemstone-separation" className={styles.dropdownItem} onClick={closeAll}>جداسازی سنگ جواهر</Link>
            </div>
          </div>

          <Link href="/cooperation" className={styles.navLink} onClick={closeAll}><span>🤝</span><span>همکاری</span></Link>
          <Link href="/about" className={styles.navLink} onClick={closeAll}><span>ℹ️</span><span>درباره ما</span></Link>
          <Link href="/gallery" className={styles.navLink}>
  <span>🖼️</span>
  <span>نمونه کارها</span>
</Link>
          <Link href="/blog" className={styles.navLink} onClick={closeAll}><span>📝</span><span>بلاگ</span></Link>
          <Link href="/shop" className={styles.navLink}>
  <span>🛒</span>
  <span>فروش محصولات</span>
</Link>
          <Link href="/contact" className={styles.navLink} onClick={closeAll}><span>📞</span><span>تماس با ما</span></Link>
        </nav>
      </div>
    </header>
  );
}