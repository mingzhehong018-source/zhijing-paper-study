"use client";
import {useEffect,useState,useSyncExternalStore,type ReactNode} from "react";
import {childrenOf,courseFor,courseOptions,findKnowledge,type Knowledge} from "@/lib/ink/content";

import Glyph from "../glyph";

const mobileQuery="(max-width: 720px)";
function subscribe(callback:()=>void){const media=window.matchMedia(mobileQuery);media.addEventListener("change",callback);return ()=>media.removeEventListener("change",callback)}
function mobileSnapshot(){return window.matchMedia(mobileQuery).matches}
const serverSnapshot=()=>false;
export function usePhone(){return useSyncExternalStore(subscribe,mobileSnapshot,serverSnapshot)}
const visitKey="zhijing.last-article.v1";
const studyHref=(id:string)=>"/study?concept="+encodeURIComponent(id);
const mapHref=(id:string)=>"/?concept="+encodeURIComponent(id);
const isArticle=(n:Knowledge)=>!["course","chapter","group"].includes(n.kind);
function readLast(){
 try{const id=localStorage.getItem(visitKey);if(id){const n=findKnowledge(id);if(n.id===id&&isArticle(n))return n}}catch{}
 return null;
}
export function rememberArticle(id:string){try{localStorage.setItem(visitKey,id)}catch{}}
function useLastArticle(){const [last,setLast]=useState<Knowledge|null>(null);useEffect(()=>{setLast(readLast())},[]);return last}
function chain(n:Knowledge){const path=[n];let parent=n.parent;while(parent){const next=findKnowledge(parent);if(path.some(p=>p.id===next.id))break;path.unshift(next);parent=next.parent}return path}
function marker(n:Knowledge){return chain(n).slice(1).map(x=>childrenOf(x.parent).findIndex(y=>y.id===x.id)+1).join(".")}
export function MobileHeader({mode,landing,selected,onSearch}:{mode:"map"|"study";landing:boolean;selected:string;onSearch:()=>void}){
 const n=findKnowledge(selected),meta=courseFor(selected);
 const back=mode==="study"?(n.kind==="course"?"/study":studyHref(n.parent)):"/";
 return <header className="mobile-editorial-header">
  <div className="mobile-masthead">
   {landing?<a className="editorial-wordmark" href={mode==="study"?"/study":"/"} aria-label="知径首页"><span>知径</span><i>Zhijing</i></a>:
    <><a className="editorial-back" href={back} aria-label="返回上一级"><Glyph name="back" size={22}/></a><div className="editorial-page-title"><strong>{isArticle(n)?n.zh:meta.code+" "+meta.root.zh}</strong>{!isArticle(n)&&<small lang="en">{meta.root.title}</small>}</div></>}
   <button className="editorial-search" aria-label="搜索知识点" onClick={onSearch}><Glyph name="search" size={23}/></button>
  </div>
  <nav className="editorial-tabs" aria-label="主要导航">
   <a href="/" aria-current={mode==="map"?"page":undefined}>图谱</a><a href="/study" aria-current={mode==="study"?"page":undefined}>学习</a><a href={"/practice?concept="+encodeURIComponent(selected)}>应试</a>
  </nav>
 </header>
}

// A contour silhouette for each course. Its line drawing is a course identifier.
const shapes=[
 "M28 97C15 70 39 38 65 34C93 29 117 39 143 21C167 5 190 13 205 38C220 61 246 51 273 69C301 88 292 116 274 131C258 145 270 172 239 185C212 198 190 187 163 196C131 206 115 184 91 180C65 177 42 183 30 157C18 133 38 122 28 97Z",
 "M35 53C51 31 85 34 108 21C137 6 164 29 188 31C215 31 240 32 250 56C263 80 294 82 290 110C287 139 266 144 250 158C234 173 222 193 193 189C167 184 148 202 120 193C96 185 90 166 61 166C27 164 16 140 27 117C38 94 15 78 35 53Z",
 "M22 100C15 70 41 54 65 46C88 38 87 16 118 18C141 20 158 38 184 32C208 25 230 38 237 58C247 85 288 85 291 114C295 138 276 156 249 161C224 165 226 184 196 190C173 195 158 183 137 188C110 195 93 174 65 177C35 180 18 163 24 140C28 126 29 119 22 100Z",
];
function IslandArt({index}:{index:number}){
 const i=index%shapes.length,shape=shapes[i],id="island-"+index;
 return <svg className="island-art" viewBox="0 0 310 210" aria-hidden="true">
  <defs><clipPath id={id}><path d={shape}/></clipPath><radialGradient id={id+"-wash"} cx={i===1?"71%":"35%"} cy="78%" r="85%"><stop offset="0" stopColor={i===2?"#B8B9A0":"#B1BDA6"} stopOpacity=".46"/><stop offset=".72" stopColor="#C9CBB3" stopOpacity=".18"/><stop offset="1" stopColor="#E6DFCD" stopOpacity=".22"/></radialGradient></defs>
  <path d={shape} fill={"url(#"+id+"-wash)"} stroke="#9ba68a" strokeOpacity=".40" strokeWidth=".9"/>
  <g clipPath={"url(#"+id+")"} fill="none" stroke="#8f9d80" strokeOpacity=".19" strokeWidth=".7">
   {[.94,.87,.80,.73].map((scale,j)=><path key={scale} d={shape} transform={`translate(${155*(1-scale)+2*j} ${105*(1-scale)-j}) scale(${scale})`}/>)}
   <g opacity=".52" strokeWidth=".8">{[0,1,2,3,4].map(j=><path key={j} d={`M5 ${171+j*8} Q65 ${144-j*2} 129 ${166+j*5} T315 ${147+j*7}`}/>)}</g>
  </g>
  <g transform="translate(137 119)" stroke="#70846b" strokeWidth="1.05" strokeLinejoin="round" strokeLinecap="round" fill="none" opacity=".82">
   {index===3?<><path d="M4 53H120M20 45L95 12M49 34L49 53M20 45L20 53"/><path d="M37 35l-6-3 2 7M84 18l8 1-4 6"/></>:index===4?<><path d="M4 55H123M15 63V2M16 52Q53 55 116 6M36 42L98 19" /><path strokeDasharray="3 3" d="M65 33V55"/></>:index===5?<><path d="M4 51L50 63L121 31L75 18Z" opacity=".5"/><path d="M50 63V1M50 63L108 18M50 63L12 45"/></>:i===0?<><path d="M0 55H122M8 63V0M10 52C26 52 37 47 49 31S84 6 116 5"/><path strokeDasharray="3 3" opacity=".65" d="M8 21H61V55"/><circle cx="61" cy="21" r="2.8" fill="#f8f3e8"/></>:i===1?<><path d="M0 44L61 63L124 33L63 15Z" opacity=".48"/><path d="M47 46L96 18M47 46L15 57M47 46V0M47 46L109 51"/><path d="m90 19 6-1-2 6M42 6l5-6 5 6M103 46l6 5-6 4"/></>:<><path d="M0 56H122M3 54C31 54 34 45 46 22Q61 -5 76 22C88 45 91 54 119 54"/><path strokeDasharray="3 3" opacity=".6" d="M61 10V56M39 37V56M83 37V56"/></>}
  </g>
 </svg>
}
export function CourseArchipelago(){
 const last=useLastArticle();
 return <main className="course-archipelago" aria-label="知识群岛">
  <div className="archipelago-heading"><h1>知识群岛</h1><span>{courseOptions.length} 门课程</span></div>
  <div className="island-map">{courseOptions.map((n,i)=><a href={mapHref(n.id)} className="course-island" data-course-island={n.id} key={n.id} aria-label={courseFor(n.id).code+" "+n.zh+" 知识图谱"}>
   <IslandArt index={i}/><div className="island-label"><span>{courseFor(n.id).code}</span><strong>{n.zh}</strong><em lang="en">{n.title}</em></div>
  </a>)}</div>
  <a className="archipelago-resume" href={studyHref(last?.id??"function-limit")}><span>{last?"继续学习":"开始学习"} <i>·</i> {last?.zh??"函数极限"}</span><Glyph name="arrow" size={19}/></a>
 </main>
}
export function MobileStudyHome(){
 const last=useLastArticle(),n=last??findKnowledge("function-limit"),meta=courseFor(n.id),path=chain(n);
 return <main className="editorial-study-home">
  <section className="resume-lesson">
   <div className="resume-label"><span>{last?"继续学习":"开始学习"}</span><i lang="en">{last?"Resume Learning":"Start Learning"}</i></div>
   <div className="resume-line"><div><h1>{n.zh}</h1><p lang="en">{n.title}</p></div><a className="resume-action" href={studyHref(n.id)}>{last?"继续学习":"开始阅读"}<Glyph name="arrow" size={16}/></a></div>
   <p className="resume-path">{meta.code} {meta.root.zh}{path[1]&&<span> / 第 {marker(path[1])} 章 {path[1].zh}</span>}</p>
  </section>
  <section className="editorial-courses"><h2>我的课程 <i lang="en">My Courses</i></h2>
   {courseOptions.map(c=><a className="editorial-course-row" href={studyHref(c.id)} key={c.id}><span className="course-spine">{courseFor(c.id).code}</span><div><strong>{c.zh}</strong><em lang="en">{c.title}</em></div><Glyph name="arrow" size={18}/></a>)}
  </section>
 </main>
}
export function MobileStudyContents({selected,children}:{selected:string;children:ReactNode}){
 const n=findKnowledge(selected),list=childrenOf(selected),last=useLastArticle(),lastPath=last?chain(last).map(x=>x.id):[],isRoot=n.kind==="course";
 return <main className={"editorial-contents "+(isRoot?"course-index":"chapter-index")}>
  {!isRoot&&<header className="chapter-front"><div className="chapter-folio">{n.kind==="chapter"?"第 "+marker(n)+" 章":marker(n)} <i lang="en">{n.title}</i></div><h1>{n.zh}</h1><p lang="en" className="chapter-english">{n.title}</p>{n.description&&n.kind==="chapter"&&<p className="chapter-intro">{n.description}</p>}</header>}
  <nav aria-label={isRoot?"课程章节":"章节知识目录"}>
   {list.map((child,i)=>{
    const active=lastPath.includes(child.id),num=isRoot?String(i+1):marker(child);
    return <a key={child.id} href={studyHref(child.id)} className={"chapter-entry"+(active?" recent":"")} data-study-entry={child.id}><span className="chapter-number">{num}</span><div><strong>{child.zh}</strong><em lang="en">{child.title}</em>{!isRoot&&child.kind==="group"&&<small>{childrenOf(child.id).length} 个知识点</small>}{!isRoot&&isArticle(child)&&<small>{child.description}</small>}</div><Glyph name="arrow" size={17}/></a>
   })}
  </nav>
  <details className="editorial-index-notes"><summary>课程说明与知识联系 <Glyph name="plus" size={15}/></summary>{children}</details>
 </main>
}
