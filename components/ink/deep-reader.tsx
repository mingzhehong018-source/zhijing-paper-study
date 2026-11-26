"use client";
import {useEffect,useState} from "react";
import {loadDeepLesson} from "@/lib/ink/lesson-loader";
import {hasDeepLesson} from "@/lib/ink/lesson-index";
import {findKnowledge,prerequisitesOf,courseFor} from "@/lib/ink/content";
import type {DeepLesson,LessonBlock} from "@/lib/ink/lesson-types";
import {Formula,MathText} from "./math-text";
import ConceptVisual from "./concept-visuals";
import Glyph from "./glyph";
import CommuteFigure from "./commute-figure";
import ReadingNavigation from "./reading-navigation";
import StatisticsAdvance from "./statistics-advance";
import {statisticsDefinitions} from "@/lib/ink/statistics-definitions";
import {statisticsPrerequisiteNotes} from "@/lib/ink/statistics-reading";
import ReadingHelp from "./reading-help";
import {learningTrailFor,trailMapHref,trailStudyHref} from "@/lib/ink/learning-trails";
export default function DeepReader({selected,fromTrail=false}:{selected:string;fromTrail?:boolean}){
 const [loaded,setLoaded]=useState<{id:string;lesson?:DeepLesson;error?:boolean}>();
 useEffect(()=>{let active=true;loadDeepLesson(selected).then(lesson=>{if(active)setLoaded({id:selected,lesson})},()=>{if(active)setLoaded({id:selected,error:true})});return()=>{active=false}},[selected]);
 const lesson=loaded?.id===selected?loaded.lesson:undefined,n=findKnowledge(selected),parent=findKnowledge(n.parent),before=prerequisitesOf(selected);
 useEffect(()=>{
  const section=lesson?.sections.find(item=>window.location.hash===`#${encodeURIComponent(item.id)}`);
  if(section)document.getElementById(section.id)?.scrollIntoView();
 },[lesson]);
 if(!loaded||loaded.id!==selected)return <main className="paper-page" aria-busy="true"><p role="status">正在展开讲解…</p></main>;
 if(loaded.error)return <main className="paper-page"><p role="alert">这一页暂时未能展开，请重新加载。</p><button className="primary-button" onClick={()=>window.location.reload()}>重新加载</button><a href={`/?concept=${selected}`}>返回图谱</a></main>;
 if(!lesson)return <main className="paper-page"><p>这篇讲解正在整理。</p><a href={`/?concept=${selected}`}>返回图谱</a></main>;
 const firstWeekKeys = ["data","displays","centre","quantiles","sample-variance"] as const;
 const lens = firstWeekKeys.find(key => selected === "stats-" + key);
 const [start,end]=lesson.sourcePages,meta=courseFor(selected),offset=meta.pdfOffset;
 const trail=fromTrail?learningTrailFor(meta.code):undefined;
 const steps=trail?.steps??[];
 const trailIndex=steps.findIndex(step=>step.id===selected);
 const isStatistics = meta.code==="MTH113";
 const definition = isStatistics ? statisticsDefinitions[selected.slice("stats-".length)] : undefined;
 const nextTrailStep=trailIndex>=0?steps[trailIndex+1]:undefined;
 return <main className="paper-page deep-study-page"><div className="paper-topline"><a className="back-link" href={`/?concept=${selected}`}><Glyph name="back" size={16}/>返回图谱</a><a href={`/study?concept=${n.parent}`}>{meta.code} / {isStatistics ? parent.title : parent.zh}</a>{trailIndex>=0&&<a className="reader-trail-return" href={trailMapHref(selected)}>{isStatistics?"专题案例":"学习路线"} · {trailIndex+1} / {steps.length}</a>}</div>
 <article className="deep-article" aria-labelledby="lesson-title"><header className="deep-heading"><h1 id="lesson-title">{n.title}</h1><p className="deep-chinese-title">{n.zh}</p><p className="deep-lead"><MathText text={lesson.lead}/></p><p className="deep-meta">约 {lesson.minutes} 分钟阅读</p></header>
 {definition && <section className="stats-definition" aria-labelledby="stats-definition-title"><h2 id="stats-definition-title">Definition</h2><p lang="en"><MathText text={definition}/></p><a className="stats-example-link" href="#worked-example">Worked Example</a></section>}
 {lens && <CommuteFigure key={lens} lens={lens}/>}
 <div className="reader-navigation"><details className="lesson-outline"><summary>本篇阅读路线<span>{lesson.sections.length} 节<Glyph name="plus" size={13}/></span></summary><nav aria-label="本篇讲解">{lesson.sections.map(s=><a key={s.id} href={`#${s.id}`} onClick={e=>{const details=e.currentTarget.closest("details");if(details)details.open=false}}>{isStatistics ? s.title : s.zh}</a>)}</nav></details>
 {before.length>0&&<details className="lesson-prerequisites"><summary>前置知识 <span>{before.length} 项<Glyph name="plus" size={13}/></span></summary><div>{before.map(c=><a key={c.id} href={`/study?concept=${c.id}`}>{isStatistics ? c.title : c.zh}<span>{(isStatistics&&statisticsPrerequisiteNotes[c.id]) || (hasDeepLesson(c.id)?"阅读讲解":"知识概览")}</span></a>)}</div></details>}</div>
 <ReadingHelp key={lesson.id} lesson={lesson}/>
 {lesson.sections.map(s=><section className="deep-section" id={s.id} key={s.id}><header><h2>{s.title}</h2><p className="deep-section-zh">{s.zh}</p></header>{s.summary&&<p className="section-opening"><MathText text={s.summary}/></p>}{s.blocks.length>0&&<div className="deep-section-body">{s.blocks.map((b,i)=><Block block={b} key={i}/>)}</div>}</section>)}
 <section className="lesson-takeaways"><h2>What to carry forward<span>带走的理解</span></h2><ul>{lesson.takeaways.map(t=><li key={t}><MathText text={t}/></li>)}</ul></section>
 {meta.code==="MTH113"&&lesson.connections.length>0&&<section className="lesson-takeaways"><h2>Further Connection<span>跨课联系</span></h2><ul>{lesson.connections.map(link=><li key={link.id}><a href={"/study?concept="+link.id}>{courseFor(link.id).code} · {findKnowledge(link.id).title}</a><p>{link.reason}</p></li>)}</ul></section>}
 {isStatistics&&trailIndex<0&&<StatisticsAdvance selected={selected}/>}
 <details className="lesson-source"><summary>Source & scope <span>讲义出处与拓展范围</span></summary><p>{meta.noteTitle}。{offset!==0&&<>印刷页 {start}{end!==start?`–${end}`:""}，</>}PDF 页 {start+offset}{end!==start?`–${end+offset}`:""}。</p>{lesson.sourceRefs.length>0&&<ul>{lesson.sourceRefs.map(r=><li key={r}>{r}</li>)}</ul>}<p>定义与课程定理依讲义范围整理；中文动机、示意、辨析与部分补充证明为教学展开。</p></details>
 {(!isStatistics||trailIndex>=0)&&<footer className={trailIndex>=0?"deep-footer trail-article-footer":"deep-footer"}>{trailIndex>=0?<><a className="primary-button" href={nextTrailStep?trailStudyHref(nextTrailStep.id):trailMapHref(selected)}>{nextTrailStep?`路线下一站：${nextTrailStep.label}`:(isStatistics?"回到专题案例":"回到学习路线")}<Glyph name="arrow" size={18}/></a>{nextTrailStep&&<a className="reader-trail-next" href={trailMapHref(selected)}>{isStatistics?"回到专题案例":"回到学习路线"}</a>}</>:<a className="primary-button" href={`/?concept=${selected}`}>回到知识图谱<Glyph name="arrow" size={18}/></a>}</footer>}{!isStatistics&&trailIndex<0&&<ReadingNavigation selected={selected}/>}</article>
</main>;
}
function Block({block:b}:{block:LessonBlock}){
 if(b.type==="p")return <p><MathText text={b.text}/></p>;
 if(b.type==="math")return <div className="lesson-equation"><Formula tex={b.tex} display/>{b.label&&<p className="equation-label"><MathText text={b.label}/></p>}</div>;
 if(b.type==="callout")return <aside className={`lesson-callout ${b.tone}`}><h3>{b.title}</h3><p><MathText text={b.text}/></p></aside>;
 if(b.type==="table")return <div className="lesson-table-scroll"><table><thead><tr>{b.headers.map(h=><th key={h}><MathText text={h}/></th>)}</tr></thead><tbody>{b.rows.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}><MathText text={cell}/></td>)}</tr>)}</tbody></table></div>;
 if(b.type==="pause")return <div className="understanding-pause"><p className="pause-label">Pause & explain · 停一下，自己解释</p><p><MathText text={b.question}/></p><details><summary>展开理解</summary><p><MathText text={b.answer}/></p></details></div>;
 if(b.type==="visual")return <ConceptVisual kind={b.kind}/>;
 return <details className="lesson-proof" open={!b.collapsed}><summary>{b.title}<span>完整推导</span></summary><div className="proof-content"><dl className="proof-setup"><dt>Given</dt><dd><MathText text={b.given}/></dd><dt>Goal</dt><dd><MathText text={b.goal}/></dd></dl><ol>{b.steps.map((s,i)=><li key={i}><h4>{s.title}</h4><p><MathText text={s.body}/></p><p className="proof-why"><span>Why</span><MathText text={s.why}/></p></li>)}</ol><p className="proof-conclusion"><strong>Conclusion</strong><MathText text={b.conclusion}/></p></div></details>;
}
