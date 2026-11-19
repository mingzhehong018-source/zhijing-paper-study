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

export const inspectionSize = 10_000;
export const detectionRate = 0.9;
export const falseAlarmRate = 0.05;

export function screeningCounts(defectivePercent: number) {
  const defective = Math.round(inspectionSize * defectivePercent / 100);
  const good = inspectionSize - defective;
  const detected = Math.round(defective * detectionRate);
  const falseAlarms = Math.round(good * falseAlarmRate);
  const flagged = detected + falseAlarms;
  return { defective, good, detected, falseAlarms, flagged, posterior: detected / flagged };
}

export const waitingGroupSizes = [1, 4, 16, 64] as const;
export type WaitingGroupSize = (typeof waitingGroupSizes)[number];
export const meanWait = 4;

export function waitingMeanModel(size: WaitingGroupSize) {
  const rate = size / meanWait;
  const se = meanWait / Math.sqrt(size);

  // The mean of n independent exponential waits is Gamma(n, n / meanWait).
  function density(minutes: number) {
    if (minutes < 0) return 0;
    const scaled = rate * minutes;
    let value = rate * Math.exp(-scaled);
    for (let k = 1; k < size; k++) value *= scaled / k;
    return value;
  }

  function cumulative(minutes: number) {
    if (minutes <= 0) return 0;
    const scaled = rate * minutes;
    let term = Math.exp(-scaled);
    let upperTail = term;
    for (let k = 1; k < size; k++) {
      term *= scaled / k;
      upperTail += term;
    }
    return 1 - upperTail;
  }

  function normalDensity(minutes: number) {
    const z = (minutes - meanWait) / se;
    return Math.exp(-z * z / 2) / (se * Math.sqrt(2 * Math.PI));
  }

  return { density, cumulative, normalDensity, se };
}

export const transferProbability = 0.25;
export const reviewedCalls = 8;
export const expectedTransfers = 2;

export const transferModels = ["binomial", "poisson", "geometric"] as const;
export type TransferModel = (typeof transferModels)[number];

export function transferMasses(model: TransferModel) {
  const p = transferProbability;
  const initial = { binomial: (1 - p) ** reviewedCalls, poisson: Math.exp(-expectedTransfers), geometric: 0 };
  const masses = [initial[model]];
  for (let k = 1; k <= reviewedCalls; k++) {
    const previous = masses[k - 1];
    if (model === "binomial") masses.push(previous * (reviewedCalls - k + 1) * p / (k * (1 - p)));
    if (model === "poisson") masses.push(previous * expectedTransfers / k);
    if (model === "geometric") masses.push((1 - p) ** (k - 1) * p);
  }
  const shown = masses.reduce((sum, mass) => sum + mass, 0);
  return [...masses, model === "binomial" ? 0 : 1 - shown];
}

export const uniformWaitLimit = 2 * meanWait;

// The uniform comparison is conditional on 0 <= elapsed < uniformWaitLimit.
export function remainingWait(elapsed: number, extra: number) {
  const remaining = uniformWaitLimit - elapsed;
  return {
    exponential: Math.exp(-extra / meanWait),
    uniform: Math.max(0, (remaining - extra) / remaining),
  };
}
