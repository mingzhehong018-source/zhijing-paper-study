"use client";

import { useState } from "react";
import type { StatisticsVisualKind } from "@/lib/ink/lesson-types";
import {
  bestSlope,
  confidenceSampleMean,
  coverageLevels,
  intervalBatchSize,
  meanInterval,
  batteryMean,
  batterySD,
  regressionCandidate,
  regressionCenter,
  sampleSize,
  triangularDensityAt,
} from "@/lib/ink/statistics-models";
import { MathText } from "./math-text";

function DensityPlot({ boundary, cumulative }: { boundary: number; cumulative: boolean }) {
  const x = (value: number) => 35 + value * 57;
  const y = (value: number) => 133 - value * (cumulative ? 108 : 216);
  const values = triangularDensityAt(boundary);
  const point = cumulative ? values.cumulative : values.density;
  const curve = Array.from({ length: 33 }, (_, i) => {
    const t = i / 8;
    return [x(t), y(triangularDensityAt(t).cumulative)].join(",");
  }).join(" ");

  return (
    <div className="statistics-panel">
      <h3>{cumulative ? "Cumulative distribution" : "Probability density"}</h3>
      <svg viewBox="0 0 280 161" role="img" aria-label={cumulative
        ? "累积分布曲线，标点高度等于左图着色面积"
        : "密度直线，着色区域是从零积到右边界的面积"}>
        <path className="statistics-axis" d="M35 16V133H271" />
        <path className="statistics-guide" d={"M35 25H" + x(4)} />
        <text x="27" y="29" textAnchor="end">{cumulative ? "1" : "0.5"}</text>
        {!cumulative && <polygon className="statistics-area" points={[x(0) + ",133", x(boundary) + ",133", x(boundary) + "," + y(point)].join(" ")} />}
        {cumulative
          ? <polyline className="statistics-line" points={curve} />
          : <line className="statistics-line" x1={x(0)} x2={x(4)} y1={133} y2={25} />}
        <path className="statistics-guide" d={"M35 " + y(point) + "H" + x(boundary) + "V133"} />
        <circle className="statistics-accent" cx={x(boundary)} cy={y(point)} r="4" />
        {[0, 1, 2, 3, 4].map(t => (
          <g key={t}><path className="statistics-axis" d={"M" + x(t) + " 133v4"} /><text x={x(t)} y="153" textAnchor="middle">{t}</text></g>
        ))}
      </svg>
      <p>{cumulative ? "橙点高度等于左图着色面积。" : "橙点是密度，着色面积才是概率。"}</p>
    </div>
  );
}

function DensityVisual() {
  const [boundary, setBoundary] = useState(3);
  const { density, cumulative } = triangularDensityAt(boundary);

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>移动边界，把左边的面积读成右边的高度</figcaption>
      <div className="statistics-pair">
        <DensityPlot boundary={boundary} cumulative={false} />
        <DensityPlot boundary={boundary} cumulative />
      </div>
      <label className="visual-range">
        右边界 b
        <input type="range" min="0.1" max="3.9" step="0.1" value={boundary} onChange={event => setBoundary(Number(event.target.value))} />
        <span>{boundary.toFixed(1)}</span>
      </label>
      <output className="statistics-reading">
        密度 f(b) = {density.toFixed(3)} <span>累计概率 F(b) = {(cumulative * 100).toFixed(2)}%</span>
      </output>
    </figure>
  );
}

function CoverageVisual() {
  const [selected, setSelected] = useState<(typeof coverageLevels)[number]>(coverageLevels[1]);
  const [batches, setBatches] = useState(1);
  const sampleCount = batches * intervalBatchSize;
  const intervals = Array.from({ length: sampleCount }, (_, i) => meanInterval(confidenceSampleMean(i), selected.critical));
  const covers = intervals.filter(interval => interval.covers).length;
  const displayed = intervals.slice(-intervalBatchSize);
  const furthestCenter = Math.max(...displayed.map(row => Math.abs(row.mean - batteryMean)));
  const radius = Math.max(4, 2 * Math.ceil((furthestCenter + coverageLevels[2].critical) / 2));
  const x = (value: number) => 210 + (value - batteryMean) * 175 / radius;

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>区间随样本走，总体均值留在原处</figcaption>
      <p className="statistics-note">竖线是模拟设定的真实均值 {batteryMean}。每行用一份样本计算：圆点是该样本的均值，横线是区间。横线碰到竖线，就算覆盖一次。模拟从标准差为 {batterySD} 的正态总体独立抽样，每份有 {sampleSize} 个观测。</p>
      <div className="visual-switch" role="group" aria-label="置信水平">
        {coverageLevels.map(option => <button key={option.level} type="button" aria-pressed={selected.level === option.level} onClick={() => setSelected(option)}>{option.level}%</button>)}
      </div>
      <svg viewBox="0 0 420 242" role="img" aria-label={"最近 " + intervalBatchSize + " 个置信区间，" + displayed.filter(row => !row.covers).length + " 个没有覆盖总体均值。"}>
        <text x="210" y="17" textAnchor="middle" className="statistics-label">Population mean = {batteryMean}</text>
        <path className="statistics-guide" d="M210 27V210" />
        {displayed.map((row, i) => {
          const y = 36 + i * 22;
          const status = row.covers ? "statistics-covered" : "statistics-missed";
          return (
            <g key={sampleCount - displayed.length + i} className={status}>
              <line x1={x(row.lower)} y1={y} x2={x(row.upper)} y2={y} />
              <circle cx={x(row.mean)} cy={y} r="3.5" />
            </g>
          );
        })}
        <path className="statistics-axis" d="M35 211H385" />
        {[-1, -.5, 0, .5, 1].map(f => {
          const weight = batteryMean + f * radius;
          return <text key={f} x={x(weight)} y="232" textAnchor="middle">{weight}</text>;
        })}
      </svg>
      <p className="statistics-legend"><span>实线 · 覆盖</span><span>橙色虚线 · 未覆盖</span><span>圆点 · 样本均值</span></p>
      <div className="statistics-actions">
        <button type="button" onClick={() => setBatches(value => value + 1)}>再抽 {intervalBatchSize} 组</button>
        <button type="button" onClick={() => setBatches(1)} disabled={batches === 1}>回到第一批</button>
      </div>
      <output className="statistics-reading">
        {sampleCount} 组中有 {covers} 组覆盖总体均值 <span>本次累计 {(100 * covers / sampleCount).toFixed(1)}%</span>
      </output>
      <p className="statistics-note">切换置信水平时，保留同一批样本。你可以只比较区间的宽度和覆盖次数。</p>
    </figure>
  );
}

function RegressionVisual() {
  const [slope, setSlope] = useState(0);
  const model = regressionCandidate(slope);
  const x = (value: number) => 47 + (value - .5) * 107;
  const y = (value: number) => 185 - (value + 1.5) * 20;
  const best = slope === bestSlope;

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>转动拟合线，观察三个纵向残差怎么变</figcaption>
      <p className="statistics-note"><MathText text="每选一个斜率，截距都会自动调整，让直线经过样本中心 $(2,3)$。这样比较的是各个斜率下能达到的最小误差。" /></p>
      <svg viewBox="0 0 420 218" role="img" aria-label={"拟合线斜率 " + slope.toFixed(1) + "，纵向残差平方和 " + model.sse.toFixed(2)}>
        <path className="statistics-axis" d="M47 12V185H368" />
        {[0, 2, 4, 6].map(t => <g key={t}>
          <path className="statistics-guide" d={"M47 " + y(t) + "H368"} />
          <text x="38" y={y(t) + 4} textAnchor="end">{t}</text>
        </g>)}
        {[1, 2, 3].map(t => <text key={t} x={x(t)} y="205" textAnchor="middle">{t}</text>)}
        <text x="387" y="187">x</text><text x="22" y="23">y</text>
        <line className="statistics-line" x1={x(.6)} y1={y(model.predict(.6))} x2={x(3.4)} y2={y(model.predict(3.4))} />
        {model.observations.map(point => <g key={point.x}>
          <line className="statistics-residual" x1={x(point.x)} x2={x(point.x)} y1={y(point.y)} y2={y(point.fitted)} />
          <circle className="statistics-accent" cx={x(point.x)} cy={y(point.fitted)} r="3.5" />
          <circle className="statistics-observation" cx={x(point.x)} cy={y(point.y)} r="4.5" />
        </g>)}
        <circle className="statistics-center" cx={x(regressionCenter.x)} cy={y(regressionCenter.y)} r="5.5" />
      </svg>
      <p className="statistics-legend"><span>墨点 · 观测值</span><span>虚线 · 纵向残差</span><span>空心点 · 样本中心</span></p>
      <label className="visual-range">
        斜率 b₁
        <input type="range" min="0" max="3" step="0.1" value={slope} onChange={event => setSlope(Number(event.target.value))} />
        <span>{slope.toFixed(1)}</span>
      </label>
      <output className="statistics-reading">
        残差平方和 SSE = {model.sse.toFixed(2)} <span>截距 b₀ = {model.intercept.toFixed(1)}{best && " · 误差最小"}</span>
      </output>
      <div className="statistics-actions">
        <button type="button" onClick={() => setSlope(bestSlope)}>对照最小二乘直线</button>
      </div>
    </figure>
  );
}

export default function StatisticsVisual({ kind }: { kind: StatisticsVisualKind }) {
  if (kind === "stats-density") return <DensityVisual />;
  if (kind === "stats-coverage") return <CoverageVisual />;
  return <RegressionVisual />;
}

const scatterComparison = [
  { label: "Points on a line", values: [2.05, 2.10, 2.15, 2.20, 2.25] },
  { label: "Points with scatter", values: [2.05, 2.28, 2.02, 2.37, 2.13] },
];

export function ScatterplotComparison() {
  const x = (i: number) => 42 + (i - 1) * 29;
  const y = (v: number) => 112 - (v - 2) * 195;

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>Same scales, different scatter</figcaption>
      <svg viewBox="0 0 390 152" role="img" aria-label="两幅散点图的刻度相同。左图五个点位于斜率为 0.05 的上升直线上，右图五个点有明显的纵向散布。">
        {scatterComparison.map(({ label, values }, index) => (
          <g key={label} transform={`translate(${index * 195} 0)`}>
            <text x="100" y="17" textAnchor="middle">{label}</text>
            <path d="M38 31V112H164" className="statistics-axis"/>
            {[2, 2.2, 2.4].map(value => (
              <g key={value}>
                <line x1="38" x2="164" y1={y(value)} y2={y(value)} className="statistics-guide"/>
                <text x="30" y={y(value) + 4} textAnchor="end">{value.toFixed(1)}</text>
              </g>
            ))}
            {[1, 3, 5].map(value => (
              <text key={value} x={x(value)} y="130" textAnchor="middle">{value}</text>
            ))}
            <text x="167" y="144" textAnchor="middle">x</text>
            <text x="13" y="28">y</text>
            {values.map((value, i) => (
              <circle key={i} cx={x(i + 1)} cy={y(value)} r="3.8" className="statistics-observation"/>
            ))}
          </g>
        ))}
      </svg>
      <p className="statistics-note">两幅图的横轴都是相同的观测输入，纵轴都是用同一单位记录的响应。</p>
    </figure>
  );
}
