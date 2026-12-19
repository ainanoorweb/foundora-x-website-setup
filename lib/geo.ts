/**
 * Simplified outline of Pakistan (lon, lat). Projection: equirectangular with cos(30°) correction.
 * Used by the Doorstep chapter and the courier coverage map.
 */
const OUTLINE: [number, number][] = [
  [61.61, 25.2], [61.86, 26.24], [62.77, 26.64], [63.23, 26.67], [63.32, 27.18], [62.79, 27.26], [62.78, 28.27],
  [61.9, 28.55], [61.37, 29.2], [60.87, 29.86], [62.48, 29.4], [64.15, 29.47], [65.05, 29.47], [66.35, 29.89],
  [66.39, 30.74], [66.94, 31.3], [67.68, 31.3], [67.79, 31.58], [68.56, 31.71], [68.93, 31.62], [69.32, 31.9],
  [69.26, 32.5], [69.69, 33.08], [70.32, 33.36], [69.93, 34.02], [70.88, 33.99], [71.16, 34.35], [71.12, 34.73],
  [71.61, 35.15], [71.5, 35.65], [71.26, 36.07], [71.85, 36.51], [72.92, 36.72], [74.07, 36.84], [74.58, 37.03],
  [75.16, 37.13], [75.9, 36.67], [76.19, 35.9], [77.84, 35.49], [76.87, 34.65], [75.76, 34.5], [74.24, 34.75],
  [73.75, 34.32], [74.1, 33.44], [74.45, 32.76], [75.26, 32.27], [74.41, 31.69], [74.62, 31.06], [73.45, 29.98],
  [72.82, 28.96], [71.78, 27.91], [70.62, 27.99], [69.51, 26.94], [70.17, 26.49], [70.28, 25.72], [70.84, 25.22],
  [71.04, 24.36], [69.51, 24.26], [68.84, 24.36], [68.18, 23.69], [67.44, 23.94], [67.15, 24.66], [66.37, 25.43],
  [64.53, 25.24], [62.9, 25.22],
];

const MIN_LON = 60.4;
const MAX_LAT = 37.6;
const K = 34; // px per degree
const COS = Math.cos((30 * Math.PI) / 180);

export const MAP_W = Math.round((78.3 - MIN_LON) * COS * K);
export const MAP_H = Math.round((MAX_LAT - 23.3) * K);

export function project(lon: number, lat: number): [number, number] {
  return [+((lon - MIN_LON) * COS * K).toFixed(1), +((MAX_LAT - lat) * K).toFixed(1)];
}

export const PAKISTAN_PATH =
  OUTLINE.map(([lon, lat], i) => {
    const [x, y] = project(lon, lat);
    return `${i === 0 ? "M" : "L"}${x} ${y}`;
  }).join(" ") + " Z";

/** Gentle curved route between two points (quadratic bezier). */
export function routePath(a: [number, number], b: [number, number]) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const cx = mx - dy * 0.25;
  const cy = my + dx * 0.25;
  return `M${a[0]} ${a[1]} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0]} ${b[1]}`;
}
