"use client";

import { useState } from "react";
import { MathText } from "./math-text";
import Glyph from "./glyph";
import "./probability-practice.css";

const methods = [
  {
    title: "Law of Total Probability",
    label: "全概率",
    cue: "来源有几种可能，题目问某个结果发生的总概率。",
    steps: "把来源分成互不重叠且覆盖全部情况的几组。每条路径用「选中这组的概率 × 组内发生的概率」，再把各条路径相加。",
    formula: "$P(R)=P(A)P(R\\mid A)+P(B)P(R\\mid B)$",
  },
  {
    title: "Bayes’ Rule",
    label: "贝叶斯公式",
    cue: "结果已经发生，题目反过来问它来自哪一组。",
    steps: "先算目标组和结果同时发生的概率，再除以这个结果发生的总概率。分母包含所有能产生这个结果的路径。",
    formula: "$P(A\\mid R)=\\dfrac{P(A)P(R\\mid A)}{P(R)}$",
  },
];

const questions = [
  {
    title: "摸到红球的概率是多少？",
    english: "What is the probability of drawing a red ball?",
    draw: "抛一枚公平硬币选盒子，再从选中的盒子里等可能地摸出一颗球。",
    hints: ["把能摸到红球的路径写出来。第一步分别选中了哪个盒子？", "选中 A 和 B 的概率各为一半。分别乘上盒内红球比例，再合并这两条路径。"],
    solution: [
      "用 $R$ 表示摸到红球。经 A 盒摸到红球的概率是 $P(A)P(R\\mid A)=\\tfrac12\\times\\tfrac34=\\tfrac38$。",
      "经 B 盒摸到红球的概率是 $P(B)P(R\\mid B)=\\tfrac12\\times\\tfrac12=\\tfrac28$。两条路径互斥，合起来得到 $P(R)=\\tfrac58$。",
    ],
    exam: "By the law of total probability, $P(R)=\\tfrac12\\cdot\\tfrac34+\\tfrac12\\cdot\\tfrac12=\\tfrac58$.",
    concept: "stats-bayes",
  },
  {
    title: "已经摸到红球，它来自 A 盒的概率是多少？",
    english: "Given that the ball is red, what is the probability that it came from box A?",
    draw: "抛一枚公平硬币选盒子，再从选中的盒子里等可能地摸出一颗球。你看见了球的颜色。",
    hints: ["读到「已经摸到红球」，哪些结果可以从考虑范围里划掉？", "在两条摸到红球的路径中，来自 A 的那一条占总概率的多少？"],
    solution: [
      "把白球的情况划掉。留下的概率里，来自 A 的红球占 $\\tfrac12\\times\\tfrac34=\\tfrac38$，来自 B 的红球占 $\\tfrac12\\times\\tfrac12=\\tfrac28$。这里两个分数都以最初的全部抽取为基准。",
      "现在以「摸到红球」为条件，把留下的概率当作新的整体。来自 A 的份额为 $\\dfrac{3/8}{3/8+2/8}=\\tfrac35$。",
    ],
    exam: "By Bayes’ rule, $P(A\\mid R)=P(A\\cap R)/P(R)=(3/8)/(5/8)=3/5$.",
    concept: "stats-bayes",
  },
  {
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

function Question({ index }: { index: number }) {
  const [hintCount, setHintCount] = useState(0);
  const q = questions[index];
  return <div className="exam-problem">
    <h2>{q.title}</h2>
    <p className="exam-english" lang="en">{q.english}</p>
    <div className="exam-boxes"><BoxContents name="A" red={3} white={1}/><BoxContents name="B" red={1} white={1}/></div>
    <p className="exam-draw">{q.draw}</p>
    <div aria-live="polite" className="exam-hints">
      {q.hints.slice(0,hintCount).map((hint,i) => <p key={hint}><strong>提示 {i+1}</strong>{hint}</p>)}
    </div>
    {hintCount < q.hints.length && <button type="button" className="exam-hint-button" onClick={() => setHintCount(count => Math.min(count+1,q.hints.length))}>
      {hintCount ? "再给一点提示" : "给我一点提示"}
    </button>}
    <details className="exam-solution">
      <summary>查看完整解法</summary>
      {q.solution.map(line => <p key={line}><MathText text={line}/></p>)}
      <h3>英文答卷写法</h3>
      <p lang="en"><MathText text={q.exam}/></p>
      <a href={'/study?concept='+q.concept}>回看{q.concept==="stats-bayes"?"全概率与贝叶斯公式":"条件概率与概率树"}</a>
    </details>
  </div>;
}

export default function ProbabilityPractice({selected}:{selected:string}) {
  const [view,setView] = useState<"methods"|"practice">("methods");
  const [index,setIndex] = useState(0);
  function openQuestion(next:number) {
    setIndex(next);
    setView("practice");
  }
  return <main className="paper-page exam-workbook">
    <div className="paper-topline"><a className="back-link" href={'/?concept='+selected}><Glyph name="back" size={16}/>返回图谱</a><span>MTH113 / Week 2</span></div>
    <div className="exam-leaf">
      <header className="exam-heading"><h1 lang="en">Probability</h1><p>概率基础 · 应试练习</p></header>
      <div className="exam-tabs" role="group" aria-label="应试阅读方式">
        <button type="button" aria-pressed={view==="methods"} onClick={()=>setView("methods")}>方法速览</button>
        <button type="button" aria-pressed={view==="practice"} onClick={()=>setView("practice")}>先做一道</button>
      </div>
      {view==="methods" ? <section aria-label="方法速览">
        <p className="exam-notation">设 A、B 为两种互斥且覆盖全部情况的来源，R 为观察到的结果。使用贝叶斯公式时，R 的概率须大于零。</p>
        {methods.map((method,i)=><article key={method.title} className="exam-method">
          <header><h2 lang="en">{method.title}</h2><span>{method.label}</span></header>
          <p className="exam-cue">{method.cue}</p>
          <p>{method.steps}</p><div className="exam-equation"><MathText text={method.formula}/></div>
          <button type="button" className="exam-link" onClick={()=>openQuestion(i)}>做对应例题</button>
        </article>)}
        <button type="button" className="exam-link exam-transfer" onClick={()=>openQuestion(2)}>试一道抽样方式变式题</button>
      </section> : <section aria-label="自拟练习">
        <nav className="exam-question-nav" aria-label="选择练习"><span>自拟练习</span>
          {questions.map((q,i)=><button type="button" key={q.title} aria-pressed={index===i} onClick={()=>openQuestion(i)}>第 {i+1} 题</button>)}
        </nav>
        <Question key={index} index={index}/>
        <div className="exam-next">
          {index>0&&<button type="button" onClick={()=>openQuestion(index-1)}>上一题</button>}
          {index<questions.length-1?<button type="button" onClick={()=>openQuestion(index+1)}>下一题</button>:<button type="button" onClick={()=>setView("methods")}>回到方法速览</button>}
        </div>
      </section>}
    </div>
  </main>;
}
