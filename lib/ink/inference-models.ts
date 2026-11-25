import { coverageLevels, batterySD } from "./statistics-models";

export const normalDensity = (z: number) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);

export function normalCdf(z: number) {
  if (z === 0) return 0.5;
  // Abramowitz and Stegun 26.2.17, absolute error below 7.5e-8.
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const factor = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  const upperTail = normalDensity(z) * factor;
  return z < 0 ? upperTail : 1 - upperTail;
}

function normalQuantile(probability: number) {
  let low = -8;
  let high = 8;
  for (let i = 0; i < 32; i++) {
    const mid = (low + high) / 2;
    if (normalCdf(mid) < probability) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

export const fillMean = 500;
export const fillSD = 2;

export const normalRegions = ["left", "right", "central"] as const;
export type NormalRegion = (typeof normalRegions)[number];

export function normalArea(weight: number, region: NormalRegion) {
  const z = (weight - fillMean) / fillSD;
  if (region === "central") return 2 * normalCdf(Math.abs(z)) - 1;
  return region === "left" ? normalCdf(z) : normalCdf(-z);
}

export function normalCutoff(probability: number, region: NormalRegion) {
  const leftProbability = region === "central" ? (1 + probability) / 2
    : region === "right" ? 1 - probability : probability;
  return fillMean + fillSD * normalQuantile(leftProbability);
}

export const intervalSizes = [4, 16, 64, 256] as const;
export type IntervalSize = (typeof intervalSizes)[number];
export const referenceSampleMean = 51;
const zCritical = coverageLevels[1].critical;
// 97.5th percentile of Student t with n - 1 degrees of freedom.
const tCritical: Record<IntervalSize, number> = {
  4: 3.1824463053,
  16: 2.1314495456,
  64: 1.9983405425,
  256: 1.9693105699,
};

export function compareMeanIntervals(size: IntervalSize) {
  const se = batterySD / Math.sqrt(size);
  return { se, z: zCritical * se, t: tCritical[size] * se };
}

export function samplesForMargin(margin: number) {
  return Math.ceil((zCritical * batterySD / margin) ** 2);
}

