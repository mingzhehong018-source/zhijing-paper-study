"use client";
import {useEffect,useRef,useState} from "react";
import {chapters,chapterFor,knowledge} from "@/lib/ink/content";
import Glyph from "./glyph";
const ROOT={x:278,y:324};
function dotPath(r:number,seed:number){return Array.from({length:64},(_,i)=>{const a=i*Math.PI/32,rr=r*(1+Math.sin(a*3+seed)*.045+Math.cos(a*5+seed*.7)*.025);return `${i?"L":"M"}${(Math.cos(a)*rr).toFixed(2)},${(Math.sin(a)*rr).toFixed(2)}`;}).join(" ")+" Z";}
function edgePath(a:{x:number;y:number},b:{x:number;y:number},lift=0){const dx=b.x-a.x,dy=b.y-a.y;return `M${a.x},${a.y} C${a.x+dx*.54},${a.y+dy*.03} ${a.x+dx*.39},${b.y-lift} ${b.x},${b.y-lift}`;}
export default function InkMap({selected,onSelect}:{selected:string;onSelect:(id:string)=>void}){
 const [offsets,setOffsets]=useState<Record<string,number>>({});const offsetRef=useRef<Record<string,number>>({});
 const [hover,setHover]=useState<string|null>(null),[view,setView]=useState({x:0,y:0,zoom:1}),[reduced,setReduced]=useState(false),[dragging,setDragging]=useState(false);
 const svgRef=useRef<SVGSVGElement>(null),drag=useRef<{x:number;y:number;ox:number;oy:number;moved:boolean}|null>(null);
 const focused=chapterFor(selected).id;
 useEffect(()=>{const m=matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(m.matches);update();m.addEventListener("change",update);return()=>m.removeEventListener("change",update)},[]);
 useEffect(()=>{let frame:number;const start=performance.now(),from={...offsetRef.current};const animate=(time:number)=>{const progress=reduced?1:Math.min(1,(time-start)/360),eased=1-Math.pow(1-progress,3),next:Record<string,number>={};for(const n of knowledge){const to=n.id===selected?8:0;next[n.id]=(from[n.id]||0)+(to-(from[n.id]||0))*eased;}offsetRef.current=next;setOffsets(next);if(progress<1)frame=requestAnimationFrame(animate)};frame=requestAnimationFrame(animate);return()=>cancelAnimationFrame(frame)},[selected,reduced]);
 const zoom=(factor:number)=>setView(v=>({...v,zoom:Math.max(.72,Math.min(1.8,v.zoom*factor))}));
 return <div className={`map-surface ${dragging?"is-dragging":""}`}>
  <svg ref={svgRef} className="knowledge-canvas" viewBox="0 0 920 680" role="group" aria-label="实分析知识图谱，点击节点探索。拖动平移，使用下方按钮缩放。" onPointerDown={e=>{if((e.target as Element).closest("[data-node]"))return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,ox:view.x,oy:view.y,moved:false};setDragging(true)}} onPointerMove={e=>{if(!drag.current||!svgRef.current)return;const d=drag.current,rect=svgRef.current.getBoundingClientRect(),scale=920/rect.width;const dx=(e.clientX-d.x)*scale,dy=(e.clientY-d.y)*scale;d.moved=Math.abs(dx)+Math.abs(dy)>3;setView(v=>({...v,x:d.ox+dx,y:d.oy+dy}))}} onPointerUp={()=>{drag.current=null;setDragging(false)}} onPointerCancel={()=>{drag.current=null;setDragging(false)}} onWheel={e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoom(e.deltaY>0?.94:1.06)}}}>
   <defs>
    <filter id="wash-grain" x="-50%" y="-60%" width="200%" height="220%"><feTurbulence type="fractalNoise" baseFrequency=".018 .025" numOctaves="3" seed="11" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="26" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="ink-fiber" x="-35%" y="-35%" width="170%" height="170%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="4" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale=".7" xChannelSelector="R" yChannelSelector="G"/></filter>
    <mask id="label-clearance" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><rect x="-2000" y="-2000" width="5000" height="5000" fill="white"/><rect x={ROOT.x+20} y={ROOT.y-25} width="119" height="51" fill="black"/>{chapters.map(c=><rect key={c.id} x={c.x+20} y={c.y-(offsets[c.id]||0)-30} width={c.title.length*14.5+15} height="61" fill="black"/>)}</mask>
    <radialGradient id="wash-color"><stop stopColor="#8b9a7d" stopOpacity=".65"/><stop offset=".55" stopColor="#9ba88e" stopOpacity=".32"/><stop offset="1" stopColor="#cbd1bd" stopOpacity="0"/></radialGradient>
    <linearGradient id="ink-color" x2=".6" y2="1"><stop stopColor="#6e7a62"/><stop offset=".6" stopColor="#65715a"/><stop offset="1" stopColor="#52604d"/></linearGradient>
   </defs>
   <g transform={`translate(${460+view.x},${340+view.y}) scale(${view.zoom}) translate(-460,-340)`}>
    {knowledge.filter(n=>n.id===selected).map(n=><g key={`wash-${n.id}`} className="selected-wash" aria-hidden="true" transform={`translate(${n.x},${n.y-4})`}><ellipse rx="112" ry="63" cx="-28" cy="2" fill="url(#wash-color)" filter="url(#wash-grain)"/></g>)}
    <g className="map-connections" aria-hidden="true" mask="url(#label-clearance)">{chapters.map(c=><g key={c.id} className={c.id===focused?"active-branch":"quiet-branch"}>
      <path d={edgePath(ROOT,c,offsets[c.id]||0)} className="connection-base"/>
      <path d={edgePath(ROOT,c,offsets[c.id]||0)} className="connection-fiber" strokeDasharray={`${9+c.x%13} 2 18 3 5 1`}/>
      {c.id===focused&&<path key={selected} d={edgePath(ROOT,c,offsets[c.id]||0)} className="ink-reveal" pathLength="1"/>}
      {c.children.map(n=><g key={n.id}><path d={edgePath({x:c.x,y:c.y-(offsets[c.id]||0)},n,offsets[n.id]||0)} className={`twig ${selected===n.id?"active-twig":""}`}/></g>)}
    </g>)}</g>
    <g className="course-root" transform={`translate(${ROOT.x},${ROOT.y})`} aria-hidden="true"><path d={dotPath(14,2)} fill="url(#ink-color)" filter="url(#ink-fiber)" opacity=".78"/><text x="24" y="-4" className="root-title">MTH117</text><text x="25" y="18" className="root-zh">实分析</text></g>
    {[...knowledge].sort((a,b)=>(a.id===selected?1:b.id===selected?-1:0)).map(n=>{const i=knowledge.indexOf(n),isTopic="children"in n,active=n.id===selected,rel=chapterFor(n.id).id===focused,lift=offsets[n.id]||0;return <g key={n.id} data-node={n.id} className={`knowledge-node ${isTopic?"topic-node":"concept-node"} ${active?"selected":""} ${rel?"related":""}`} transform={`translate(${n.x},${n.y-lift})`} role="button" tabIndex={0} aria-label={`${n.title}，${n.zh}`} aria-pressed={active} onClick={()=>onSelect(n.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onSelect(n.id)}}} onPointerEnter={()=>setHover(n.id)} onPointerLeave={()=>setHover(null)} onFocus={()=>setHover(n.id)} onBlur={()=>setHover(null)}>
      <circle className="node-hit" r={isTopic?26:17} fill="transparent"/>
      {active&&<path className="ink-ring" d="M-26,-4 C-25,-24 -3,-31 16,-23 M23,-16 C35,4 21,29 -2,29 C-19,28 -29,16 -27,4" pathLength="1" fill="none"/>}
      <g className="node-mark" style={{transform:`scale(${1+lift*.004})`}}><path d={dotPath(isTopic?10.8:3.8,i+4)} fill="url(#ink-color)" filter="url(#ink-fiber)"/><path d={dotPath(isTopic?9.9:3.4,i+19)} fill="#818b73" opacity=".22" transform="translate(.7,-.5)"/></g>
      {isTopic&&<g className="node-caption"><text x="26" y="-3" className="node-title">{n.title}</text><text x="27" y="24" className="node-zh">{n.zh}</text>{active&&<path d={`M27,36 h${n.zh.length*18}`} className="caption-underline"/>}</g>}
      {!isTopic&&(hover===n.id||active)&&<g className="leaf-caption"><rect x="9" y="-29" width={Math.max(110,n.title.length*8)} height="51" rx="2" fill="#f5eedf" opacity=".98"/><text x="18" y="-8" className="leaf-title">{n.title}</text><text x="18" y="10" className="leaf-zh">{n.zh}</text></g>}
     </g>})}
   </g>
  </svg>
  <div className="map-tools"><button aria-label="放大图谱" onClick={()=>zoom(1.15)}><Glyph name="plus"/></button><span className="map-scale" aria-live="polite">{Math.round(view.zoom*100)}%</span><button aria-label="缩小图谱" onClick={()=>zoom(1/1.15)}><Glyph name="minus"/></button><span className="tool-divider"/><button aria-label="恢复图谱全景" onClick={()=>setView({x:0,y:0,zoom:1})}><Glyph name="reset"/></button></div>
  <p className="map-hint">点击节点查看 · 拖动浏览</p>
 </div>
}
