"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import InkMap from "./ink-map";
import MobileInkStudio from "./mobile/ink-studio";
import {usePhone} from "./mobile/mobile-study";
import KnowledgeFloat from "./knowledge-float";
import Glyph from "./glyph";
import type {DeepLesson} from "@/lib/ink/lesson-types";
import {isFreshmanId,freshmanArticleMeta} from "@/lib/ink/freshman-curriculum";
import {isPhysicsId,physicsArticleMeta} from "@/lib/ink/physics-curriculum";
import {hasDeepLesson} from "@/lib/ink/lesson-index";
import {findKnowledge,childrenOf,courseFor,courseKnowledge,courseOptions} from "@/lib/ink/content";
import {StudyPage,PracticePage} from "./paper-pages";
import {LearningTrail} from "./learning-trail";
import {learningTrailFor,trailMapHref,trailStudyHref} from "@/lib/ink/learning-trails";
function DesktopInkStudio({initialView="map",initialConcept="course",initialRoute=false,initialReview=false,studyLesson,practiceHref}:{initialView?:"map"|"study"|"practice";initialConcept?:string;initialRoute?:boolean;initialReview?:boolean;studyLesson?:DeepLesson;practiceHref?:string}){
 const requested=findKnowledge(initialConcept);
 const showTrail=initialView==="map"&&initialRoute&&!isPhysicsId(requested.id)&&!isFreshmanId(requested.id);
 const initialTrail=showTrail?learningTrailFor(courseFor(requested.id).code):undefined;
 const initial=initialTrail&&!initialTrail.steps.some(step=>step.id===requested.id)
  ?findKnowledge(initialTrail.steps[0].id)
  :requested;
 const [selected,setSelected]=useState(initial.id),[scope,setScope]=useState(childrenOf(initial.id).length?initial.id:initial.parent),[cardOpen,setCardOpen]=useState(!childrenOf(initial.id).length),[anchor,setAnchor]=useState<{x:number;y:number;width:number;height:number}|null>(null),[searchOpen,setSearchOpen]=useState(false),[query,setQuery]=useState(""),[deepOnly,setDeepOnly]=useState(false);
 const node=findKnowledge(selected),scopeNode=findKnowledge(scope),dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null);
 const updateAnchor=useCallback((next:{x:number;y:number;width:number;height:number}|null)=>{setAnchor(previous=>previous&&next&&Math.abs(previous.x-next.x)<.5&&Math.abs(previous.y-next.y)<.5&&previous.width===next.width&&previous.height===next.height?previous:next)},[]);
 function select(id:string,locate=false){const n=findKnowledge(id),branch=childrenOf(n.id).length>0;if(n.id!==selected)setAnchor(null);setSelected(n.id);setCardOpen(!branch);if(locate)setScope(branch?n.id:n.parent);if(typeof window!=="undefined"){window.history.replaceState(null,"",`${window.location.pathname}?concept=${encodeURIComponent(n.id)}`);if(initialView!=="map")window.scrollTo(0,0)}}
 function expand(id:string){setScope(id);select(id)}
 function chooseNode(id:string){if(childrenOf(id).length)expand(id);else select(id)}
 function closeCard(){setCardOpen(false);document.querySelector<SVGGElement>(`[data-node="${selected}"]`)?.focus({preventScroll:true})}
 useEffect(()=>{if(!cardOpen||searchOpen)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setCardOpen(false);document.querySelector<SVGGElement>(`[data-node="${selected}"]`)?.focus({preventScroll:true})}};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[cardOpen,searchOpen,selected]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setSearchOpen(true)}};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[]);
 useEffect(()=>{if(searchOpen){dialog.current?.showModal();input.current?.focus()}else if(dialog.current?.open)dialog.current.close()},[searchOpen]);
 const activeCourse=courseFor(selected),local=courseKnowledge(selected),localChapters=local.filter(n=>n.kind==="chapter"),localGroups=local.filter(n=>n.kind==="group"),localConcepts=local.filter(n=>["concept","theorem","method"].includes(n.kind)&&!physicsArticleMeta.get(n.id)?.supplement&&!freshmanArticleMeta.get(n.id)?.optional),articleCount=localConcepts.filter(n=>hasDeepLesson(n.id)).length;
 const pool=deepOnly?local.filter(n=>hasDeepLesson(n.id)):local;
 const results=query.trim()?pool.filter(n=>`${n.id} ${n.title} ${n.zh} ${n.description}`.toLowerCase().includes(query.toLowerCase().trim())):deepOnly?pool:localChapters;
 const root=activeCourse.root;
 const crumbs=scopeNode.kind==="course"?[root]:scopeNode.kind==="chapter"?[root,scopeNode]:[root,findKnowledge(scopeNode.chapter),scopeNode];
 return <div className="ink-studio" data-course={activeCourse.code} data-view={initialView==="map"&&!showTrail?"atlas":undefined}><a className="skip-link" href="#main-content">跳到内容</a><header className="site-header"><a href="/" className="brand" aria-label="知径首页"><span className="brand-zh">知径</span><i/><span className="brand-en">Learning Agent</span></a><label className="course-switch"><span className="sr-only">选择课程</span><select aria-label="选择课程" value={activeCourse.root.id} onChange={e=>{window.location.href=showTrail&&!isPhysicsId(e.target.value)&&!isFreshmanId(e.target.value)?trailMapHref(e.target.value):`/?concept=${e.target.value}`}}>{courseOptions.map(c=><option key={c.id} value={c.id}>{isPhysicsId(c.id)?"高中物理":courseFor(c.id).code}</option>)}</select></label><nav aria-label="主要导航"><a className={`nav-item ${initialView==="map"?"active":""}`} aria-current={initialView==="map"?"page":undefined} href={`/?concept=${selected}`}>知识图谱</a><a className={`nav-item ${initialView==="study"?"active":""}`} aria-current={initialView==="study"?"page":undefined} href={initialRoute?trailStudyHref(selected):`/study?concept=${selected}`}>学习</a><a className={`nav-item ${initialView==="practice"?"active":""}`} aria-current={initialView==="practice"?"page":undefined} href={`/practice?concept=${selected}`}>应试</a></nav><button className="search-button" aria-label="搜索知识点" onClick={()=>{setQuery("");setDeepOnly(false);setSearchOpen(true)}}><Glyph name="search" size={22}/></button></header>
 <div id="main-content">{showTrail?<LearningTrail courseCode={activeCourse.code} rootId={root.id} selected={selected}/>:initialView==="map"?<main className="atlas-layout"><section className="atlas-area" aria-label="知识图谱" data-note-open={cardOpen||undefined}>
 <div className="course-heading"><p>{activeCourse.code} <span>{root.zh}</span></p><h1>{root.title}</h1></div>
 <div className="atlas-actions"><button className="atlas-search" aria-label="查找知识点" onClick={()=>{setQuery("");setDeepOnly(false);setSearchOpen(true)}}><Glyph name="search" size={16}/><span>查找知识点</span><kbd>⌘ / Ctrl K</kbd></button><button className="deep-collection-link" aria-label={`深度讲解 ${articleCount} / ${localConcepts.length}`} onClick={()=>{setQuery("");setDeepOnly(true);setSearchOpen(true)}}>{activeCourse.code==="MTH113"?"W1–W10 文章":articleCount===localConcepts.length?"全课文章":"深度讲解"} <span>{articleCount}</span><Glyph name="arrow" size={13}/></button></div>
 <nav className="map-breadcrumbs" aria-label="图谱层级">{crumbs.map((c,i)=><span key={c.id}>{i>0&&<span className="crumb-separator">/</span>}<button aria-current={c.id===scope?"location":undefined} onClick={()=>expand(c.id)}>{c.kind==="course"?"全课图谱":activeCourse.code==="MTH113"?c.title:c.zh}</button></span>)}{isFreshmanId(root.id)?<a className="trail-map-entry" href={`/study?concept=${root.id}`}>按章学习<Glyph name="arrow" size={13}/></a>:activeCourse.code==="HS-PHY"?<a className="trail-map-entry" href="/study?concept=hs-physics">按章学习<Glyph name="arrow" size={13}/></a>:activeCourse.code==="MTH113"?<a className="trail-map-entry" href="/study?concept=mth113">按周学习<Glyph name="arrow" size={13}/></a>:<a className="trail-map-entry" href={trailMapHref(selected)}>学习路线<Glyph name="arrow" size={13}/></a>}</nav>
 <InkMap selected={selected} scope={scope} noteOpen={cardOpen} onSelect={chooseNode} onScope={expand} onAnchorChange={updateAnchor}/>
 <p className="atlas-instruction">{scopeNode.kind==="course"?"点击主题展开，沿墨线探索知识。":scopeNode.kind==="chapter"?"点击知识组展开，或从上方返回全课。":"点击知识点，展开一张理解它的纸页。"}</p>
 {cardOpen&&<KnowledgeFloat key={selected} selected={selected} position={anchor?{left:Math.max(18,Math.min(anchor.width-352,anchor.x<anchor.width*.52?anchor.x+145:anchor.x-475)),top:Math.max(145,Math.min(anchor.height-532,anchor.y-35))}:undefined} onClose={closeCard} onSelect={id=>select(id,true)}/>}
 {!cardOpen&&hasDeepLesson(selected)&&<button className="reopen-note" onClick={()=>setCardOpen(true)}>查看 {activeCourse.code==="MTH113"?node.title:node.zh}<Glyph name="arrow" size={13}/></button>}
 </section></main>:initialView==="study"?<StudyPage selected={selected} fromTrail={initialRoute} lesson={studyLesson} practiceHref={practiceHref}/>:<PracticePage selected={selected} review={initialReview}/>}</div>
 <dialog ref={dialog} className="search-dialog" aria-labelledby="search-title" onClose={()=>setSearchOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setSearchOpen(false)}}><div className="search-dialog-top"><h2 id="search-title">查找知识点</h2><button aria-label="关闭搜索" onClick={()=>setSearchOpen(false)}><Glyph name="close"/></button></div><div className="search-field"><Glyph name="search" size={19}/><input ref={input} value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索知识点，中英文皆可" aria-label="输入知识点名称"/><kbd>Esc</kbd></div><div className="search-scope" role="group" aria-label="内容范围"><button aria-pressed={!deepOnly} onClick={()=>setDeepOnly(false)}>全部知识</button><button aria-pressed={deepOnly} onClick={()=>setDeepOnly(true)}>深度讲解 {articleCount}</button></div><div className="search-results">{results.length?results.map(n=><button key={n.id} className="search-result" onClick={()=>{if(initialView==="study"||showTrail){
   if(initialView==="study"&&n.id===selected){setSearchOpen(false);return}
   const path=showTrail?"/":"/study";
   window.location.href=`${path}?concept=${encodeURIComponent(n.id)}`;
   return
  }select(n.id,true);setSearchOpen(false)}}><span className="result-ink"/><span><strong>{n.title}</strong><small>{n.zh} / {n.kind==="chapter"?"主题":n.kind==="group"?"知识组":hasDeepLesson(n.id)?"深度讲解":"知识概览"}</small></span><Glyph name="arrow" size={16}/></button>):<p className="search-empty">{deepOnly?"当前深度讲解中没有匹配项。切换“全部知识”可搜索全课。":"没有找到这个概念。可尝试当前课程中的中英文术语。"}</p>}</div><p className="search-foot">{localChapters.length} 个主题 · {localGroups.length} 个知识组 · {localConcepts.length} 个知识点</p></dialog>
 </div>
}

export default function InkStudio(props:Parameters<typeof DesktopInkStudio>[0]&{initialLanding?:boolean}){
 const phone=usePhone();
 return phone?<MobileInkStudio {...props}/>:<DesktopInkStudio {...props}/>;
}
