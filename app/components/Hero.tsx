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

export const Hero = () => (
  <section id="top">
    <div className={styles.hero}>
      <h1 className={styles.title}>
        The interest graph,
        <br />
        not the follower count.
      </h1>

      <p className={styles.lede}>
        Most feeds show you whoever shouted loudest. PreQuit builds a picture of what you actually
        care about, ranks everything against it, and tells you why each post reached you.
      </p>

      <div className={styles.actions}>
        <a className={styles.primary} href="#get">
          Get PreQuit
        </a>
        <a className={styles.secondary} href="#product">
          See how it works
        </a>
      </div>

      <p className={styles.note}>Free. No ads in the ranking.</p>
    </div>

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
  </section>
);

export default Hero;
