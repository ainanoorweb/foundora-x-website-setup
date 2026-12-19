"use client";
/**
 * Tiny global store shared between the DOM and the 3D canvas (no re-renders: the canvas reads it every frame).
 */
export type CoreMode = "home" | "page" | "center" | "start" | "split" | "broken" | "hidden";

type State = {
  mode: CoreMode;
  /** Home page: 0 = hero, 1..9 = chapters, fractional while scrolling. */
  chapter: number;
  /** Home "Product" chapter: 0 = source it, 1 = make it */
  productMode: number;
  /** Drag rotation applied to the product box (radians). */
  drag: { x: number; y: number };
  /** /start questionnaire: 0..1 hue shift and a spin impulse. */
  hue: number;
  pulse: number;
  footerVisible: boolean;
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  lowPower: boolean;
  ready: boolean;
};

const listeners = new Set<() => void>();

export const store: State = {
  mode: "page",
  chapter: 0,
  productMode: 0,
  drag: { x: 0, y: 0 },
  hue: 0,
  pulse: 0,
  footerVisible: false,
  pointer: { x: 0, y: 0 },
  reducedMotion: false,
  lowPower: false,
  ready: false,
};

export function setStore(patch: Partial<State>) {
  Object.assign(store, patch);
  listeners.forEach((l) => l());
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
