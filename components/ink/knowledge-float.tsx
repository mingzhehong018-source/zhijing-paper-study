"use client";
import {useState} from "react";
import {chapterFor,findKnowledge,prerequisitesOf,nextUsesOf,relatedTo,sourceLabel,relationNames,courseFor,readingStatus} from "@/lib/ink/content";
import Glyph from "./glyph";
import {MathText} from "./math-text";
import {IntervalSketch} from "./paper-pages";
const tabs=["概览","关联","出处"];
export default function KnowledgeFloat({selected,position,onClose,onSelect}:{selected:string;position?:{left:number;top:number};onClose:()=>void;onSelect:(id:string)=>void}){
 const [tab,setTab]=useState(0),node=findKnowledge(selected),chapter=chapterFor(selected),before=prerequisitesOf(selected),after=nextUsesOf(selected),relations=relatedTo(selected);
 return <aside id="knowledge-note" className="knowledge-float" style={position} aria-label="当前知识点">
 <button className="float-close" aria-label="关闭知识卡片" onClick={onClose}><Glyph name="close" size={17}/></button>
 <header className="float-heading"><p>{chapter.zh} / {findKnowledge(node.parent).zh}</p><h2>{node.title}</h2><span>{node.zh}</span></header>
 <div className="float-tabs" role="tablist" aria-label="知识点信息">{tabs.map((t,i)=><button key={t} id={`float-tab-${i}`} role="tab" aria-selected={i===tab} aria-controls="float-content" tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>{let next=tab;if(e.key==="ArrowRight")next=(tab+1)%tabs.length;else if(e.key==="ArrowLeft")next=(tab+tabs.length-1)%tabs.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=tabs.length-1;else return;e.preventDefault();setTab(next);document.getElementById(`float-tab-${next}`)?.focus()}}>{t}</button>)}</div>
 <div id="float-content" className="float-content" role="tabpanel" aria-labelledby={`float-tab-${tab}`} tabIndex={0}>
 {tab===0?<><p className="float-description"><MathText text={node.description}/></p>{selected==="supremum"&&<IntervalSketch/>}</>:tab===1?<>
 {before.length>0&&<section><h3>建议先理解</h3>{before.map(n=><button className="float-relation" key={n.id} onClick={()=>onSelect(n.id)}><span>{n.zh}<small>{n.title}</small></span><Glyph name="arrow" size={13}/></button>)}</section>}
 {after.length>0&&<section><h3>接着会用到</h3>{after.map(n=><button className="float-relation" key={n.id} onClick={()=>onSelect(n.id)}><span>{n.zh}<small>{n.title}</small></span><Glyph name="arrow" size={13}/></button>)}</section>}
 {relations.map(r=><section key={r.node.id}><h3>{relationNames[r.type]}</h3><button className="float-relation" onClick={()=>onSelect(r.node.id)}>{r.node.zh}<Glyph name="arrow" size={13}/></button><p>{r.reason}</p></section>)}
 {!before.length&&!after.length&&!relations.length&&<p>这是基础概念，可从正文中的定义与例子开始理解。</p>}
 </>:<><p className="float-source">{courseFor(selected).noteTitle}</p><p>{sourceLabel(node)}</p><p>{courseFor(selected).code==="HS-PHY"?"内容依据课程蓝图与已交付稿整理，独立学科审阅仍在持续。":"定义、定理与证明依课程讲义整理；补充例子与拓展论证在文章末尾标注。"}</p></>}
 </div><footer><a className="primary-button" href={`/study?concept=${selected}`}>{readingStatus(node).startsWith("深度")?"阅读讲解":"阅读概览"}<Glyph name="arrow" size={16}/></a></footer>
 </aside>
}
