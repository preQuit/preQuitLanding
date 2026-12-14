import styles from './ProductScreenshot.module.css';

interface ProductScreenshotProps {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
}

export default function ProductScreenshot({ src, alt, title, width, height, priority = false }: ProductScreenshotProps) {
  return (
    <figure className={styles.frame}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}><i /><i /><i /></span>
        <span>PreQuit</span>
        <span className={styles.view}>{title}</span>
      </div>
      <a href={src} target="_blank" rel="noreferrer" aria-label={`View full-size screenshot: ${title}`} className={styles.imageLink}>
        <img src={src} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
      </a>
      <figcaption className={styles.caption}><span>The PreQuit app</span><span>Sample content · <span aria-hidden="true">↗</span></span></figcaption>
    </figure>
  );
}
