import { appLinks } from '../config/appLinks';
import BeamTitle from './BeamTitle';
import ProductScreenshot from './ProductScreenshot';
import styles from './Hero.module.css';

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export const Hero = () => (
  <section id="top" className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.stripes} aria-hidden="true"><span /><span /><span /></div>
    <div className={styles.inner}>
      <div className={styles.intro}>
        <BeamTitle />
        <p className={styles.title}>Follow your interests.</p>
        <p className={styles.lede}>A feed ranked on what you actually care about, not on who shouted loudest.</p>
        <div className={styles.actions}>
          <a className={styles.primary} data-primary-cta href={appLinks.signUp}>Get started<Arrow /></a>
          <a className={styles.secondary} href="#product">Explore PreQuit<Arrow /></a>
        </div>
        <p className={styles.note}>Your interests. Your people. No ads.</p>
      </div>
      <div className={styles.preview}>
        <ProductScreenshot src="/screenshots/feed.png" title="Your feed" alt="The real PreQuit web app: sidebar navigation and a For You feed with posts about Linux and systems." width={1200} height={850} priority />
      </div>
    </div>
    <div className={styles.heroFoot}>
      <span>Built around what makes you curious.</span>
      <a href="#product">Discover a different kind of social<span aria-hidden="true">↓</span></a>
    </div>
  </section>
);

export default Hero;
