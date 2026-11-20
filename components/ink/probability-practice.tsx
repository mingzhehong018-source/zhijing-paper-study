"use client";

import { useState } from "react";
import { MathText } from "./math-text";
import Glyph from "./glyph";
import "./probability-practice.css";

type Question = {
  id: string;
  title: string;
  english: string;
  draw: string;
  solution: string[];
  exam: string;
  concept: string;
} & (
  | { kind: "template"; method: string; steps: string[]; formula: string }
  | { kind: "reasoning"; hints: string[] }
);

const questions: Question[] = [
  {
    id: "draw-red",
    kind: "template",
    method: "全概率 · Law of Total Probability",
    steps: [
      "列出所有可能的来源。各组互不重叠，合起来覆盖全部情况。本题的两组是选中 A 盒和选中 B 盒。",
      "沿每条路径相乘。用选中该组的概率乘以组内摸到红球的条件概率。",
      "把各条路径的概率相加，得到目标事件 R（摸到红球）的总概率。",
    ],
    formula: "$P(R)=P(A)P(R\\mid A)+P(B)P(R\\mid B)$",
    title: "摸到红球的概率是多少？",
    english: "What is the probability of drawing a red ball?",
    draw: "抛一枚公平硬币选盒子，再从选中的盒子里等可能地摸出一颗球。",
    solution: [
      "用 $R$ 表示摸到红球。经 A 盒摸到红球的概率是 $P(A)P(R\\mid A)=\\tfrac12\\times\\tfrac34=\\tfrac38$。",
      "经 B 盒摸到红球的概率是 $P(B)P(R\\mid B)=\\tfrac12\\times\\tfrac12=\\tfrac28$。两条路径互斥，合起来得到 $P(R)=\\tfrac58$。",
    ],
    exam: "By the law of total probability, $P(R)=\\tfrac12\\cdot\\tfrac34+\\tfrac12\\cdot\\tfrac12=\\tfrac58$.",
    concept: "stats-bayes",
  },
  {
    id: "trace-box",
    kind: "template",
    method: "贝叶斯公式 · Bayes’ Rule",
    steps: [
      "圈出已经发生的事件 R 和要追溯的来源 A，把所求写成 P(A | R)。",
      "算分子。用选中 A 的概率乘以在 A 中摸到红球的概率，得到这条路径的概率。",
      "算分母。把所有来源产生红球的路径概率相加。用分子除以这个非零的总概率。",
    ],
    formula: "$P(A\\mid R)=\\dfrac{P(A)P(R\\mid A)}{P(R)}$",
    title: "已经摸到红球，它来自 A 盒的概率是多少？",
    english: "Given that the ball is red, what is the probability that it came from box A?",
    draw: "抛一枚公平硬币选盒子，再从选中的盒子里等可能地摸出一颗球。你看见了球的颜色。",
    solution: [
      "把白球的情况划掉。留下的概率里，来自 A 的红球占 $\\tfrac12\\times\\tfrac34=\\tfrac38$，来自 B 的红球占 $\\tfrac12\\times\\tfrac12=\\tfrac28$。这里两个分数都以最初的全部抽取为基准。",
      "现在以「摸到红球」为条件，把留下的概率当作新的整体。来自 A 的份额为 $\\dfrac{3/8}{3/8+2/8}=\\tfrac35$。",
    ],
    exam: "By Bayes’ rule, $P(A\\mid R)=P(A\\cap R)/P(R)=(3/8)/(5/8)=3/5$.",
    concept: "stats-bayes",
  },
  {
    id: "pool-boxes",
    kind: "reasoning",
    title: "把球混在一起，看到红球后，来源概率会变吗？",
    english: "Does pooling the balls change the probability that a red ball came from box A?",
    draw: "每颗球保留原来的盒号。比较两种玩法：先抛公平硬币选盒再均匀摸一颗，或把六颗球混匀后直接摸一颗。两次都已知摸到红球。",
    hints: ["盯住 A 盒里某一颗具体的红球。两种玩法下，它各有多大机会被摸到？", "再盯住 B 盒里的那颗红球。原玩法中，它与刚才那颗球被抽中的机会相同吗？混合之后呢？"],
    solution: [
      "先选盒时，A 中每一颗球被抽中的概率为 $\\tfrac12\\times\\tfrac14=\\tfrac18$，B 中每一颗为 $\\tfrac12\\times\\tfrac12=\\tfrac14$。因此在所有红球结果中，来自 A 的份额是 $\\dfrac{3/8}{3/8+1/4}=\\tfrac35$。",
      "混合后，每颗球被抽中的概率都是 $\\tfrac16$。已知摸到红球，四颗红球等可能，其中三颗来自 A，概率变为 $\\tfrac34$。",
      "碰到「先选一组」的题，先问自己：究竟是各组等可能，还是每个个体等可能？这决定了能否直接数个数。",
    ],
    exam: "After pooling, the four red balls are equally likely given red. Three came from A, so the conditional probability changes from $3/5$ to $3/4$.",
    concept: "stats-conditional",
  },
];

function BoxContents({ name, red, white }: { name: string; red: number; white: number }) {
  return <div className="exam-box">
    <strong>{name} 盒</strong>
    <span className="exam-balls" aria-hidden="true">
      {Array.from({length: red}, (_, i) => <i key={'r'+i} className="red-ball"/>)}
      {Array.from({length: white}, (_, i) => <i key={'w'+i}/>)}
    </span>
    <span>{red} 红 · {white} 白</span>
  </div>;
}

function ReasoningHints({ hints }: { hints: string[] }) {
  const [count, setCount] = useState(0);
  return <>
    <div aria-live="polite" className="exam-hints">
      {hints.slice(0, count).map((hint, i) =>
        <p key={hint}><strong>提示 {i + 1}</strong>{hint}</p>
      )}
    </div>
    {count < hints.length && (
      <button type="button" className="exam-hint-button" onClick={() => setCount(count + 1)}>
        {count ? "再给一点提示" : "给我一点提示"}
      </button>
    )}
  </>;
}

function QuestionBody({ q }: { q: Question }) {
  return <div className="exam-problem">
    <p className="exam-english" lang="en">{q.english}</p>
    <p className="exam-draw">{q.draw}</p>
    {q.kind === "template" ? <section className="exam-template" aria-label="解题模板">
      <h4>解题模板 <span>{q.method}</span></h4>
      <ol>{q.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <div className="exam-equation"><MathText text={q.formula}/></div>
    </section> : <ReasoningHints hints={q.hints}/>}
    <details className="exam-solution">
      <summary>查看完整解法</summary>
      {q.solution.map(line => <p key={line}><MathText text={line}/></p>)}
      <h4>英文答卷写法</h4>
      <p lang="en"><MathText text={q.exam}/></p>
      <a href={'/study?concept='+q.concept}>回看{q.concept==="stats-bayes"?"全概率与贝叶斯公式":"条件概率与概率树"}</a>
    </details>
  </div>;
}

const sections = [
  { kind: "template", title: "模板题" },
  { kind: "reasoning", title: "思维题" },
] as const;

export default function ProbabilityPractice({ selected }: { selected: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  return <main className="paper-page exam-workbook">
    <div className="paper-topline">
      <a className="back-link" href={'/?concept=' + selected}><Glyph name="back" size={16}/>返回图谱</a>
      <span>MTH113 / Week 2</span>
    </div>
    <div className="exam-leaf">
      <header className="exam-heading"><h1 lang="en">Probability</h1><p>概率基础 · 自拟练习</p></header>
      <div className="exam-boxes" role="group" aria-label="本组题共用的盒中球数">
        <BoxContents name="A" red={3} white={1}/><BoxContents name="B" red={1} white={1}/>
      </div>
      {sections.map(section => {
        const items = questions.filter(q => q.kind === section.kind);
        return <section className="exam-category" key={section.kind} aria-labelledby={'category-' + section.kind}>
          <header>
            <h2 id={'category-' + section.kind}>{section.title}</h2>
            <span>{items.length} 题</span>
          </header>
          <ul>{items.map(q => {
            const expanded = openId === q.id;
            return <li key={q.id}>
              <h3><button type="button" aria-expanded={expanded} aria-controls={'body-' + q.id}
                onClick={() => setOpenId(expanded ? null : q.id)}>
                {q.title}<Glyph name={expanded ? "minus" : "plus"} size={16}/>
              </button></h3>
              <div hidden={!expanded} id={'body-' + q.id}>{expanded && <QuestionBody q={q}/>}</div>
            </li>;
          })}</ul>
        </section>;
      })}
    </div>
  </main>;
}
