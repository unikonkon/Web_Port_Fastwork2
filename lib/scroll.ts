'use client';
// Scroll driver (BLUEPRINT §5.1): section edges measured once per layout change, then
// progress is a piecewise-linear lookup of window.scrollY. Read it from the frame loop.
import { progressMax, worlds } from './worlds';
import { readShare } from './journeyMath';

export interface ScrollDriver {
  /** Current progress for the present scroll position, 0..progressMax. */
  read(): number;
  /** Scroll position that lands on a given progress value. */
  scrollFor(progress: number): number;
  refresh(): void;
  dispose(): void;
}

/** Fraction of the viewport height where the reading line sits. */
const anchor = 0.38;

export function createScrollDriver(): ScrollDriver {
  // keyframes: [scrollY, progress], increasing in both
  let keys: [number, number][] = [[0, 0]];

  const measure = () => {
    const line = window.innerHeight * anchor;
    const next: [number, number][] = [[0, 0]];
    worlds.forEach((w, i) => {
      const el = document.getElementById(w.id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = r.top + window.scrollY - line;
      const e = r.bottom + window.scrollY - line;
      const last = next[next.length - 1][0];
      if (i > 0) next.push([Math.max(s, last + 1), i]);
      next.push([Math.max(e, next[next.length - 1][0] + 1), Math.min(i + readShare, progressMax)]);
    });
    keys = next;
  };

  const lookup = (y: number) => {
    if (y <= keys[0][0]) return keys[0][1];
    for (let k = 1; k < keys.length; k++) {
      const [y0, p0] = keys[k - 1];
      const [y1, p1] = keys[k];
      if (y <= y1) return p0 + ((p1 - p0) * (y - y0)) / (y1 - y0);
    }
    return keys[keys.length - 1][1];
  };

  measure();
  let raf = 0;
  const schedule = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(measure);
  };
  const observer = new ResizeObserver(schedule);
  observer.observe(document.body);
  worlds.forEach((w) => {
    const el = document.getElementById(w.id);
    if (el) observer.observe(el);
  });
  window.addEventListener('resize', schedule);

  return {
    read: () => lookup(window.scrollY),
    scrollFor(progress) {
      for (let k = 1; k < keys.length; k++) {
        const [y0, p0] = keys[k - 1];
        const [y1, p1] = keys[k];
        if (progress <= p1) return y0 + ((y1 - y0) * (progress - p0)) / Math.max(1e-6, p1 - p0);
      }
      return keys[keys.length - 1][0];
    },
    refresh: measure,
    dispose() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', schedule);
    },
  };
}
