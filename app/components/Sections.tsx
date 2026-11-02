import { appLinks } from '../config/appLinks';
import styles from './Sections.module.css';

const STATS = [
  {
    value: 'Interest-ranked',
    label:
      'Candidates are scored on topic affinity, semantic similarity, quality and recency, then diversified so one voice cannot take the page.',
  },
  {
    value: 'Explains itself',
    label: 'Every post carries the reason it reached you, straight from the ranker. No silent algorithm.',
  },
  {
    value: 'Mutuals only',
    label: 'A direct message channel opens when two people follow each other. Nobody arrives uninvited.',
  },
  {
    value: 'No ads',
    label: 'Nothing in the ranking is for sale, so relevance is the only thing being optimised for.',
  },
] as const;

const EXPERTS = [
  { initial: 'A', name: 'Arch Wiki Gremlin', why: '34 posts on GRUB · 12 answers marked helpful', badge: 'Expert' },
  { initial: 'D', name: 'Dual Boot Survivor', why: '19 posts on bootloaders · 8 marked helpful', badge: 'Expert' },
  { initial: 'M', name: 'EFI Wrangler', why: '6 posts on os-prober · building evidence', badge: 'Emerging' },
] as const;

const TILES = [
  {
    title: 'It balances itself',
    copy: 'Work spreads across every core, and each process decides how much it can run at once by watching its own latency rather than guessing at a limit.',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    ),
  },
  {
    title: 'Reads never starve writes',
    copy: 'Signing in, posting and browsing each hold a reserved share of capacity, so one slow query cannot crowd out everything else.',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3v4M12 17v4M4.9 7.4l2.8 2.8M16.3 13.8l2.8 2.8M3 12h4M17 12h4" />
        <circle cx="12" cy="12" r="2.6" />
      </svg>
    ),
  },
  {
    title: 'Nothing is lost on a crash',
    copy: 'A like and the notification it causes are committed together. If a process dies between the two, the work is still queued and runs when it returns.',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12a8 8 0 1 1-2.3-5.6" />
        <path d="M20 4v4h-4" />
      </svg>
    ),
  },
] as const;

export const Sections = () => (
  <>
    <section className={styles.section} id="product">
      <div className={styles.shell}>
        <p className={styles.eyebrow}>What PreQuit is</p>
        <h2 className={styles.heading}>A platform that knows the difference between loud and useful.</h2>
        <p className={styles.copy}>
          Every post belongs to topics. Every interaction you have folds into an interest profile that
          decays over time, so what you cared about last year stops crowding out what you care about now.
          That profile is what the feed ranks against, and what search reasons over.
        </p>

        <div className={styles.stats}>
          {STATS.map(stat => (
            <div key={stat.value} className={styles.stat}>
              <p className={styles.statValue}>{stat.value}</p>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.sectionAlt}`} id="feed">
      <div className={`${styles.shell} ${styles.split}`}>
        <div className={styles.splitText}>
          <p className={styles.eyebrow}>The feed</p>
          <h2 className={styles.heading}>Ranked on what you are into, not who you follow.</h2>
          <p className={styles.copy}>
            Following someone is a weak signal, because people post about more than one thing. PreQuit
            draws candidates from the people you follow, the topics you lean into, and users whose
            interests sit close to yours, then ranks the pool as one.
          </p>
          <ul className={styles.list}>
            <li>Topic affinity and semantic closeness to your interest profile</li>
            <li>A guaranteed share of the page from people you actually follow</li>
            <li>Deliberate exploration, so the feed cannot collapse into one subject</li>
            <li>Diversity caps, so no single author dominates a session</li>
            <li>Posts you have already seen are held back automatically</li>
          </ul>
        </div>

        <div className={styles.panel}>
          <p className={styles.resultLabel} style={{ marginTop: 0 }}>
            Ranking signals
          </p>
          {[
            { name: 'Topic affinity', why: 'You engage with Linux and observability often', badge: '0.91' },
            { name: 'Semantic match', why: 'Close to what you have been saving lately', badge: '0.84' },
            { name: 'Quality', why: 'Sustained engagement from people with depth here', badge: '0.78' },
          ].map(signal => (
            <div key={signal.name} className={styles.person}>
              <span className={styles.personMeta}>
                <span className={styles.personName}>{signal.name}</span>
                <span className={styles.personWhy}>{signal.why}</span>
              </span>
              <span className={styles.badge}>{signal.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className={styles.section} id="search">
      <div className={`${styles.shell} ${styles.split} ${styles.splitFlip}`}>
        <div className={styles.splitText}>
          <p className={styles.eyebrow}>Search</p>
          <h2 className={styles.heading}>Describe the problem. Meet the people who fixed it.</h2>
          <p className={styles.copy}>
            Type a sentence rather than a keyword. PreQuit reads the intent, retrieves both lexically and
            semantically, fuses the two rankings, and answers with the posts that address it plus the
            people who have demonstrated real competence in that topic.
          </p>
          <ul className={styles.list}>
            <li>Expertise is earned from evidence, not claimed in a bio</li>
            <li>Measured from published work, answers marked helpful and sustained engagement</li>
            <li>Inactivity decays a score, so the list stays current</li>
            <li>Thin evidence is labelled emerging rather than ranked as proven</li>
          </ul>
        </div>

        <div className={styles.panel}>
          <div className={styles.query}>
            <svg className={styles.queryIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.6-3.6" />
            </svg>
            grub stopped detecting my other OS after an update
          </div>

          <p className={styles.resultLabel}>People who have solved this</p>
          {EXPERTS.map(expert => (
            <div key={expert.name} className={styles.person}>
              <span className={styles.avatar}>{expert.initial}</span>
              <span className={styles.personMeta}>
                <span className={styles.personName}>{expert.name}</span>
                <span className={styles.personWhy}>{expert.why}</span>
              </span>
              <span className={styles.badge}>{expert.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.sectionAlt}`} id="messages">
      <div className={`${styles.shell} ${styles.split}`}>
        <div className={styles.splitText}>
          <p className={styles.eyebrow}>Messages</p>
          <h2 className={styles.heading}>A channel that opens when both people agree.</h2>
          <p className={styles.copy}>
            There is no request inbox to triage and no stranger in your messages. Follow each other and
            the conversation exists; stop following and it closes. Blocks are enforced on the way in.
          </p>
          <ul className={styles.list}>
            <li>Mutual follow is the only key that opens a conversation</li>
            <li>Messages arrive live and send optimistically, so the app never feels slow</li>
            <li>A failed send is marked, never silently dropped</li>
            <li>Share a post straight into a thread</li>
          </ul>
        </div>

        <div className={styles.panel}>
          <div className={styles.thread}>
            <p className={`${styles.bubble} ${styles.bubbleIn}`}>Your crumb shot looked unreal. What hydration?</p>
            <p className={`${styles.bubble} ${styles.bubbleOut}`}>Ninety percent, twelve hour cold retard.</p>
            <p className={`${styles.bubble} ${styles.bubbleIn}`}>Warm kitchen does most of the work honestly.</p>
            <p className={`${styles.bubble} ${styles.bubbleOut}`}>Mine doubles in about eight hours. Clearly too cold.</p>
          </div>
          <p className={styles.lock}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2.5" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            Open because you follow each other
          </p>
        </div>
      </div>
    </section>

    <section className={styles.section} id="engineering">
      <div className={styles.shell}>
        <p className={styles.eyebrow}>Under it</p>
        <h2 className={styles.heading}>Built to stay fast when it is under pressure.</h2>
        <p className={styles.copy}>
          Ranking a feed per request is expensive. The parts that make that affordable are the parts you
          are never supposed to notice.
        </p>

        <div className={styles.grid}>
          {TILES.map(tile => (
            <article key={tile.title} className={styles.tile}>
              <div className={styles.tileIcon}>{tile.icon}</div>
              <h3 className={styles.tileTitle}>{tile.title}</h3>
              <p className={styles.tileCopy}>{tile.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className={styles.section} id="get">
      <div className={styles.shell}>
        <div className={styles.cta}>
          <p className={styles.eyebrow}>Get started</p>
          <h2 className={`${styles.heading} ${styles.centred}`}>Follow the subject, not the celebrity.</h2>
          <p className={`${styles.copy} ${styles.centred}`}>
            Pick a few topics you actually care about. The feed takes it from there.
          </p>
          <div className={styles.ctaActions}>
            <a className={styles.ctaPrimary} href={appLinks.signUp}>
              Get started
            </a>
            <span className={styles.ctaGhost}>Mobile apps coming soon</span>
          </div>
          <p className={styles.ctaNote}>Free, and no advertising in the ranking.</p>
        </div>
      </div>
    </section>

    <footer className={styles.footer}>
      <div className={`${styles.shell} ${styles.footerInner}`}>
        <span className={styles.footerBrand}>
          <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="6.4" fill="currentColor" />
            <circle cx="16" cy="4.8" r="2.3" fill="currentColor" />
          </svg>
          PreQuit
        </span>

        <nav className={styles.footerLinks} aria-label="Footer">
          <a href="#product">Product</a>
          <a href="#feed">Feed</a>
          <a href="#search">Search</a>
          <a href="#messages">Messages</a>
          <a href="#engineering">Engineering</a>
        </nav>

        <span>Eye of the internet</span>
      </div>
    </footer>
  </>
);

export default Sections;
