'use client';

import { useEffect, useState } from 'react';

import { useTheme } from '../theme/useTheme';
import styles from './Nav.module.css';

const LINKS = [
  { label: 'Product', href: '#product', hasMenu: true },
  { label: 'Feed', href: '#feed', hasMenu: true },
  { label: 'Search', href: '#search', hasMenu: true },
  { label: 'Messages', href: '#messages', hasMenu: true },
  { label: 'Engineering', href: '#engineering', hasMenu: true },
  { label: 'Docs', href: '#engineering', hasMenu: true },
  { label: 'Pricing', href: '#get', hasMenu: false },
] as const;

const Chevron = () => (
  <svg className={styles.chevron} viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SunIcon = () => (
  <svg className={styles.themeIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M12 2.6v2.1M12 19.3v2.1M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2.6 12h2.1M19.3 12h2.1M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg className={styles.themeIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 13.4A8.2 8.2 0 1 1 10.6 4a6.6 6.6 0 0 0 9.4 9.4Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export const Nav = () => {
  const { theme, toggle, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="PreQuit home">
          <svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="6.4" fill="currentColor" />
            <circle cx="16" cy="16" r="11.2" fill="none" stroke="currentColor" strokeOpacity="0.28" />
            <circle cx="16" cy="4.8" r="2.3" fill="currentColor" />
          </svg>
          PreQuit
        </a>

        <nav className={styles.links} aria-label="Primary">
          {LINKS.map(link => (
            <a key={link.label} className={styles.link} href={link.href}>
              {link.label}
              {link.hasMenu ? <Chevron /> : null}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.themeToggle}
            type="button"
            onClick={toggle}
            aria-label={mounted ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme` : 'Switch theme'}>
            {mounted && theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className={`${styles.pill} ${styles.enterprise}`} href="#get">
            Enterprise
          </a>
          <a className={styles.plain} href="#get">
            Log in
          </a>
          <a className={styles.solid} href="#get">
            Get PreQuit
          </a>
        </div>
      </div>
    </header>
  );
};

export default Nav;
