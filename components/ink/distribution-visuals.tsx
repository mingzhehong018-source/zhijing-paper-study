"use client";

import { useState } from "react";
import type { TransferVisualKind } from "@/lib/ink/lesson-types";
import {
  expectedTransfers, meanWait, remainingWait, reviewedCalls,
  transferMasses, transferModels, transferProbability, uniformWaitLimit,
  type TransferModel,
} from "@/lib/ink/statistics-models";

function percent(probability: number) {
  const value = probability * 100;
  return (value > 0 && value < .1 ? value.toPrecision(2) : value.toFixed(1)) + "%";
}
const initialModel: Record<TransferVisualKind, TransferModel> = {
  "stats-call-binomial": "binomial",
  "stats-call-poisson": "poisson",
  "stats-call-geometric": "geometric",
};

const modelCopy = {
  binomial: {
    label: "Binomial",
    fixed: "查 " + reviewedCalls + " 通来电",
    random: "多少通需要转接",
    parameters: "假定独立，每通转接的概率都是 " + percent(transferProbability) + "。",
  },
  poisson: {
    label: "Poisson",
    fixed: "观察 10 分钟",
    random: "这段时间收到多少通需要转接的来电",
    parameters: "假定到达速率恒定、不同时间段的计数独立。10 分钟内平均收到 " + expectedTransfers + " 通转接来电。",
  },
  geometric: {
    label: "Geometric",
    fixed: "遇到首通需要转接的来电就停",
    random: "一共查了多少通，包含转接的那通",
    parameters: "假定独立，每通转接的概率都是 " + percent(transferProbability) + "。",
  },
};

export function TransferVisual({ kind }: { kind: TransferVisualKind }) {
  const [model, setModel] = useState<TransferModel>(initialModel[kind]);
  const [selected, setSelected] = useState(2);
  const masses = transferMasses(model);
  const tail = masses.length - 1;
  const x = (k: number) => 57 + k * 39;
  const y = (mass: number) => 145 - mass * 380;
  const probability = percent(masses[selected]);
  const selectedLabel = selected === tail ? "至少 " + tail : selected;
  const event = model === "geometric"
    ? (selected === tail ? "查到第 " + tail + " 通或更晚才首次转接" : selected === 0 ? "首次转接所需来电数为 0" : "第 " + selected + " 通才首次转接")
    : (selected === tail ? "至少 " + tail : "恰好 " + selected) + " 通转接来电";
  const copy = modelCopy[model];

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>同一个客服中心，三种计数问题</figcaption>
      <div className="visual-switch" role="group" aria-label="比较离散分布">
        {transferModels.map(choice => (
          <button key={choice} type="button" aria-pressed={choice === model} onClick={() => setModel(choice)}>
            {modelCopy[choice].label}
          </button>
        ))}
      </div>
      <dl className="distribution-setup">
        <div><dt>Fixed</dt><dd>{copy.fixed}</dd></div>
        <div><dt>Random</dt><dd>{copy.random}</dd></div>
      </dl>
      <p className="statistics-note">{copy.parameters}</p>
      <svg viewBox="0 0 445 178" role="img" aria-label={copy.label + " 概率质量图。" + event + "的概率为 " + probability + "。"}>
        <path className="statistics-axis" d="M38 17V145H431" />
        {[.1, .2, .3].map(level => <g key={level}>
          <path className="statistics-guide" d={"M38 " + y(level) + "H431"} />
          <text x="30" y={y(level) + 4} textAnchor="end">{(level * 100).toFixed(0)}%</text>
        </g>)}
        {masses.map((mass, k) => <g key={k} className={selected === k ? "distribution-selected" : undefined}>
          <rect className="distribution-bar" x={x(k) - 11} y={y(mass)} width="22" height={mass * 380} rx="2" />
          <text x={x(k)} y="165" textAnchor="middle">{k === tail ? k + "+" : k}</text>
        </g>)}
      </svg>
      <label className="visual-range">
        高亮结果
        <input aria-label="高亮结果" type="range" min="0" max={tail} step="1" value={selected}
          aria-valuetext={String(selectedLabel)} onChange={event => setSelected(Number(event.target.value))} />
        <span>{selectedLabel}</span>
      </label>
      <output className="statistics-reading">{event}<span>{probability}</span></output>
      <p className="statistics-note">最右一栏合并了 {tail} 及以上的结果。Binomial 最多只能数到 {reviewedCalls}。</p>
    </figure>
  );
}

const extraWait = 2;
const waitX = (minutes: number) => 49 + 365 * minutes / uniformWaitLimit;
const waitY = (probability: number) => 144 - 121 * probability;
const point = (minutes: number, probability: number) => waitX(minutes) + "," + waitY(probability);
const exponentialCurve = Array.from({ length: 33 }, (_, i) => {
  const time = i * uniformWaitLimit / 32;
  return point(time, remainingWait(0, time).exponential);
}).join(" ");

export function RemainingWaitVisual() {
  const [elapsed, setElapsed] = useState(2);
  const probabilities = remainingWait(elapsed, extraWait);
  const bound = uniformWaitLimit - elapsed;

  return (
    <figure className="concept-figure statistics-figure">
      <figcaption>已经等了一会儿，再等两分钟的概率会变吗？</figcaption>
      <p className="statistics-note">两种模型的起始平均等待都是 {meanWait} 分钟。纵轴表示在已等到现在的前提下，还要继续等的概率。</p>
      <label className="visual-range">
        已等待的时间
        <input aria-label="已等待的时间" type="range" min="0" max={uniformWaitLimit - .5} step=".5" value={elapsed}
          onChange={event => setElapsed(Number(event.target.value))} />
        <span>{elapsed.toFixed(1)} 分钟</span>
      </label>
      <svg viewBox="0 0 445 176" role="img" aria-label={"条件生存曲线。已等待 " + elapsed + " 分钟，再等超过两分钟的概率分别为指数 " + percent(probabilities.exponential) + "，均匀 " + percent(probabilities.uniform) + "。"}>
        <path className="statistics-axis" d="M49 16V144H423" />
        {[.5, 1].map(level => <g key={level}>
          <path className="statistics-guide" d={"M49 " + waitY(level) + "H414"} />
          <text x="42" y={waitY(level) + 4} textAnchor="end">{(level * 100).toFixed(0)}%</text>
        </g>)}
        {[0, 2, 4, 6, 8, 10].map(time => <text key={time} x={waitX(time)} y="164" textAnchor="middle">{time}</text>)}
        <path d={"M" + waitX(extraWait) + " 16V144"} className="statistics-guide" />
        <polyline className="statistics-line" points={exponentialCurve} />
        <polyline className="statistics-approx" points={[point(0, 1), point(bound, 0), point(uniformWaitLimit, 0)].join(" ")} />
        <circle className="distribution-exponential-point" cx={waitX(extraWait)} cy={waitY(probabilities.exponential)} r="4" />
        <circle className="statistics-accent" cx={waitX(extraWait)} cy={waitY(probabilities.uniform)} r="4" />
      </svg>
      <p className="statistics-legend"><span>横轴 · 还要等的分钟数</span><span>实线 · Exponential</span><span>虚线 · Uniform</span></p>
      <output className="statistics-reading">
        再等超过 {extraWait} 分钟
        <span>Exponential {percent(probabilities.exponential)} · Uniform {percent(probabilities.uniform)}</span>
      </output>
      <p className="statistics-note">均匀模型假定在 {uniformWaitLimit} 分钟内完成。已经等了 {elapsed.toFixed(1)} 分钟，余下的可能范围只剩 {bound.toFixed(1)} 分钟。</p>
    </figure>
  );
}

