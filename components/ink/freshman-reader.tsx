"use client";
import {useEffect,useState} from "react";
import {chapterFor,findKnowledge,courseFor} from "@/lib/ink/content";
import {freshmanArticleMeta} from "@/lib/ink/freshman-curriculum";
import Glyph from "./glyph";
import ReadingNavigation from "./reading-navigation";
import LessonShare from "./lesson-share";

export default function FreshmanReader({selected}:{selected:string}){
 const meta=freshmanArticleMeta.get(selected),node=findKnowledge(selected),chapter=chapterFor(selected),course=courseFor(selected);
 const [attempt,setAttempt]=useState(0),[html,setHtml]=useState<string|null>(null),[failed,setFailed]=useState(false);
 useEffect(()=>{
  if(!meta?.available)return;
  const controller=new AbortController();setHtml(null);setFailed(false);
  fetch(`/freshman-math/articles/${encodeURIComponent(selected)}.html`,{signal:controller.signal})
   .then(async res=>{if(!res.ok)throw Error("Article unavailable");const value=await res.text();if(!value.startsWith("<")||/<!doctype/i.test(value))throw Error("Invalid article fragment");return value;})
   .then(value=>{if(!controller.signal.aborted)setHtml(value);})
   .catch(()=>{if(!controller.signal.aborted)setFailed(true);});
  return ()=>controller.abort();
 },[selected,meta,attempt]);
 if(!meta?.available)return null;
 return <main className="paper-page deep-study-page physics-study-page">
  <div className="paper-topline"><a className="back-link" href={`/?concept=${selected}`}><Glyph name="back" size={16}/>返回图谱</a><a href={`/study?concept=${chapter.id}`}>{course.code} / {chapter.zh}</a><LessonShare concept={selected}/></div>
  <article className="deep-article">
   <header className="deep-heading"><h1>{node.title}</h1><p className="deep-chinese-title">{node.zh}</p><p className="deep-meta">{course.code} · §{meta.section}</p></header>
   {html!==null?<div className="physics-article-content" dangerouslySetInnerHTML={{__html:html}}/>:failed?<section role="alert" className="physics-load"><p>暂时未能加载本篇讲解。</p><button className="text-link" onClick={()=>setAttempt(v=>v+1)}>重新加载</button></section>:<p className="physics-load" role="status" aria-live="polite">正在展开讲解…</p>}
   <details className="lesson-source"><summary>Source & scope <span>课程范围与版本</span></summary><p>{meta.id} · {meta.source}。依据已交付的学生端正文接入；本次已进行公式、导航与发布技术检查，独立全文学科审阅仍待完成。</p></details>
   <footer className="deep-footer"><a className="primary-button" href={`/?concept=${selected}`}>回到知识图谱<Glyph name="arrow" size={18}/></a></footer>
   <ReadingNavigation selected={selected}/>
  </article>
 </main>;
}
