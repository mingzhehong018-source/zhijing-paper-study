"use client";
import {useEffect,useRef,useState} from "react";
import {BookMark} from "./course-plate";
import InkMap from "./ink-map";
import KnowledgeFloat from "../knowledge-float";
import Glyph from "../glyph";
import type {DeepLesson} from "@/lib/ink/lesson-types";
import {isPhysicsId,physicsArticleMeta} from "@/lib/ink/physics-curriculum";
import {isFreshmanId,freshmanArticleMeta} from "@/lib/ink/freshman-curriculum";
import {hasDeepLesson} from "@/lib/ink/lesson-index";
import {findKnowledge,childrenOf,courseFor,courseKnowledge,courseOptions,knowledge} from "@/lib/ink/content";
import {StudyPage,PracticePage} from "../paper-pages";
import {CourseArchipelago, MobileHeader, MobileStudyHome, MobileStudyContents, rememberArticle, usePhone} from "./mobile-study";
import {LearningTrail} from "../learning-trail";
import {learningTrailFor,trailMapHref,trailStudyHref} from "@/lib/ink/learning-trails";
export default function InkStudio({initialView="map",initialConcept="course",initialLanding=false,initialRoute=false,initialReview=false,studyLesson,practiceHref}:{initialView?:"map"|"study"|"practice";initialConcept?:string;initialLanding?:boolean;initialRoute?:boolean;initialReview?:boolean;studyLesson?:DeepLesson;practiceHref?:string}){
 const requested=findKnowledge(initialConcept);
 const phone=usePhone();
 const landing=phone&&initialLanding&&!initialRoute;
 const mapHome=landing&&initialView==="map",studyHome=landing&&initialView==="study";
 const editorialHeader=phone&&(mapHome||initialView==="study");
 const showTrail=initialView==="map"&&initialRoute&&!isPhysicsId(requested.id)&&!isFreshmanId(requested.id);
 const initialTrail=showTrail?learningTrailFor(courseFor(requested.id).code):undefined;
 const initial=initialTrail&&!initialTrail.steps.some(step=>step.id===requested.id)
  ?findKnowledge(initialTrail.steps[0].id)
  :requested;
 const [selected,setSelected]=useState(initial.id),[scope,setScope]=useState(childrenOf(initial.id).length?initial.id:initial.parent),[cardOpen,setCardOpen]=useState(!childrenOf(initial.id).length),[searchOpen,setSearchOpen]=useState(false),[query,setQuery]=useState(""),[deepOnly,setDeepOnly]=useState(false);
 const scopeNode=findKnowledge(scope),dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null);
 function select(id:string,locate=false){const n=findKnowledge(id),branch=childrenOf(n.id).length>0;setSelected(n.id);setCardOpen(!branch);if(locate)setScope(branch?n.id:n.parent);if(typeof window!=="undefined"){window.history.replaceState(window.history.state,"",`${window.location.pathname}?concept=${encodeURIComponent(n.id)}`);if(initialView!=="map")window.scrollTo(0,0)}}
 function expand(id:string){setScope(id);select(id)}
 function chooseNode(id:string){if(childrenOf(id).length)expand(id);else select(id)}
 function closeCard(){setCardOpen(false);document.querySelector<HTMLButtonElement>(`[data-node="${selected}"]`)?.focus({preventScroll:true})}
 useEffect(()=>{if(!cardOpen||searchOpen)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setCardOpen(false);document.querySelector<HTMLButtonElement>(`[data-node="${selected}"]`)?.focus({preventScroll:true})}};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[cardOpen,searchOpen,selected]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setQuery("");setDeepOnly(false);setSearchOpen(true);input.current?.focus()}};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[]);
 useEffect(()=>{if(searchOpen){dialog.current?.showModal();input.current?.focus()}else if(dialog.current?.open)dialog.current.close()},[searchOpen]);
 const activeCourse=courseFor(selected),local=courseKnowledge(selected),localChapters=local.filter(n=>n.kind==="chapter"),localGroups=local.filter(n=>n.kind==="group"),localConcepts=local.filter(n=>["concept","theorem","method"].includes(n.kind)&&!physicsArticleMeta.get(n.id)?.supplement&&!freshmanArticleMeta.get(n.id)?.optional),articleCount=localConcepts.filter(n=>hasDeepLesson(n.id)).length;
 const searchPool=(mapHome||studyHome)?knowledge:local;
 const deepSearchCount=(mapHome||studyHome)?searchPool.filter(n=>hasDeepLesson(n.id)).length:articleCount;
 const pool=deepOnly?searchPool.filter(n=>hasDeepLesson(n.id)):searchPool;
 useEffect(()=>{if(phone&&initialView==="study"&&["concept","theorem","method"].includes(requested.kind))rememberArticle(requested.id)},[phone,initialView,requested.id,requested.kind]);
 const term=query.trim().toLowerCase();
 const rank=(n:typeof scopeNode)=>{
   const names=[n.title.toLowerCase(),n.zh.toLowerCase(),n.id];
   return names.includes(term)?0:names.some(name=>name.startsWith(term))?1:names.some(name=>name.includes(term))?2:3;
 };
 const results=term?pool.filter(n=>`${n.id} ${n.title} ${n.zh} ${n.description}`.toLowerCase().includes(term))
   .sort((a,b)=>rank(a)-rank(b)):deepOnly?pool:(mapHome||studyHome)?courseOptions:localChapters;
 const root=activeCourse.root;
 const crumbs=scopeNode.kind==="course"?[root]:scopeNode.kind==="chapter"?[root,scopeNode]:[root,findKnowledge(scopeNode.chapter),scopeNode];
 function search(deep=false){setQuery("");setDeepOnly(deep);setSearchOpen(true)}
 return <div className="ink-studio" data-course={activeCourse.code} data-view={initialView==="map"&&!showTrail?"atlas":initialView} data-editorial={editorialHeader||undefined} data-landing={landing||undefined}>
 <a className="skip-link" href="#main-content">跳到内容</a>
 {editorialHeader?<MobileHeader mode={mapHome?"map":"study"} landing={landing} selected={selected} onSearch={()=>search()}/>:<header className="site-header">
   <a href="/" className="brand" aria-label={phone&&initialView==="map"?"返回知识群岛":"知径首页"}><BookMark/><span className="brand-zh">知径</span></a>
   <label className="course-switch">
     <span className="sr-only">选择课程</span>
     <select aria-label="选择课程" value={activeCourse.root.id} onChange={e=>{window.location.href=showTrail&&!isPhysicsId(e.target.value)&&!isFreshmanId(e.target.value)?trailMapHref(e.target.value):`/?concept=${e.target.value}`}}>
       {courseOptions.map(c=><option key={c.id} value={c.id}>{isPhysicsId(c.id)?"高中物理":courseFor(c.id).code}</option>)}
     </select>
   </label>
   <nav aria-label="主要导航">
     <a aria-label="知识图谱" className={`nav-item ${initialView==="map"?"active":""}`} aria-current={initialView==="map"?"page":undefined} href={phone?"/":`/?concept=${selected}`}><span className="long-nav">知识</span>图谱</a>
     <a className={`nav-item ${initialView==="study"?"active":""}`} aria-current={initialView==="study"?"page":undefined} href={phone?"/study":initialRoute?trailStudyHref(selected):`/study?concept=${selected}`}>学习</a>
     <a className={`nav-item ${initialView==="practice"?"active":""}`} aria-current={initialView==="practice"?"page":undefined} href={`/practice?concept=${selected}`}>应试</a>
   </nav>
   <button className="search-button" aria-label="搜索知识点" onClick={()=>search()}><Glyph name="search" size={20}/><span>搜索知识点</span><kbd>Ctrl K</kbd></button>
 </header>}
 <div id="main-content">{mapHome?<CourseArchipelago/>:studyHome?<MobileStudyHome/>:showTrail?<LearningTrail courseCode={activeCourse.code} rootId={root.id} selected={selected}/>:initialView==="map"?
 <main className="course-atlas" aria-label="知识图谱" data-open={cardOpen||undefined}>
   <h1 className="sr-only">{root.title} {root.zh}</h1>
   <div className="atlas-index">
     <nav aria-label="图谱层级">
       {crumbs.map((c,i)=><span key={c.id}>
         {i>0&&<i aria-hidden="true">/</i>}
         <button aria-current={c.id===scope?"location":undefined} onClick={()=>expand(c.id)}>{c.kind==="course"?"全课图谱":c.zh}</button>
       </span>)}
       {scopeNode.kind==="course"&&<small>{localChapters.length} 个主题<span>  ·  {localGroups.length} 个知识组</span></small>}
     </nav>
     <a className="atlas-route" href={isPhysicsId(root.id)||isFreshmanId(root.id)||activeCourse.code==="MTH113"?"/study?concept="+root.id:trailMapHref(selected)}>
       <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true"><path d="M7 6h9.5a3.5 3.5 0 0 1 0 7h-9a3 3 0 0 0 0 6H17"/><circle cx="5" cy="6" r="2.3"/><circle cx="19" cy="19" r="2.3"/></svg>
       {isPhysicsId(root.id)||isFreshmanId(root.id)?"按章学习":activeCourse.code==="MTH113"?"按周学习":"学习路线"}
     </a>
   </div>
   <InkMap selected={selected} scope={scope} noteOpen={cardOpen} onSelect={chooseNode} onScope={expand}
      onLocate={id=>select(id,true)} onArticles={()=>search(true)} articles={articleCount}/>
   {cardOpen&&<KnowledgeFloat key={selected} selected={selected} onClose={closeCard} onSelect={id=>select(id,true)}/>}
 </main>:initialView==="study"?(phone&&["course","chapter","group"].includes(requested.kind)?<MobileStudyContents selected={selected}><StudyPage selected={selected} fromTrail={initialRoute} lesson={studyLesson} practiceHref={practiceHref}/></MobileStudyContents>:<StudyPage selected={selected} fromTrail={initialRoute} lesson={studyLesson} practiceHref={practiceHref}/>):<PracticePage selected={selected} review={initialReview}/>}</div>
 <dialog ref={dialog} className="search-dialog" aria-labelledby="search-title" onClose={()=>setSearchOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setSearchOpen(false)}}><div className="search-dialog-top"><h2 id="search-title">查找知识点</h2><button aria-label="关闭搜索" onClick={()=>setSearchOpen(false)}><Glyph name="close"/></button></div><div className="search-field"><Glyph name="search" size={19}/><input ref={input} value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索知识点，中英文皆可" aria-label="输入知识点名称"/><kbd>Esc</kbd></div><div className="search-scope" role="group" aria-label="内容范围"><button aria-pressed={!deepOnly} onClick={()=>setDeepOnly(false)}>全部知识</button><button aria-pressed={deepOnly} onClick={()=>setDeepOnly(true)}>深度讲解 {deepSearchCount}</button></div><div className="search-results">{results.length?results.map(n=><button key={n.id} className="search-result" onClick={()=>{if(initialView==="study"||showTrail||mapHome){
   if(initialView==="study"&&!studyHome&&n.id===selected){setSearchOpen(false);return}
   const path=showTrail||mapHome?"/":"/study";
   window.location.href=`${path}?concept=${encodeURIComponent(n.id)}`;
   return
  }select(n.id,true);setSearchOpen(false)}}><span className="result-ink"/><span><strong>{n.title}</strong><small>{n.zh} / {n.kind==="chapter"?"主题":n.kind==="group"?"知识组":hasDeepLesson(n.id)?"深度讲解":"知识概览"}</small></span><Glyph name="arrow" size={16}/></button>):<p className="search-empty">{deepOnly?"当前深度讲解中没有匹配项。切换“全部知识”可搜索全课。":"没有找到这个概念。可尝试当前课程中的中英文术语。"}</p>}</div><p className="search-foot">{mapHome||studyHome?<>搜索全部 {courseOptions.length} 门课程</>:<>{localChapters.length} 个主题 · {localGroups.length} 个知识组 · {localConcepts.length} 个知识点</>}</p></dialog>
 </div>
}
