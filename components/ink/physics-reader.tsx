"use client";
import {useEffect,useState} from "react";
import {chapterFor,findKnowledge,childrenOf} from "@/lib/ink/content";
import {physicsArticleMeta,physicsCourse} from "@/lib/ink/physics-curriculum";
import Glyph from "./glyph";
import ReadingNavigation from "./reading-navigation";
import LessonShare from "./lesson-share";

export default function PhysicsReader({selected}:{selected:string}){
 const article=physicsArticleMeta.get(selected),node=findKnowledge(selected),chapter=chapterFor(selected);
 const [attempt,setAttempt]=useState(0),[content,setContent]=useState<{id:string;html:string}|null>(null),[failed,setFailed]=useState(false);
 useEffect(()=>{
  if(!article)return;
  const controller=new AbortController();setFailed(false);setContent(null);
  fetch(`/physics/articles/${encodeURIComponent(article.id)}.html`,{signal:controller.signal})
   .then(async response=>{if(!response.ok)throw Error("Article unavailable");const html=await response.text();if(!html.startsWith("<")||html.includes("<!DOCTYPE")||html.includes("<!doctype"))throw Error("Invalid article fragment");return html;})
   .then(html=>{if(!controller.signal.aborted)setContent({id:article.id,html});})
   .catch(()=>{if(!controller.signal.aborted)setFailed(true);});
  return ()=>controller.abort();
 },[article,attempt]);
 if(!article)return null;
 return <main className="paper-page deep-study-page physics-study-page">
  <div className="paper-topline"><a className="back-link" href={`/?concept=${selected}`}><Glyph name="back" size={16}/>返回图谱</a><a href={`/study?concept=${chapter.id}`}>高中物理 / {chapter.zh}</a><LessonShare concept={selected}/></div>
  <article className="deep-article">
   <header className="deep-heading"><h1>{node.title}</h1><p className="deep-chinese-title">{node.zh}</p><p className="deep-meta">{article.supplement?"学生实验 E05":article.module+" · "+article.track}</p></header>
   {article.prior&&<details className="physics-prerequisites"><summary>建议的前置知识</summary><p>{article.prior}</p></details>}
   {content?.id===selected?<div className="physics-article-content" dangerouslySetInnerHTML={{__html:content.html}}/>:failed?<section role="alert" className="physics-load"><p>暂时未能加载本篇讲解。</p><button className="text-link" onClick={()=>setAttempt(v=>v+1)}>重新加载</button></section>:<p className="physics-load" role="status" aria-live="polite">正在展开讲解…</p>}
   <details className="lesson-source"><summary>Source & scope <span>课程范围与版本</span></summary><p>{article.id} · {article.module}。依据知径高中物理课程蓝图与已交付正文整理；本批已做接入检查与已知问题修复，完整独立学科审阅仍在进行。</p></details>
   <footer className="deep-footer"><a className="primary-button" href={`/?concept=${selected}`}>回到知识图谱<Glyph name="arrow" size={18}/></a></footer>
   {article.supplement?<nav className="page-neighbours reading-neighbours"><a href="/study?concept=HS-PHY-03-08"><span>返回讲解</span><strong>机械能守恒</strong></a><a href="/study?concept=HS-PHY-03-09"><span>继续学习</span><strong>摩擦与机械能转化</strong></a></nav>:<ReadingNavigation selected={selected}/>}
  </article>
 </main>;
}
export function PhysicsIndex({selected}:{selected:string}){
 const node=findKnowledge(selected),groups=childrenOf(selected),root=node.id===physicsCourse.id;
 return <main className="paper-page physics-study-page"><div className="paper-topline"><a className="back-link" href={`/?concept=${selected}`}><Glyph name="back" size={16}/>返回图谱</a><span>高中物理</span>{!root&&<a href={`/study?concept=${node.parent}`}>返回上级</a>}</div>
 <article className="deep-article physics-index">
 <header className="deep-heading"><h1>{node.title}</h1><p className="deep-chinese-title">{node.zh}</p><p className="deep-lead">{node.description}</p></header>
 <div className="article-children">{groups.map(n=><a key={n.id} href={`/study?concept=${n.id}`}><strong>{n.title}</strong><span>{n.zh}</span><small>{n.kind==="chapter"?childrenOf(n.id).reduce((a,g)=>a+childrenOf(g.id).filter(c=>!physicsArticleMeta.get(c.id)?.supplement).length,0)+" 篇讲解":n.kind==="group"?childrenOf(n.id).filter(c=>!physicsArticleMeta.get(c.id)?.supplement).length+" 篇讲解":physicsArticleMeta.get(n.id)?.supplement?"配套实验":physicsArticleMeta.get(n.id)?.track}</small><Glyph name="arrow" size={16}/></a>)}</div>
 </article></main>
}
