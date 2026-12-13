"use client";
import {lazy,Suspense,useEffect,useState} from "react";
import type {DeepLesson} from "@/lib/ink/lesson-types";
const ProbabilityPractice=lazy(()=>import("./probability-practice"));
const DeepReader=lazy(()=>import("./deep-reader"));
import {chapterFor,findKnowledge,childrenOf,readingCoverage,courseFor,sourceLabel,readingStatus,prerequisitesOf,nextUsesOf,relatedTo,relationNames,materialLabel} from "@/lib/ink/content";
import {questions} from "@/lib/ink/questions";
import Glyph from "./glyph";
import {MathText} from "./math-text";
import StatisticsStudyIndex from "./statistics-study-index";
import ReadingNavigation from "./reading-navigation";
import FreshmanReader from "./freshman-reader";
import {hasFreshmanArticle} from "@/lib/ink/freshman-curriculum";
import PhysicsReader,{PhysicsIndex} from "./physics-reader";
import {isPhysicsId,hasPhysicsArticle} from "@/lib/ink/physics-curriculum";
export function IntervalSketch(){return <svg className="interval-sketch" viewBox="0 0 300 110" role="img" aria-label="开区间 A=(0,1) 的上确界为1"><path d="M10 56 H285 m-6-4 6 4-6 4" fill="none" stroke="#7a8072" strokeWidth=".8"/><path d="M63 56 H204" stroke="#a1ad96" strokeWidth="9" opacity=".5"/><circle cx="63" cy="56" r="4" fill="#f6efe1" stroke="#7e8d71"/><circle cx="204" cy="56" r="4" fill="#f6efe1" stroke="#52634c" strokeWidth="1.5"/><text x="221" y="25" className="sketch-label">sup A = 1</text><path d="M225 29 Q214 35 207 47 m-1-4 1 4 4-1" fill="none" stroke="#8b7155" strokeWidth=".8"/><text x="124" y="89" className="sketch-label">A = (0, 1)</text></svg>}
export function StudyPage({selected,fromTrail=false,lesson,practiceHref}:{selected:string;fromTrail?:boolean;lesson?:DeepLesson;practiceHref?:string}){
 if(hasFreshmanArticle(selected))return <FreshmanReader key={selected} selected={selected}/>;
 if(isPhysicsId(selected))return hasPhysicsArticle(selected)?<PhysicsReader key={selected} selected={selected}/>:<PhysicsIndex selected={selected}/>;
 if(lesson)return <Suspense fallback={<main className="paper-page"><p>正在展开讲解…</p></main>}><DeepReader key={lesson.id} lesson={lesson} fromTrail={fromTrail} practiceHref={practiceHref}/></Suspense>;
 const n=findKnowledge(selected),parent=findKnowledge(n.parent),children=childrenOf(selected),siblings=childrenOf(n.parent),index=siblings.findIndex(c=>c.id===selected),previous=siblings[index-1],next=siblings[index+1];
 if(courseFor(selected).code==="MTH113" && ["course","chapter","group"].includes(n.kind)) return <StatisticsStudyIndex selected={selected}/>;
 const before=prerequisitesOf(selected),after=nextUsesOf(selected),related=relatedTo(selected),coverage=readingCoverage(selected),structural=["course","chapter","group"].includes(n.kind);
 return <main className="paper-page study-page"><div className="paper-topline"><a href={`/?concept=${selected}`} className="back-link"><Glyph name="back" size={16}/>返回图谱</a><span>{courseFor(selected).code}{parent.kind!=="course"?` / ${parent.zh}`:""}</span><span className="quiet-edition">{readingStatus(n)}</span></div>
 <article className="study-article"><header className="study-heading"><h1>{n.title}</h1><p className="study-zh">{n.zh}</p>{n.opening?<p className="study-essence">{n.opening.lead}</p>:n.essence!==n.zh&&<p className="study-essence">{n.essence}</p>}<p className="article-source">{sourceLabel(n)}</p></header>
 <section className="study-section"><h2>Overview<span>知识概览</span></h2><div>{n.opening?.paragraphs.map((text,i)=><p key={i}><MathText text={text}/></p>)}<p className="reading-lead"><MathText text={n.description}/></p>{selected==="supremum"&&<div className="study-figure"><IntervalSketch/><span>A=(0,1) 的上确界是 1，但它没有最大值。</span></div>}{children.length>0&&<div className="article-children">{children.map(c=><a key={c.id} href={`/study?concept=${c.id}`}><strong>{c.title}</strong><span>{c.zh}</span><small>{c.kind==="group"?`${childrenOf(c.id).length} 个知识点`:readingStatus(c)}</small><Glyph name="arrow" size={16}/></a>)}</div>}</div></section>
 {n.definition&&<section className="study-section"><h2>Definition<span>{courseFor(selected).code==="MTH107"?"核心定义与陈述":"定义示例"}</span></h2><div><p className="formal-definition"><MathText text={n.definition}/></p>{selected==="supremum"&&<div className="formula-block"><p>∀a ∈ A, a ≤ s</p><span>and</span><p>∀ε &gt; 0, ∃a ∈ A : s − ε &lt; a ≤ s</p></div>}</div></section>}
 {n.proof&&<section className="study-section"><h2>Reasoning<span>理解与推导</span></h2><div><p>{n.proof}</p><p className="reading-aside">当前为简要讲解示例，完整动机、证明与边界分析将在后续阶段补充。</p></div></section>}
 {(before.length>0||after.length>0||related.length>0)&&<section className="study-section"><h2>Connections<span>知识联系</span></h2><div>{before.length>0&&<><p className="connection-heading">建议先理解</p><div className="concept-links">{before.map(c=><a key={c.id} href={`/study?concept=${c.id}`}>{c.zh}<span>{c.title}</span></a>)}</div></>}{after.length>0&&<><p className="connection-heading">后续会用到</p><div className="concept-links">{after.map(c=><a key={c.id} href={`/study?concept=${c.id}`}>{c.zh}<span>{c.title}</span></a>)}</div></>}{related.map(r=><div className="article-relation" key={r.node.id}><a href={`/study?concept=${r.node.id}`}>{relationNames[r.type]} / {r.node.zh}</a><p>{r.reason}</p></div>)}</div></section>}
 <section className="study-section"><h2>Source<span>讲义与进度</span></h2><div><p>{materialLabel(n)}。{courseFor(selected).noteTitle}，{sourceLabel(n)}。</p>{n.opening&&<p className="reading-aside">开篇情境为教学模型，核心定义与课程范围依讲义整理。</p>}<p className="reading-aside">{structural?(coverage.complete===coverage.total&&coverage.total>0?"本范围内的知识点已补齐完整讲解，展开具体知识点即可阅读动机、定义、推导、辨析与联系。":`本范围共 ${coverage.total} 个知识点，已有 ${coverage.complete} 个补齐完整讲解，其余保留概览并按课程顺序继续补全。`):"这个知识点已有概览，深度讲解将按课程顺序补全。"}</p></div></section>
 <footer className="study-footer"><a className="primary-button" href={`/?concept=${selected}`}>在图谱中查看<Glyph name="arrow" size={19}/></a>{n.parent&&<a className="text-link" href={`/study?concept=${n.parent}`}>回到{parent.zh}</a>}</footer>
 </article>{["concept","theorem","method"].includes(n.kind)?<ReadingNavigation selected={selected}/>:<nav className="page-neighbours" aria-label="相邻知识点">{previous?<a href={`/study?concept=${previous.id}`}><span>上一个知识点</span><strong>{previous.title}</strong></a>:<span/>}{next?<a href={`/study?concept=${next.id}`}><span>下一个知识点</span><strong>{next.title}</strong></a>:<a href={`/?concept=${courseFor(selected).root.id}`}><span>继续探索</span><strong>{courseFor(selected).root.title}</strong></a>}</nav>}
 </main>
}
export function PracticePage({selected,review}:{selected:string;review:boolean}){
 if(courseFor(selected).code==="MTH113")return <Suspense fallback={<main className="paper-page" aria-busy="true">正在展开应试练习…</main>}><ProbabilityPractice selected={selected} review={review}/></Suspense>;
 return <ExamplePractice selected={selected}/>;
}
function ExamplePractice({selected}:{selected:string}){
 const chapter=chapterFor(selected),node=findKnowledge(selected),q=questions[node.id]??questions[node.parent];const [choice,setChoice]=useState<number|null>(null),[submitted,setSubmitted]=useState(false),[hint,setHint]=useState(false);
 useEffect(()=>{setChoice(null);setSubmitted(false);setHint(false)},[q?.id]);
 if(!q)return <main className="paper-page"><section className="study-article"><h1>应试板块</h1><p>这个主题的应试内容尚未整理。现有示例保留在独立板块，学习页只讲知识。</p><div className="concept-links">{Object.keys(questions).filter(id=>courseFor(id).root.id===courseFor(selected).root.id).map(id=><a key={id} href={`/practice?concept=${id}`}>{findKnowledge(id).zh}</a>)}</div><a className="text-link" href={`/?concept=${selected}`}>返回知识图谱</a></section></main>;
 const correct=choice===q.correct,keys=Object.keys(questions),next=findKnowledge(keys[(keys.indexOf(q.id)+1)%keys.length]);
 return <main className="paper-page practice-page"><div className="paper-topline"><a href={`/?concept=${selected}`} className="back-link"><Glyph name="back" size={16}/>返回图谱</a><span>{courseFor(selected).code} / {chapter.title}</span><span className="quiet-edition">示例练习</span></div>
  <section className="question-sheet"><p className="question-context">{chapter.title}<span>{chapter.zh}</span></p><h1>{q.title}</h1><p className="question-prompt">{q.prompt}</p><form onSubmit={e=>{e.preventDefault();if(choice!==null)setSubmitted(true)}}><fieldset disabled={submitted}><legend className="sr-only">选择你的答案</legend>{q.options.map((option,i)=><label key={option} className={`answer-row ${choice===i?"chosen":""} ${submitted&&i===q.correct?"answer-correct":""}`}><input type="radio" name="answer" value={i} checked={choice===i} onChange={()=>setChoice(i)}/><span className="answer-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{choice===i&&<Glyph name="check" size={17}/>}</label>)}</fieldset>
   {!submitted?<div className="question-actions"><button className="primary-button" type="submit" disabled={choice===null}>确认答案<Glyph name="arrow" size={19}/></button><button className="text-link" type="button" onClick={()=>setHint(!hint)} aria-expanded={hint}>{hint?"收起提示":"一点提示"}</button></div>:<div className={`answer-feedback ${correct?"correct":"reconsider"}`} role="status"><h2>{correct?"正是如此。":"再看看这个条件。"}</h2><p>{q.explanation}</p><div className="feedback-actions"><button type="button" className="text-link" onClick={()=>{setSubmitted(false);setChoice(null)}}>重新作答</button><a href={`/practice?concept=${next.id}`} className="text-link">下一个问题<Glyph name="arrow" size={15}/></a></div></div>}
   {hint&&!submitted&&<p className="question-hint">{q.hint}</p>}
  </form><a className="question-return" href={`/study?concept=${chapter.id}`}><Glyph name="book" size={15}/>回看这个概念</a></section>
 </main>
}
