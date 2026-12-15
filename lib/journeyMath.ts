// scroll -> progress -> camera travel / distance. No three, no DOM writes (BLUEPRINT §5).
import { lightYears, progressMax, worldCount } from './worlds';

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const smooth = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Share of a chapter spent reading (camera barely moves) before the flight to the next world. */
export const readShare = 0.7;

/**
 * Within one chapter f in [0,1): the first 70% creeps 12% of the way, the flight happens
 * in the last 30% (the travel gap between sections).
 */
export const travel = (f: number) =>
  f < readShare ? (f / readShare) * 0.12 : 0.12 + 0.88 * smooth((f - readShare) / (1 - readShare));

/** Fraction of the flight at which the camera crosses the warp ring. */
export const portalAt = 0.58;

/**
 * 0 while inside world i, 1 once the camera is through the ring into world i+1.
 * The sky repaints in a short window around the crossing, so the change reads as "through the door".
 */
export const crossing = (f: number) => {
  const t = travel(f);
  return smooth((t - (portalAt - 0.06)) / 0.14);
};

export const split = (progress: number) => {
  const p = clamp(progress, 0, progressMax);
  const i = Math.min(worldCount - 1, Math.floor(p));
  return { i, f: p - i };
};

export const distanceAt = (progress: number) => {
  const { i, f } = split(progress);
  return lerp(lightYears[i], lightYears[i + 1], travel(f));
};

export const formatDistance = (ly: number) =>
  `${ly.toLocaleString('th-TH', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ปีแสง`;

/** Chapter the page should theme itself as (switches just after the ring is crossed). */
export const chapterAt = (progress: number) => {
  const { i, f } = split(progress);
  return clamp(crossing(f) > 0.5 ? i + 1 : i, 0, worldCount - 1);
};
