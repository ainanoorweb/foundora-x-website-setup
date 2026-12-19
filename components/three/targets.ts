import { store } from "@/lib/store";

export type CoreTarget = {
  /** Screen-relative position: -1..1 of half the viewport. */
  x: number;
  y: number;
  /** Relative size (1 = default hero size). */
  scale: number;
  /** 0 = crystal, 1 = collapsed glowing point. */
  spark: number;
  /** Glow intensity multiplier. */
  glow: number;
  /** Beam separation (about page split / 404 broken). */
  split: number;
};

const ss = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Key = CoreTarget;
const k = (x: number, y: number, scale: number, spark = 0, glow = 1): Key => ({ x, y, scale, spark, glow, split: 0 });

/** Home page keyframes per chapter (desktop). */
const HOME_DESKTOP: Key[] = [
  k(0.42, 0.02, 1), // 00 arrival
  k(0.5, 0, 0.9, 1, 2.2), // 01 spark: collapses into a point of light
  k(0.5, 0, 0, 1, 0), // 02 niche: point explodes into constellation
  k(0.5, 0, 0), // 03 product (box takes over)
  k(0.5, 0, 0), // 04 packaging
  k(0.5, 0, 0), // 05 brand
  k(0.5, 0, 0), // 06 launch
  k(0.5, 0, 0), // 07 sales
  k(0.5, -0.4, 0), // 08 doorstep
  k(0, -0.1, 1.15, 0, 1.8), // 09 growth: returns larger and brighter
  k(0.84, 0.52, 0.24, 0, 0.8), // after the chapters: small floating accent
];

const HOME_MOBILE: Key[] = HOME_DESKTOP.map((key, i) => ({
  ...key,
  // Mobile arrival sits beside the CTAs so it never covers the headline.
  x: i === 0 ? 0.56 : i === 10 ? 0.7 : 0,
  y: i === 0 ? -0.42 : i === 9 ? 0.05 : i === 10 ? 0.72 : 0.5,
  scale: key.scale * (i === 0 ? 0.42 : i === 9 ? 0.85 : 0.7),
}));

function lerpKey(a: Key, b: Key, t: number): Key {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    scale: a.scale + (b.scale - a.scale) * t,
    spark: a.spark + (b.spark - a.spark) * t,
    glow: a.glow + (b.glow - a.glow) * t,
    split: 0,
  };
}

export function homeTarget(c: number, mobile: boolean): Key {
  const keys = mobile ? HOME_MOBILE : HOME_DESKTOP;
  const i = Math.max(0, Math.min(keys.length - 1, Math.floor(c)));
  const j = Math.min(keys.length - 1, i + 1);
  const t = ss(0.72, 1, c - i);
  return lerpKey(keys[i], keys[j], t);
}

export function coreTarget(mobile: boolean, time: number, modeTime: number): Key {
  const s = store;
  let t: Key;
  switch (s.mode) {
    case "home":
      t = homeTarget(s.chapter, mobile);
      break;
    case "center":
      t = k(0, mobile ? 0.1 : 0.02, mobile ? 0.55 : 0.7);
      break;
    case "start":
      t = mobile ? k(0, 0.62, 0.35, 0, 1.2) : k(0.6, 0.05, 0.75, 0, 1.2 + s.pulse);
      break;
    case "split": {
      t = mobile ? k(0.68, 0.7, 0.3) : k(0.5, 0, 0.9);
      // Idea and execution: halves start apart, then merge.
      t.split = 1 - ss(0.4, 2.6, modeTime);
      break;
    }
    case "broken":
      t = k(0, mobile ? 0.45 : 0.42, mobile ? 0.55 : 0.6, 0, 0.9);
      t.split = 2.4;
      break;
    case "hidden":
      t = k(0.8, 0.6, 0);
      break;
    default:
      t = mobile ? k(0.7, 0.72, 0.22, 0, 0.8) : k(0.84, 0.52, 0.24, 0, 0.8);
  }
  // Hero-only modes settle into the corner once the visitor scrolls on.
  if ((s.mode === "split" || s.mode === "center") && typeof window !== "undefined" && window.scrollY > window.innerHeight * 0.6) {
    t = mobile ? k(0.7, 0.72, 0.22, 0, 0.8) : k(0.84, 0.52, 0.24, 0, 0.8);
  }
  if (s.footerVisible) t = { ...k(mobile ? 0.55 : 0.62, mobile ? -0.2 : -0.12, mobile ? 0.3 : 0.42, 0, 1.1), split: 0 };
  void time;
  return t;
}

/** Product box timeline driven by the home chapter value. */
export function boxState(c: number) {
  const wire = ss(2.55, 2.95, c) * (1 - ss(5.55, 5.95, c));
  const solid = ss(2.95, 3.5, c);
  const flaps = ss(3.95, 4.4, c);
  const label = ss(4.3, 4.6, c);
  const color = ss(4.4, 4.9, c);
  const visible = ss(2.55, 2.95, c) * (1 - ss(5.55, 5.95, c));
  return { wire, solid, flaps, label, color, visible };
}

export function particleWeights(mode: string, c: number) {
  if (mode !== "home") return { drift: 1, constellation: 0, spiral: 0, gather: 0 };
  const constellation = ss(1.55, 2.0, c) * (1 - ss(2.55, 2.95, c));
  const spiral = ss(8.55, 9.0, c) * (1 - ss(9.55, 10, c));
  const gather = ss(0.55, 1.0, c) * (1 - ss(1.55, 2.0, c));
  const drift = Math.max(0, 1 - constellation - spiral - gather);
  return { drift, constellation, spiral, gather };
}

export { ss as smoothstep };
