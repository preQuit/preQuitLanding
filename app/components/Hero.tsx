import { appLinks } from '../config/appLinks';
import styles from './Hero.module.css';

const TOPICS = [
  { label: 'Linux kernel', active: true },
  { label: 'eBPF', active: false },
  { label: 'Containers', active: false },
  { label: 'Rust', active: false },
  { label: 'PostgreSQL', active: false },
  { label: 'Distributed systems', active: false },
] as const;

const POSTS = [
  {
    initial: 'K',
    name: 'Kernel Panic',
    handle: '@kernelpanic',
    reason: 'Matches your interests',
    body: 'cgroups v2 finally unified the hierarchy. One tree instead of twelve controllers each with their own mount.',
    meta: ['287', '5', '40'],
  },
  {
    initial: 'N',
    name: 'Nix Goblin',
    handle: '@nixgoblin',
    reason: 'Trending right now',
    body: 'io_uring changed how I think about async IO. No syscall per operation, just two rings shared with the kernel.',
    meta: ['534', '5', '82'],
  },
] as const;

const SIGNALS = [
  { name: 'Topic affinity', value: 0.91 },
  { name: 'Semantic match', value: 0.84 },
  { name: 'Quality', value: 0.78 },
  { name: 'Recency', value: 0.62 },
] as const;

const Underline = () => (
  <svg className={styles.underline} viewBox="0 0 300 14" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <path
      d="M4 9.1c48-4.2 101-5.6 153-4.1 42 1.2 98 3.9 139 6.4"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M14 12.3c52-3.6 108-4.6 162-3.2 34 .9 84 2.8 118 4.4"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

export const Hero = () => (
  <>
    <section id="top" className={styles.sky}>
      <div className={styles.skyInner}>
        <h1 className={styles.title}>
          Follow{' '}
          <em className={styles.em}>
            your interests
            <Underline />
          </em>
          .
        </h1>

        <p className={styles.lede}>
          A feed ranked on what you actually care about, not on who shouted loudest.
        </p>

        <div className={styles.actions}>
          <a className={styles.primary} href={appLinks.signUp}>
            Get started
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a className={styles.secondary} href="#product">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2.2" y="2.2" width="7.6" height="7.6" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
              <path d="M6.2 13.8h5a2.6 2.6 0 0 0 2.6-2.6v-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            See how it works
          </a>
        </div>
      </div>

      <img className={styles.art} src="/hero-art.webp" alt="" width={1000} height={1294} aria-hidden="true" />
    </section>

    <div className={styles.stage}>
      <figure
        className={styles.media}
        aria-label="The PreQuit feed, showing ranked posts and the signals behind each one.">
        <div className={styles.mediaInner}>
          <div className={styles.pane}>
            <p className={styles.railLabel}>Your topics</p>
            {TOPICS.map(topic => (
              <div
                key={topic.label}
                className={`${styles.topicRow} ${topic.active ? styles.topicRowActive : ''}`}>
                <span className={styles.dot} />
                {topic.label}
              </div>
            ))}
          </div>

          <div className={styles.paneCenter}>
            <div className={styles.feedHead}>
              <span className={styles.feedTitle}>For you</span>
              <div className={styles.tabs}>
                <span className={`${styles.tab} ${styles.tabActive}`}>For you</span>
                <span className={styles.tab}>Explore</span>
                <span className={styles.tab}>Trending</span>
              </div>
            </div>

            {POSTS.map(post => (
              <article key={post.handle} className={styles.post}>
                <div className={styles.postTop}>
                  <span className={styles.avatar}>{post.initial}</span>
                  <span className={styles.who}>
                    <span className={styles.name}>{post.name}</span>
                    <span className={styles.handle}>{post.handle}</span>
                  </span>
                  <span className={styles.reason}>{post.reason}</span>
                </div>
                <p className={styles.body}>{post.body}</p>
                <div className={styles.meta}>
                  {post.meta.map((value, index) => (
                    <span key={`${post.handle}-${index}`}>{value}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.pane}>
            <p className={styles.railLabel}>Why this reached you</p>
            {SIGNALS.map(signal => (
              <div key={signal.name} className={styles.signal}>
                <span className={styles.signalName}>{signal.name}</span>
                <span className={styles.bar}>
                  <span className={styles.barFill} style={{ right: `${(1 - signal.value) * 100}%` }} />
                </span>
                <span className={styles.score}>{signal.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </figure>
    </div>
  </>
);

export default Hero;
