'use client';

import { useEffect, useRef, useState } from 'react';
import { giphyConfig } from '../config/giphy';
import { heroGifSource, nextHeroGif } from '../lib/heroGifs';
import styles from './BeamTitle.module.css';

// Adapted from prequitweb's AuthSplit BeamTitle: the same Arexa outline and
// GIF-clipped text, automatically revealed across the full wordmark.
export default function BeamTitle() {
  const target = useRef<HTMLDivElement>(null);
  const [source, setSource] = useState<string | null>(null);

  useEffect(() => {
    const node = target.current;
    if (!node) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let visible = false;
    let busy = false;
    let previousId: string | null = null;
    let currentObjectUrl: string | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const advance = async (discover: boolean) => {
      if (disposed || busy || !visible || document.hidden || reducedMotion.matches) return;
      busy = true;
      const gif = await nextHeroGif(previousId, discover);
      if (gif && !disposed) {
        const url = await heroGifSource(gif);
        if (disposed) {
          if (url.startsWith('blob:')) URL.revokeObjectURL(url);
        } else {
          const image = new Image();
          image.src = url;
          try {
            await image.decode();
            if (!disposed && visible && !document.hidden && !reducedMotion.matches) {
              if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
              currentObjectUrl = url.startsWith('blob:') ? url : null;
              previousId = gif.id;
              setSource(url);
            } else if (url.startsWith('blob:')) URL.revokeObjectURL(url);
          } catch {
            if (url.startsWith('blob:')) URL.revokeObjectURL(url);
          }
        }
      }
      busy = false;
      if (!disposed && visible && !document.hidden && !reducedMotion.matches) {
        timer = setTimeout(() => void advance(true), giphyConfig.intervalMs);
      }
    };

    const resume = () => {
      clearTimeout(timer);
      // Never leave an animated GIF playing offscreen, in a hidden tab, or
      // after the OS reduced-motion preference changes.
      if (!visible || document.hidden || reducedMotion.matches) setSource(null);
      else void advance(false);
    };
    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      resume();
    }, { threshold: 0.1 });
    observer.observe(node);
    document.addEventListener('visibilitychange', resume);
    reducedMotion.addEventListener('change', resume);

    return () => {
      disposed = true;
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', resume);
      reducedMotion.removeEventListener('change', resume);
      if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    };
  }, []);

  return (
    <div className={styles.container} ref={target}>
      <h1 id="hero-title" className={styles.title} aria-label="PreQuit">
        <span className={styles.base} aria-hidden="true">PREQUIT</span>
        {source && <span className={styles.lit} aria-hidden="true" style={{ backgroundImage: `url("${source}")` }}>PREQUIT</span>}
        <span className={styles.outline} aria-hidden="true">PREQUIT</span>
      </h1>

    </div>
  );
}
