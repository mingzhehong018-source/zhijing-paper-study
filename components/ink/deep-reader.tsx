"use client";
import {useEffect,useState} from "react";
import {loadDeepLesson} from "@/lib/ink/lesson-loader";
import {deepLessonIds,hasDeepLesson} from "@/lib/ink/lesson-index";
import {findKnowledge,prerequisitesOf,childrenOf,concepts,deepCoverageComplete} from "@/lib/ink/content";
import type {DeepLesson,LessonBlock} from "@/lib/ink/lesson-types";
import {Formula,MathText} from "./math-text";
import ConceptVisual from "./concept-visuals";
import Glyph from "./glyph";
export default function DeepReader({selected}:{selected:string}){
 const [loaded,setLoaded]=useState<{id:string;lesson?:DeepLesson;error?:boolean}>();
 useEffect(()=>{let active=true;loadDeepLesson(selected).then(lesson=>{if(active)setLoaded({id:selected,lesson})},()=>{if(active)setLoaded({id:selected,error:true})});return()=>{active=false}},[selected]);
 const lesson=loaded?.id===selected?loaded.lesson:undefined,n=findKnowledge(selected),parent=findKnowledge(n.parent),before=prerequisitesOf(selected),siblings=childrenOf(n.parent),index=siblings.findIndex(c=>c.id===selected),previous=siblings[index-1],next=siblings[index+1];
 if(!loaded||loaded.id!==selected)return <main className="paper-page" aria-busy="true"><p role="status">正在展开讲解…</p></main>;
 if(loaded.error)return <main className="paper-page"><p role="alert">这一页暂时未能展开，请重新加载。</p><button className="primary-button" onClick={()=>window.location.reload()}>重新加载</button><a href={`/?concept=${selected}`}>返回图谱</a></main>;
 if(!lesson)return <main className="paper-page"><p>这篇讲解正在整理。</p><a href={`/?concept=${selected}`}>返回图谱</a></main>;
 const [start,end]=lesson.sourcePages;
 return <main className="paper-page deep-study-page"><div className="paper-topline"><a className="back-link" href={`/?concept=${selected}`}><Glyph name="back" size={16}/>返回图谱</a><a href={`/study?concept=${n.parent}`}>MTH117 / {parent.zh}</a></div>
 <article className="deep-article" aria-labelledby="lesson-title"><header className="deep-heading"><h1 id="lesson-title">{n.title}</h1><p className="deep-chinese-title">{n.zh}</p><p className="deep-lead"><MathText text={lesson.lead}/></p><p className="deep-meta">约 {lesson.minutes} 分钟阅读</p></header>
 <div className="reader-navigation"><details className="lesson-outline"><summary>本篇阅读路线<span>{lesson.sections.length} 节<Glyph name="plus" size={13}/></span></summary><nav aria-label="本篇讲解">{lesson.sections.map(s=><a key={s.id} href={`#${s.id}`} onClick={e=>{const details=e.currentTarget.closest("details");if(details)details.open=false}}>{s.zh}</a>)}</nav></details>
 {before.length>0&&<details className="lesson-prerequisites"><summary>前置知识 <span>{before.length} 项<Glyph name="plus" size={13}/></span></summary><div>{before.map(c=><a key={c.id} href={`/study?concept=${c.id}`}>{c.zh}<span>{hasDeepLesson(c.id)?"阅读讲解":"知识概览"}</span></a>)}</div></details>}</div>
 {lesson.sections.map(s=><section className="deep-section" id={s.id} key={s.id}><header><h2>{s.title}</h2><p className="deep-section-zh">{s.zh}</p></header><p className="section-opening"><MathText text={s.summary}/></p><div className="deep-section-body">{s.blocks.map((b,i)=><Block block={b} key={i}/>)}</div></section>)}
 <section className="lesson-takeaways"><h2>What to carry forward<span>带走的理解</span></h2><ul>{lesson.takeaways.map(t=><li key={t}><MathText text={t}/></li>)}</ul></section>
 <section className="lesson-connections"><h2>Where it leads<span>接着理解</span></h2>{lesson.connections.map(c=>{const node=findKnowledge(c.id);return <a key={c.id} href={`/study?concept=${c.id}`}><span className="connection-name"><strong>{node.title}</strong><span>{node.zh}</span><small>{hasDeepLesson(c.id)?"深度讲解":"概览可读 · 详解待补"}</small></span><span className="connection-reason"><MathText text={c.reason}/></span><Glyph name="arrow" size={18}/></a>})}</section>
 <details className="lesson-source"><summary>Source & scope <span>讲义出处与拓展范围</span></summary><p>MTH117 module notes 2026。印刷页 {start}{end!==start?`–${end}`:""}，PDF 页 {start+1}{end!==start?`–${end+1}`:""}。</p><ul>{lesson.sourceRefs.map(r=><li key={r}>{r}</li>)}</ul><p>定义与课程定理依讲义范围整理；中文动机、示意、辨析与部分补充证明为教学展开。</p></details>
 <footer className="deep-footer"><a className="primary-button" href={`/?concept=${selected}`}>回到知识图谱<Glyph name="arrow" size={18}/></a><p>{deepCoverageComplete?`全课 ${concepts.length} 个知识点均已提供深度讲解。可沿图谱联系继续阅读。`:`当前已提供 ${deepLessonIds.length} 篇深度文章，其余知识点可先阅读概览。`}</p></footer></article>
 <nav className="page-neighbours" aria-label="相邻知识点">{previous?<a href={`/study?concept=${previous.id}`}><span>上一个知识点</span><strong>{previous.title}</strong></a>:<a href={`/study?concept=${parent.id}`}><span>回到知识组</span><strong>{parent.title}</strong></a>}{next?<a href={`/study?concept=${next.id}`}><span>下一个知识点</span><strong>{next.title}</strong></a>:<a href={`/study?concept=${parent.id}`}><span>回到知识组</span><strong>{parent.title}</strong></a>}</nav></main>;
}
function Block({block:b}:{block:LessonBlock}){
 if(b.type==="p")return <p><MathText text={b.text}/></p>;
 if(b.type==="math")return <div className="lesson-equation"><Formula tex={b.tex} display/>{b.label&&<p className="equation-label"><MathText text={b.label}/></p>}</div>;
 if(b.type==="callout")return <aside className={`lesson-callout ${b.tone}`}><h3>{b.title}</h3><p><MathText text={b.text}/></p></aside>;
 if(b.type==="table")return <div className="lesson-table-scroll"><table><thead><tr>{b.headers.map(h=><th key={h}><MathText text={h}/></th>)}</tr></thead><tbody>{b.rows.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}><MathText text={cell}/></td>)}</tr>)}</tbody></table></div>;
 if(b.type==="pause")return <div className="understanding-pause"><p className="pause-label">Pause & explain · 停一下，自己解释</p><p><MathText text={b.question}/></p><details><summary>展开理解</summary><p><MathText text={b.answer}/></p></details></div>;
 if(b.type==="visual")return <ConceptVisual kind={b.kind}/>;
 return <details className="lesson-proof" open><summary>{b.title}<span>完整推导</span></summary><div className="proof-content"><dl className="proof-setup"><dt>Given</dt><dd><MathText text={b.given}/></dd><dt>Goal</dt><dd><MathText text={b.goal}/></dd></dl><ol>{b.steps.map((s,i)=><li key={i}><h4>{s.title}</h4><p><MathText text={s.body}/></p><p className="proof-why"><span>Why</span><MathText text={s.why}/></p></li>)}</ol><p className="proof-conclusion"><strong>Conclusion</strong><MathText text={b.conclusion}/></p></div></details>;
}
