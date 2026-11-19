export function triangularDensityAt(x: number) {
  const boundary = Math.max(0, Math.min(x, 4));
  return {
    density: x > 0 && x < 4 ? x / 8 : 0,
    cumulative: boundary ** 2 / 16,
  };
}

export const coverageLevels = [
  { level: 90, critical: 1.64485362695147 },
  { level: 95, critical: 1.95996398454005 },
  { level: 99, critical: 2.5758293035489 },
] as const;

export const populationMean = 500;
export const populationSD = 4;
export const sampleSize = 16;
export const intervalBatchSize = 8;
const standardError = populationSD / Math.sqrt(sampleSize);

// A repeatable stream of uniforms for the classroom simulation.
function uniform(index: number) {
  let bits = (index + 38145327) >>> 0;
  bits = Math.imul(bits ^ (bits >>> 16), 0x85ebca6b);
  bits = Math.imul(bits ^ (bits >>> 13), 0xc2b2ae35);
  return (((bits ^ (bits >>> 16)) >>> 0) + 0.5) / 2 ** 32;
}

export function confidenceSampleMean(index: number) {
  const u = uniform(index * 2);
  const v = uniform(index * 2 + 1);
  const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return populationMean + standardError * z;
}

export function meanInterval(mean: number, critical: number) {
  const margin = critical * standardError;
  const lower = mean - margin;
  const upper = mean + margin;
  return { mean, lower, upper, covers: lower <= populationMean && populationMean <= upper };
}

export const regressionObservations = [
  { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 5 },
] as const;
export const regressionCenter = {
  x: regressionObservations.reduce((sum, point) => sum + point.x, 0) / regressionObservations.length,
  y: regressionObservations.reduce((sum, point) => sum + point.y, 0) / regressionObservations.length,
};
const sxx = regressionObservations.reduce((sum, point) => sum + (point.x - regressionCenter.x) ** 2, 0);
const sxy = regressionObservations.reduce((sum, point) => sum + (point.x - regressionCenter.x) * (point.y - regressionCenter.y), 0);
export const bestSlope = sxy / sxx;

export function regressionCandidate(slope: number) {
  const intercept = regressionCenter.y - slope * regressionCenter.x;
  const predict = (x: number) => intercept + slope * x;
  const observations = regressionObservations.map(point => {
    const fitted = predict(point.x);
    return { ...point, fitted, residual: point.y - fitted };
  });
  const sse = observations.reduce((sum, point) => sum + point.residual ** 2, 0);
  return { intercept, predict, observations, sse };
}
