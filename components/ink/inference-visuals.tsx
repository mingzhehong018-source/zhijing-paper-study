"use client";

import { useState } from "react";
import {
  compareMeanIntervals, fillMean, fillSD, intervalSizes, normalArea, normalCutoff, normalDensity,
  normalRegions, referenceSampleMean, samplesForMargin,
  type IntervalSize, type NormalRegion,
} from "@/lib/ink/inference-models";
import {
  batterySD, coverageLevels, residualExample, residualScenarios, type ResidualScenario,
} from "@/lib/ink/statistics-models";

const regionLabels: Record<NormalRegion, string> = {
  left: "左尾", right: "右尾", central: "中央区间",
};
const numberText = (value: number) => value.toFixed(2);
const percentage = (value: number) => (100 * value).toFixed(2) + "%";
const normalX = (z: number) => 42 + (z + 3.5) * 53;
const normalY = (z: number) => 137 - normalDensity(z) * 285;
function normalPoints(first: number, last: number) {
  return Array.from({ length: 73 }, (_, i) => {
    const z = first + (last - first) * i / 72;
    return normalX(z) + "," + normalY(z);
  }).join(" ");
}
const normalOutline = normalPoints(-3.5, 3.5);

export function NormalAreaVisual({ inverse }: { inverse: boolean }) {
  const [region, setRegion] = useState<NormalRegion>("central");
  const [weight, setWeight] = useState(503);
  const [probability, setProbability] = useState(.95);
  const cutoff = inverse
    ? normalCutoff(probability, region)
    : region === "central" ? fillMean + Math.abs(weight - fillMean) : weight;
  const area = inverse ? probability : normalArea(cutoff, region);
  const z = (cutoff - fillMean) / fillSD;
  const left = region === "left" ? -3.5 : region === "central" ? -z : z;
  const right = region === "right" ? 3.5 : z;
  const marks = region === "central" && z !== 0 ? [-z, z] : [z];
  const event = region === "central" ? numberText(2 * fillMean - cutoff) + " 到 " + numberText(cutoff) + " mL"
    : (region === "left" ? "低于 " : "高于 ") + numberText(cutoff) + " mL";

  function chooseRegion(next: NormalRegion) {
    if (next === "central") setWeight(fillMean + Math.abs(weight - fillMean));
    setRegion(next);
  }

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>{inverse ? "给定面积，沿正态曲线找容量阈值" : "先划出要看的部分，再把面积读成概率"}</figcaption>
      <p className="statistics-note">沿用正文的第一条生产线，灌装量服从正态分布，均值 {fillMean} mL，标准差 {fillSD} mL。</p>
      <div className="visual-switch" role="group" aria-label="所求的概率区域">
        {normalRegions.map(option => (
          <button key={option} type="button" aria-pressed={region === option} onClick={() => chooseRegion(option)}>
            {regionLabels[option]}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 455 170" role="img" aria-label={regionLabels[region] + "着色于正态密度图。" + event + "的概率约为 " + percentage(area) + "。"}>
        <path className="statistics-axis" d="M35 137H420" />
        <polygon className="statistics-area" points={normalX(left) + ",137 " + normalPoints(left, right) + " " + normalX(right) + ",137"} />
        <polyline className="statistics-line" points={normalOutline} />
        {marks.map(mark => (
          <path key={mark} className="statistics-guide" d={"M" + normalX(mark) + " " + normalY(mark) + "V137"} />
        ))}
        {[-3, -2, -1, 0, 1, 2, 3].map(tick => (
          <text key={tick} x={normalX(tick)} y="158" textAnchor="middle">{fillMean + fillSD * tick}</text>
        ))}
        <text x="428" y="158">mL</text>
      </svg>
      {inverse ? (
        <label className="visual-range">
          目标概率
          <input aria-label="目标概率" type="range" min=".005" max=".995" step=".005" value={probability}
            aria-valuetext={percentage(probability)} onChange={event => setProbability(Number(event.target.value))} />
          <span>{percentage(probability)}</span>
        </label>
      ) : (
        <label className="visual-range">
          {region === "central" ? "中央区间的上界" : "容量阈值"}
          <input aria-label={region === "central" ? "中央区间的上界" : "容量阈值"} type="range"
            min={region === "central" ? fillMean : fillMean - 3 * fillSD}
            max={fillMean + 3 * fillSD} step=".5" value={cutoff}
            onChange={event => setWeight(Number(event.target.value))} />
          <span>{cutoff.toFixed(1)} mL</span>
        </label>
      )}
      <output className="statistics-reading"><span>{event}</span>概率约 {percentage(area)}</output>
      {region === "central" && (
        <p className="statistics-note">中间对称区域之外，左右尾各占 {percentage((1 - area) / 2)}。</p>
      )}
    </figure>
  );
}

const intervalX = (weight: number) => 227 + (weight - referenceSampleMean) * 12;
const intervalRows = [{ key: "z", y: 46, label: "z · 已知 σ" }, { key: "t", y: 89, label: "t · 使用 s" }] as const;

export function MeanIntervalVisual() {
  const [size, setSize] = useState<IntervalSize>(64);
  const intervals = compareMeanIntervals(size);

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>Same standard error, two critical values</figcaption>
      <p className="statistics-note">两条线的中心都设为 {referenceSampleMean}。为了只比较 critical values，让 z 区间使用的 σ 和 t 区间使用的 s 都等于 {batterySD}。试着换一个 n，比较两条线各自的半宽。</p>
      <div className="visual-switch" role="group" aria-label="均值区间样本量">
        {intervalSizes.map(n => (
          <button type="button" key={n} aria-pressed={size === n} onClick={() => setSize(n)}>n = {n}</button>
        ))}
      </div>
      <svg viewBox="0 0 455 144" role="img" aria-label={"样本量 " + size + "，95% z 区间半宽 " + numberText(intervals.z) + " 个单位，t 区间半宽 " + numberText(intervals.t) + " 个单位。"}>
        <path className="statistics-guide" d="M227 14V113" />
        <path className="statistics-axis" d="M54 114H400" />
        {intervalRows.map(({ key, y, label }) => (
          <g key={key} className={"statistics-interval-" + key}>
            <text x="48" y={y + 4} textAnchor="end">{label[0]}</text>
            <line x1={intervalX(referenceSampleMean - intervals[key])} x2={intervalX(referenceSampleMean + intervals[key])} y1={y} y2={y} />
            <circle cx={intervalX(referenceSampleMean)} cy={y} r="4" />
          </g>
        ))}
        {[-12, -6, 0, 6, 12].map(tick => (
          <text key={tick} x={intervalX(referenceSampleMean + tick)} y="133" textAnchor="middle">{referenceSampleMean + tick}</text>
        ))}
        <text x="414" y="133">单位</text>
      </svg>
      <dl className="distribution-setup interval-readings">
        {intervalRows.map(({ key, label }) => (
          <div key={key}><dt>{label}</dt><dd>半宽 {numberText(intervals[key])} 个单位</dd></div>
        ))}
      </dl>
      <p className="statistics-note">两条线的 standard error 都是 {numberText(intervals.se)}。样本量增大时，t critical value 逐渐接近 z critical value，两条区间的长度也更接近。</p>
    </figure>
  );
}

export function SamplePlanningVisual() {
  const [targetMargin, setTargetMargin] = useState(1);
  const required = samplesForMargin(targetMargin);
  const cutoff = coverageLevels[1].critical;
  const margin = (n: number) => (cutoff * batterySD / Math.sqrt(n)).toFixed(5);

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>Sample size for a target margin</figcaption>
      <p className="statistics-note">本例固定 95% confidence level 和总体标准差 σ = {batterySD}。选择允许的半宽 E，再看需要多少观测。</p>
      <label className="visual-range">
        目标半宽 E
        <input type="range" min=".5" max="2" step=".1" value={targetMargin}
          onChange={event => setTargetMargin(Number(event.target.value))} />
        <span>{targetMargin.toFixed(1)} 个单位</span>
      </label>
      <output className="statistics-reading">
        <span>最少 {required} 个观测</span>
        <span>n = {required} 时半宽 {margin(required)}，达到目标。n = {required - 1} 时半宽 {margin(required - 1)}，仍超出目标。</span>
      </output>
    </figure>
  );
}

const residualLabels: Record<ResidualScenario, { label: string; sign: string }> = {
  scatter: { label: "围绕零线", sign: "小残差在零线附近散开，散布宽度看起来相近。这个例子支持先用直线描述平均趋势。" },
  curved: { label: "弧形", sign: "两端的残差多为正，中间多为负。直线在两端偏低、中间偏高，平均关系可能带有弯曲。" },
  funnel: { label: "漏斗形", sign: "小 x 一侧更集中，大 x 一侧更分散。条件波动可能随 x 变化，统一的误差尺度值得检查。" },
};

function ResidualChart({ model, residual }: { model: ReturnType<typeof residualExample>; residual: boolean }) {
  const x = (input: number) => 34 + (input - 1) * 21;
  const y = (value: number) => residual ? 71 - value * 9 : 127 - value * 3.2;
  const axes = residual ? [-6, 0, 6] : [0, 15, 30];

  return (
    <div className="statistics-panel">
      <h3>{residual ? "Residual plot" : "Fitted line"}</h3>
      <svg viewBox="0 0 280 153" role="img" aria-label={residual
        ? "残差图。每个点的纵坐标是观测值减去拟合值。"
        : "原始观测值和当前数据的最小二乘拟合线。"}>
        <path className="statistics-axis" d="M34 15V127H269" />
        {axes.map(value => <g key={value}>
          <path className={residual && value === 0 ? "statistics-zero" : "statistics-guide"} d={"M34 " + y(value) + "H265"} />
          <text x="28" y={y(value) + 4} textAnchor="end">{value}</text>
        </g>)}
        {!residual && <line className="statistics-line" x1={x(1)} x2={x(12)} y1={y(model.predict(1))} y2={y(model.predict(12))} />}
        {model.points.map(point => (
          <circle key={point.x} className="statistics-observation" cx={x(point.x)} cy={y(residual ? point.residual : point.y)} r="3.3" />
        ))}
        {[1, 6, 12].map(tick => <text key={tick} x={x(tick)} y="146" textAnchor="middle">{tick}</text>)}
      </svg>
    </div>
  );
}

export function ResidualDiagnosticsVisual() {
  const [scenario, setScenario] = useState<ResidualScenario>("scatter");
  const model = residualExample(scenario);
  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>去掉直线解释的部分，看看还剩什么</figcaption>
      <div className="visual-switch" role="group" aria-label="残差图形态">
        {residualScenarios.map(option => (
          <button key={option} type="button" aria-pressed={scenario === option} onClick={() => setScenario(option)}>
            {residualLabels[option].label}
          </button>
        ))}
      </div>
      <div className="statistics-pair">
        <ResidualChart model={model} residual={false} />
        <ResidualChart model={model} residual />
      </div>
      <output className="statistics-reading residual-reading">{residualLabels[scenario].sign}</output>
      <p className="statistics-note">每个形态用一组演示数据。两图横轴使用相同的 x。右图残差为正，表示观测值高于左图直线在同一位置的预测值。</p>
    </figure>
  );
}

