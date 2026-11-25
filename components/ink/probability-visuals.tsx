"use client";

import { useState } from "react";
import { normalCdf } from "@/lib/ink/inference-models";
import {
  detectionRate,
  falseAlarmRate,
  inspectionSize,
  meanWait,
  screeningCounts,
  waitingGroupSizes,
  waitingMeanModel,
  type WaitingGroupSize,
} from "@/lib/ink/statistics-models";

const integer = new Intl.NumberFormat("zh-CN");
const percent = (probability: number, digits = 1) => (probability * 100).toFixed(digits) + "%";

export function BayesVisual() {
  const [prior, setPrior] = useState(1);
  const counts = screeningCounts(prior);

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>抽出所有亮红灯的产品，再看哪一批贡献得更多</figcaption>
      <p className="statistics-note">
        每次按 {integer.format(inspectionSize)} 件计。仪器能标出 {percent(detectionRate)} 的瑕疵品，
        也会误标 {percent(falseAlarmRate)} 的合格品。
      </p>
      <label className="visual-range">
        批次瑕疵率
        <input aria-label="批次瑕疵率" type="range" min="0.2" max="20" step="0.2" value={prior} onChange={event => setPrior(Number(event.target.value))} />
        <span>{prior.toFixed(1)}%</span>
      </label>
      <div className="statistics-pair screening-groups">
        <div>
          <h3>瑕疵品 · {integer.format(counts.defective)} 件</h3>
          <p>{integer.format(counts.detected)} 件正确标记</p>
        </div>
        <div>
          <h3>合格品 · {integer.format(counts.good)} 件</h3>
          <p>{integer.format(counts.falseAlarms)} 件误标</p>
        </div>
      </div>
      <p className="statistics-note">所有被标记的产品，共 {integer.format(counts.flagged)} 件</p>
      <div className="statistics-composition" aria-hidden="true">
        <span style={{ width: 100 * counts.posterior + "%" }} />
      </div>
      <div className="statistics-legend screening-legend">
        <span>绿色 · 确有瑕疵</span>
        <span>棕色 · 误标为瑕疵</span>
      </div>
      <output className="statistics-reading">
        被标记后确有瑕疵的概率
        <span>{integer.format(counts.detected)} / {integer.format(counts.flagged)} ≈ {percent(counts.posterior)}</span>
      </output>
    </figure>
  );
}

const waitingX = (minutes: number) => 43 + minutes * 31;
const waitingY = (density: number) => 170 - density * 185;
const baseline = waitingMeanModel(1);
const plotPoint = (minutes: number, density: number) => waitingX(minutes) + "," + waitingY(density);
const plotPoints = (densityAt: (minutes: number) => number, start = 0, end = 12) => Array.from(
  { length: (end - start) * 10 + 1 },
  (_, i) => plotPoint(start + i / 10, densityAt(start + i / 10)),
).join(" ");

export function WaitingMeanVisual() {
  const [size, setSize] = useState<WaitingGroupSize>(100);
  const [approximation, setApproximation] = useState(false);
  const model = waitingMeanModel(size);
  const cutoff = 6;

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>从单次等待，到一组的平均等待</figcaption>
      <p className="statistics-note">设单次等待平均 {meanWait} 分钟。每组取同样多的独立记录，再为每组算一个平均。图中画出这些平均值的分布。</p>
      <div className="visual-switch" role="group" aria-label="每组的样本量">
        {waitingGroupSizes.map(n => (
          <button key={n} type="button" aria-pressed={size === n} onClick={() => setSize(n)}>{n} 条 / 组</button>
        ))}
      </div>
      <svg viewBox="0 0 460 202" role="img" aria-label={"等待时间的抽样分布。每组 " + size + " 条，阴影是组均值超过 6 分钟的概率。" + (approximation ? "已叠加同均值和标准误的正态近似。" : "")}>
        <path d="M43 17V170H423" className="statistics-axis" />
        <text x="43" y="13" textAnchor="middle">密度</text>
        <text x="429" y="190">分钟</text>
        <polygon className="statistics-area" points={plotPoint(cutoff, 0) + " " + plotPoints(model.density, cutoff) + " " + plotPoint(12, 0)} />
        <path className="statistics-guide" d={"M" + waitingX(meanWait) + " 17V170M" + waitingX(cutoff) + " 35V170"} />
        {size > 1 && <polyline className="statistics-single" points={plotPoints(baseline.density)} />}
        <polyline className="statistics-line" points={plotPoints(model.density)} />
        {approximation && <polyline className="statistics-approx" points={plotPoints(model.normalDensity)} />}
        {[0, 5, 6, 8, 12].map(t => <text key={t} x={waitingX(t)} y="191" textAnchor="middle">{t}</text>)}
      </svg>
      <div className="statistics-legend">
        <span>实线 · 组均值的精确分布</span>
        {size > 1 && <span>灰色点线 · 单次等待</span>}
        {approximation && <span>棕色虚线 · 正态近似</span>}
      </div>
      <label className="statistics-checkbox">
        <input type="checkbox" checked={approximation} onChange={event => setApproximation(event.target.checked)} />
        叠加正态近似
      </label>
      <output className="statistics-reading">
        标准误 = {model.se} 分钟
        <span>平均超过 6 分钟 · 精确 {percent(1 - model.cumulative(cutoff), 2)}{approximation && " · 正态近似 " + percent(normalCdf((meanWait - cutoff) / model.se), 2)}</span>
      </output>
      <p className="statistics-note">
        {size === 1
          ? "每组只有一条记录时，组均值就是那次等待，从时间零点起明显右偏。"
          : "两种分布的均值都在 5 分钟。单次等待的曲线保持原样，组均值的标准误随样本量增大而减小。"}
      </p>
    </figure>
  );
}

