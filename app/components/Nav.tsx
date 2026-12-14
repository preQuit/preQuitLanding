'use client';

import { useEffect, useRef, useState } from 'react';
import { appLinks } from '../config/appLinks';
import styles from './Nav.module.css';

const LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Feed', href: '#feed' },
  { label: 'Search', href: '#search' },
  { label: 'Messages', href: '#messages' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Community', href: '#get' },
] as const;

export const Nav = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [primaryInView, setPrimaryInView] = useState(true);

  useEffect(() => {
    // Keep just one filled primary action visible in the page at a time.
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setPrimaryInView(visible.size > 0);
    }, { rootMargin: '-56px 0px 0px 0px' });
    document.querySelectorAll('[data-primary-cta]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 769px)');
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen]);

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <button
          className={styles.menuToggle}
          type="button"
          aria-label="Open navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <nav className={styles.links} aria-label="Primary">
          {LINKS.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>
        <div className={styles.actions}>
          <a className={styles.login} href={appLinks.signIn}>Log in</a>
          <a className={styles.signup} data-subdued={primaryInView} href={appLinks.signUp}>Sign up</a>
        </div>
      </div>

      <dialog ref={dialog} id="mobile-navigation" className={styles.drawer} aria-label="Navigation" onClose={() => setMenuOpen(false)}>
        <div className={styles.drawerTop}>
          <button className={styles.close} type="button" aria-label="Close navigation" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
          <span className={styles.drawerTitle}>PreQuit</span>
          <a className={styles.signup} href={appLinks.signUp}>Sign up</a>
        </div>
        <nav className={styles.mobileLinks} aria-label="Mobile">
          {LINKS.map(link => (
            <a key={link.label} href={link.href} onClick={() => dialog.current?.close()}>{link.label}<span aria-hidden="true">↗</span></a>
          ))}
          <a href={appLinks.signIn}>Log in<span aria-hidden="true">↗</span></a>
        </nav>
        <p className={styles.drawerNote}>Follow your interests.</p>
      </dialog>
    </header>
  );
};

export default Nav;
