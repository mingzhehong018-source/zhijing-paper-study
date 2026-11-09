"use client";
import {useEffect,useState} from "react";
import {chapters,chapterFor,findKnowledge} from "@/lib/ink/content";
import {questions} from "@/lib/ink/questions";
import Glyph from "./glyph";
export function IntervalSketch(){return <svg className="interval-sketch" viewBox="0 0 300 110" role="img" aria-label="开区间 A=(0,1) 的上确界为1"><path d="M10 56 H285 m-6-4 6 4-6 4" fill="none" stroke="#7a8072" strokeWidth=".8"/><path d="M63 56 H204" stroke="#a1ad96" strokeWidth="9" opacity=".5"/><circle cx="63" cy="56" r="4" fill="#f6efe1" stroke="#7e8d71"/><circle cx="204" cy="56" r="4" fill="#f6efe1" stroke="#52634c" strokeWidth="1.5"/><text x="221" y="25" className="sketch-label">sup A = 1</text><path d="M225 29 Q214 35 207 47 m-1-4 1 4 4-1" fill="none" stroke="#8b7155" strokeWidth=".8"/><text x="124" y="89" className="sketch-label">A = (0, 1)</text></svg>}
export function StudyPage({selected}:{selected:string}){
 const n=findKnowledge(selected),parent=chapterFor(selected),index=chapters.indexOf(parent),previous=chapters[index-1],next=chapters[index+1];
 return <main className="paper-page study-page"><div className="paper-topline"><a href={`/?concept=${selected}`} className="back-link"><Glyph name="back" size={16}/>返回图谱</a><span>MTH117 / {parent.title}</span><span className="quiet-edition">样章</span></div>
  <article className="study-article"><header className="study-heading"><h1>{n.title}</h1><p className="study-zh">{n.zh}</p><p className="study-essence">{n.essence}</p></header>
   <section className="study-section"><h2>Intuition<span>直觉</span></h2><div><p className="reading-lead">{"intuition"in n?n.intuition:n.essence}</p><p>{n.description}</p>{parent.id==="supremum"&&<div className="study-figure"><IntervalSketch/><span>取 A = (0, 1)。1 是上确界，却不属于 A。</span></div>}</div></section>
   <section className="study-section"><h2>Definition<span>定义</span></h2><div><p className="formal-definition">{n.definition}</p>{selected==="supremum"&&<div className="formula-block"><p>∀a ∈ A, a ≤ s</p><span>and</span><p>∀ε &gt; 0, ∃a ∈ A : s − ε &lt; a ≤ s</p></div>}<p className="reading-aside">留意每一个条件，以及量词出现的顺序。</p></div></section>
   <section className="study-section"><h2>Proof logic<span>证明思路</span></h2><div><p>{n.proof}</p>{selected==="supremum"&&<ol className="proof-lines"><li><strong>Upper bound</strong><p>任取 a ∈ A，证明 a ≤ s。</p></li><li><strong>Least upper bound</strong><p>若 b &lt; s，说明至少存在一个 a ∈ A，使 b &lt; a。</p></li><li><strong>Conclusion</strong><p>s 是上界，而且任何更小的数都不是上界，所以 s = sup A。</p></li></ol>}</div></section>
   <footer className="study-footer"><a href={`/practice?concept=${selected}`} className="primary-button">试着回答<Glyph name="arrow" size={19}/></a><a className="text-link" href={`/?concept=${selected}`}>回到它在图谱中的位置</a></footer>
  </article><nav className="page-neighbours" aria-label="相邻主题">{previous?<a href={`/study?concept=${previous.id}`}><span>上一个主题</span><strong>{previous.title}</strong></a>:<span/>}{next?<a href={`/study?concept=${next.id}`}><span>下一个主题</span><strong>{next.title}</strong></a>:<a href="/"><span>继续探索</span><strong>Real Analysis</strong></a>}</nav>
 </main>
}
export function PracticePage({selected}:{selected:string}){
 const chapter=chapterFor(selected),q=questions[chapter.id];const [choice,setChoice]=useState<number|null>(null),[submitted,setSubmitted]=useState(false),[hint,setHint]=useState(false);
 useEffect(()=>{setChoice(null);setSubmitted(false);setHint(false)},[q.id]);
 const correct=choice===q.correct,next=chapters[(chapters.indexOf(chapter)+1)%chapters.length];
 return <main className="paper-page practice-page"><div className="paper-topline"><a href={`/?concept=${selected}`} className="back-link"><Glyph name="back" size={16}/>返回图谱</a><span>MTH117 / {chapter.title}</span><span className="quiet-edition">示例练习</span></div>
  <section className="question-sheet"><p className="question-context">{chapter.title}<span>{chapter.zh}</span></p><h1>{q.title}</h1><p className="question-prompt">{q.prompt}</p><form onSubmit={e=>{e.preventDefault();if(choice!==null)setSubmitted(true)}}><fieldset disabled={submitted}><legend className="sr-only">选择你的答案</legend>{q.options.map((option,i)=><label key={option} className={`answer-row ${choice===i?"chosen":""} ${submitted&&i===q.correct?"answer-correct":""}`}><input type="radio" name="answer" value={i} checked={choice===i} onChange={()=>setChoice(i)}/><span className="answer-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{choice===i&&<Glyph name="check" size={17}/>}</label>)}</fieldset>
   {!submitted?<div className="question-actions"><button className="primary-button" type="submit" disabled={choice===null}>确认答案<Glyph name="arrow" size={19}/></button><button className="text-link" type="button" onClick={()=>setHint(!hint)} aria-expanded={hint}>{hint?"收起提示":"一点提示"}</button></div>:<div className={`answer-feedback ${correct?"correct":"reconsider"}`} role="status"><h2>{correct?"正是如此。":"再看看这个条件。"}</h2><p>{q.explanation}</p><div className="feedback-actions"><button type="button" className="text-link" onClick={()=>{setSubmitted(false);setChoice(null)}}>重新作答</button><a href={`/practice?concept=${next.id}`} className="text-link">下一个问题<Glyph name="arrow" size={15}/></a></div></div>}
   {hint&&!submitted&&<p className="question-hint">{q.hint}</p>}
  </form><a className="question-return" href={`/study?concept=${chapter.id}`}><Glyph name="book" size={15}/>回看这个概念</a></section>
 </main>
}
