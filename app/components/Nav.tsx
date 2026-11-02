'use client';

import { appLinks } from '../config/appLinks';
import { useTheme } from '../theme/useTheme';
import styles from './Nav.module.css';

const LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Feed', href: '#feed' },
  { label: 'Search', href: '#search' },
  { label: 'Messages', href: '#messages' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Community', href: '#get' },
] as const;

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

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="PreQuit home">
          <span className={styles.brandMark}>
            <svg width="17" height="17" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="18" r="6" fill="currentColor" />
              <circle cx="16" cy="18" r="10.6" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
              <circle cx="16" cy="5.2" r="2.6" fill="currentColor" />
            </svg>
          </span>
          PreQuit
        </a>

        <nav className={styles.links} aria-label="Primary">
          {LINKS.map(link => (
            <a key={link.label} className={styles.link} href={link.href}>
              {link.label}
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
          <a className={styles.login} href={appLinks.signIn}>
            Log In
          </a>
          <a className={styles.signup} href={appLinks.signUp}>
            Sign Up
          </a>
        </div>
      </div>
    </header>
  );
};

export default Nav;
