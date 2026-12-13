"use client";
import {useCallback,useEffect,useLayoutEffect,useMemo,useRef,useState} from "react";
import {childrenOf,findKnowledge,courseFor} from "@/lib/ink/content";
import Glyph from "./glyph";
import {dotPath,labelLines,mapLayout,nodeRadius,nodeSeed,narrowCaption,narrowMapFocusHeight,shortTitles as short,scopeTransition,type MapSnapshot,type MapView} from "./map-layout";
import ScopeMotion from "./scope-motion";
import NarrowMapCaption from "./narrow-map-caption";
import NarrowCourseMap from "./narrow-course-map";
export default function InkMap({selected,scope,noteOpen,onSelect,onScope,onAnchorChange}:{selected:string;scope:string;noteOpen:boolean;onSelect:(id:string)=>void;onScope:(id:string)=>void;onAnchorChange:(anchor:{x:number;y:number;width:number;height:number}|null)=>void}){
 const [mobile,setMobile]=useState(false);
 const [expandedChapter,setExpandedChapter]=useState<string|null>(null);
 const mapContainer=useRef<HTMLDivElement>(null);
 const [noteView,setNoteView]=useState<(MapView&{id:string})|null>(null);
 const [storedView,setView]=useState({scope,x:0,y:0,zoom:1}),[offsets,setOffsets]=useState<Record<string,number>>({}),[reduced,setReduced]=useState(false),[dragging,setDragging]=useState(false);
 const scopeViews=useRef<Record<string,MapView>>({});
 const mapView=storedView.scope===scope?storedView:{scope,...(scopeViews.current[scope]??{x:0,y:0,zoom:1})};
 const {nodes,center,width,height}=useMemo(()=>mapLayout(scope,mobile),[scope,mobile]);
 const focusedNode=mobile&&noteOpen?nodes.find(node=>node.id===selected):undefined;
 const view=focusedNode?{scope,...(noteView?.id===selected?noteView:{x:0,y:0,zoom:1})}:mapView;
 const viewportHeight=focusedNode?Math.min(narrowMapFocusHeight,height):height;
 const viewportTop=focusedNode?focusedNode.y-104:0;
 const updateView=(next:MapView)=>{
  if(focusedNode)setNoteView({...next,id:selected});
  else setView({...next,scope});
 };
 useEffect(()=>{setNoteView(null)},[noteOpen,selected]);
 const [motion,setMotion]=useState<{from:MapSnapshot;to:MapSnapshot;key:number}|null>(null),[progress,setProgress]=useState(0);
 const previous=useRef<MapSnapshot>({scope,mobile,view,selected}),motionKey=useRef(0),keyboardNavigation=useRef(false);
 const svg=useRef<SVGSVGElement>(null),offsetRef=useRef<Record<string,number>>({}),drag=useRef<{x:number;y:number;ox:number;oy:number}|null>(null);
 const root=findKnowledge(scope),children=childrenOf(scope),global=root.kind==="course";
 const split=(s:string)=>labelLines(s,mobile);
 useLayoutEffect(()=>{const q=matchMedia("(max-width: 720px)");const update=()=>setMobile(q.matches);update();q.addEventListener("change",update);return()=>q.removeEventListener("change",update)},[]);
 useEffect(()=>{const q=matchMedia("(prefers-reduced-motion: reduce)");const f=()=>setReduced(q.matches);f();q.addEventListener("change",f);return()=>q.removeEventListener("change",f)},[]);
 useEffect(()=>{setView({scope,...(scopeViews.current[scope]??{x:0,y:0,zoom:1})})},[scope]);
 useLayoutEffect(()=>{const current={scope,mobile,view,selected},old=previous.current;if(old.scope!==scope){drag.current=null;setDragging(false);if(old.mobile===mobile&&!mobile&&!reduced&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&scopeTransition(old.scope,scope)){setProgress(0);setMotion({from:old,to:current,key:++motionKey.current})}else{setMotion(null);if(keyboardNavigation.current){mapContainer.current?.querySelector<HTMLElement|SVGGElement>(`[data-node="${scope}"]`)?.focus({preventScroll:true});keyboardNavigation.current=false}}}else if(old.mobile!==mobile)setMotion(null);previous.current=current;scopeViews.current[scope]={x:mapView.x,y:mapView.y,zoom:mapView.zoom}});
 useEffect(()=>{if(!motion)return;if(reduced){setMotion(null);return}let frame=0;const start=performance.now();const tick=(now:number)=>{const p=Math.max(0,Math.min(1,(now-start)/520));setProgress(p);if(p<1)frame=requestAnimationFrame(tick);else setMotion(null)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[motion?.key,reduced]);
 useLayoutEffect(()=>{if(!motion&&keyboardNavigation.current){mapContainer.current?.querySelector<HTMLElement|SVGGElement>(`[data-node="${scope}"]`)?.focus({preventScroll:true});keyboardNavigation.current=false}},[motion?.key]);
 useEffect(()=>{
  const from=offsetRef.current;
  const rest={ [selected]:12 };
  if(reduced){
   offsetRef.current=rest;
   setOffsets(rest);
   return;
  }

  // Only nodes still lifting or settling need a position update.
  const moving=new Set([...Object.keys(from),selected]);
  const start=performance.now();
  let frame=0;
  const tick=(now:number)=>{
   const progress=Math.max(0,Math.min(1,(now-start)/260));
   const ease=1-(1-progress)**3;
   const next:Record<string,number>=progress===1?rest:{};
   if(progress<1){
    for(const id of moving){
     const initial=from[id]??0;
     const target=id===selected?12:0;
     next[id]=initial+(target-initial)*ease;
    }
    frame=requestAnimationFrame(tick);
   }
   offsetRef.current=next;
   setOffsets(next);
  };
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
 },[selected,reduced]);
 const measureAnchor=useCallback(()=>{
  if(mobile)return;
  const map=svg.current;
  const mark=map?.querySelector(".knowledge-node.selected .node-mark");
  const area=map?.closest(".atlas-area");
  if(!mark||!area||map?.getAttribute("aria-busy")==="true"){
   onAnchorChange(null);
   return;
  }
  const dot=mark.getBoundingClientRect();
  const box=area.getBoundingClientRect();
  onAnchorChange({x:dot.left+dot.width/2-box.left,y:dot.top+dot.height/2-box.top,width:box.width,height:box.height});
 },[mobile,onAnchorChange]);
 useEffect(()=>{
  if(!svg.current||typeof ResizeObserver==="undefined")return;
  const observer=new ResizeObserver(measureAnchor);
  observer.observe(svg.current);
  return()=>observer.disconnect();
 },[measureAnchor]);
 useEffect(measureAnchor,[measureAnchor,selected,scope,view,offsets,mobile,motion]);
 const zoom=(factor:number)=>{setMotion(null);updateView({...view,zoom:Math.max(.7,Math.min(2,view.zoom*factor))})};
 const point=(n:typeof nodes[number])=>({...n,y:n.y-(offsets[n.id]||0)});
 const branchPath=(p:{x:number;y:number})=>{
  const dx=p.x-center.x;
  if(mobile){
   const near=p.x+(dx>0?-7:7);
   return `M${center.x},${p.y-13} Q${center.x},${p.y-4} ${near},${p.y-4}`;
  }
  return `M${center.x},${center.y} C${center.x+dx*.55},${center.y} ${p.x-dx*.3},${p.y} ${p.x},${p.y}`;
 };
 const dependencyPath=(from:{x:number;y:number},end:{x:number;y:number})=>{
  if(mobile){
   const fromX=from.x+(from.x<center.x?4:-4),endX=end.x+(end.x<center.x?5:-5);
   const controlX=from.x===end.x?(from.x<center.x?center.x+15:center.x-15):center.x;
   return `M${fromX},${from.y+7} Q${controlX},${(from.y+end.y)/2} ${endX},${end.y+7}`;
  }
  return `M${from.x+12},${from.y} Q${(from.x+end.x)/2+55},${(from.y+end.y)/2} ${end.x+12},${end.y-10}`;
 };
 return <>
 {global&&<div ref={mobile?mapContainer:undefined} className="narrow-course-surface">
  <NarrowCourseMap course={scope} expanded={expandedChapter} onExpand={setExpandedChapter} onOpen={(id,keyboard)=>{keyboardNavigation.current=keyboard;onSelect(id)}}/>
 </div>}
 {(!mobile||!global)&&<div ref={mapContainer} className={`map-surface expanded-map ${global?"course-scope-map":""} ${mobile?"narrow-scope-map":""} ${focusedNode||view.zoom>1?"pan-viewport":""} ${dragging?"is-dragging":""} ${nodes.some(n=>n.id===selected)?"has-selection":""}`}>
 <svg ref={svg} className="knowledge-canvas" viewBox={`0 ${viewportTop} ${width} ${viewportHeight}`} preserveAspectRatio={focusedNode?"xMidYMid slice":undefined} role="group" aria-busy={!!motion} aria-label={`${root.zh}知识图谱，点击分支展开，点击知识点查看。可拖动平移。`} onPointerDown={e=>{if(!e.isPrimary||motion||(e.target as Element).closest("[data-node]"))return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,ox:view.x,oy:view.y};setDragging(true)}} onPointerMove={e=>{if(!e.isPrimary||!drag.current||!svg.current)return;const matrix=svg.current.getScreenCTM(),scale=matrix?1/matrix.a:width/svg.current.getBoundingClientRect().width;updateView({...view,x:drag.current!.ox+(e.clientX-drag.current!.x)*scale,y:drag.current!.oy+(e.clientY-drag.current!.y)*scale})}} onLostPointerCapture={()=>{drag.current=null;setDragging(false)}}>
 <defs><marker id="dependency-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1 L7 4 L1 7" fill="none" stroke="#977b56" strokeWidth="1.2"/></marker><filter id="wash-grain"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" seed="11" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="22"/><feGaussianBlur stdDeviation="5"/></filter><radialGradient id="wash-color"><stop stopColor="#8b9a7d" stopOpacity=".4"/><stop offset="1" stopColor="#cbd1bd" stopOpacity="0"/></radialGradient><linearGradient id="ink-color" x2=".6" y2="1"><stop stopColor="#7b866e"/><stop offset="1" stopColor="#52604d"/></linearGradient>
 <mask id="clear-labels"><rect x="-1500" y="-1500" width="4000" height="4000" fill="white"/>{nodes.map(n=><rect key={n.id} x={n.x-Math.max(...split(short[n.id]??n.title).map(l=>l.length))*6.2-8} y={n.y-(offsets[n.id]||0)+18} width={Math.max(...split(short[n.id]??n.title).map(l=>l.length))*12.4+16} height={split(short[n.id]??n.title).length*25+42} fill="black"/>)}{(!mobile||global)&&<rect x={center.x-85} y={center.y+21} width="170" height="69" fill="black"/>}</mask></defs>
 <g className={`map-stage ${motion?"motion-underlay":""}`} aria-hidden={motion?true:undefined} key={scope} transform={`translate(${center.x+view.x},${center.y+view.y}) scale(${view.zoom}) translate(${-center.x},${-center.y})`}>
 {!mobile&&nodes.filter(n=>n.id===selected).map(n=><ellipse key={n.id} className="selected-wash" cx={n.x} cy={n.y} rx="110" ry="75" fill="url(#wash-color)" filter="url(#wash-grain)"/>)}
 <g className="map-connections" mask={mobile?undefined:"url(#clear-labels)"}>{mobile&&nodes.length>0&&<path d={`M${center.x},${center.y+13} V${Math.max(...nodes.map(n=>point(n).y))-13}`} className="connection-base"/>}{nodes.map(n=>{const p=point(n),active=n.id===selected;return <g key={n.id} className={active?"active-branch":"quiet-branch"}><path d={branchPath(p)} className="connection-base"/>{active&&<path key={`${scope}-${selected}`} d={branchPath(p)} className="ink-reveal" pathLength="1"/>}</g>})}</g>
 <g className="dependency-lines" mask={mobile?undefined:"url(#clear-labels)"} aria-label="当前知识点的前置关系">{nodes.flatMap(to=>to.prerequisites.filter(id=>(to.id===selected||id===selected)&&nodes.some(n=>n.id===id)).map(id=>{const from=point(nodes.find(n=>n.id===id)!),end=point(to);return <path key={`${id}-${to.id}`} d={dependencyPath(from,end)} fill="none" stroke="#977b56" strokeWidth="1.2" strokeDasharray="4 6" opacity=".65" markerEnd="url(#dependency-arrow)"><title>{`${from.zh} 是 ${to.zh} 的建议前置`}</title></path>}))}</g>
 <g data-node={root.id} className="knowledge-node map-root" transform={`translate(${center.x},${center.y})`} role="button" tabIndex={motion?-1:0} aria-label={global?`查看${root.zh}`:`返回${findKnowledge(root.parent).zh}`} onClick={()=>global?onSelect(root.id):onScope(root.parent||"course")} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();keyboardNavigation.current=!global;if(global)onSelect(root.id);else onScope(root.parent||"course")}}}>{mobile?<><rect className="node-hit" x="-130" y="-22" width="260" height="44" rx="2" fill="transparent"/><NarrowMapCaption node={root} root/></>:<><circle r="32" fill="transparent"/><path d={dotPath(nodeRadius(root,true),2)} fill="url(#ink-color)"/></>}{!mobile&&<><text y="44" textAnchor="middle" className="root-title">{global?courseFor(root.id).code:courseFor(root.id).code==="MTH113"?(short[root.id]??root.title):root.zh}</text><text y="67" textAnchor="middle" className="root-zh">{global?root.zh:`${children.length} 个${root.kind==="chapter"?"知识组":"知识点"} · 返回上级`}</text></>}</g>
 {[...nodes].sort((a,b)=>(a.id===selected?1:b.id===selected?-1:0)).map(n=>{const p=point(n),active=n.id===selected,labels=split(short[n.id]??n.title),childCount=childrenOf(n.id).length;return <g key={n.id} data-node={n.id} className={`knowledge-node ${n.kind==="chapter"?"chapter-node":"detail-node"} ${active?"selected related":""}`} transform={`translate(${p.x},${p.y}) scale(${active&&!mobile?1.07:1})`} role="button" tabIndex={motion?-1:0} aria-label={`${n.title}，${n.zh}${childCount?`，${childCount} 个${n.kind==="chapter"?"知识组":"知识点"}`:""}`} aria-pressed={active} onClick={()=>onSelect(n.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();keyboardNavigation.current=childrenOf(n.id).length>0;onSelect(n.id)}}}>
 <rect className="node-hit" x={mobile?(n.x<center.x?-168:0):-143} y={mobile?-20:-27} width={mobile?168:286} height={mobile?46+(narrowCaption(n).primary.length-1)*19+(labels.length-1)*15:labels.length*25+65} rx="4" fill="transparent"/>{active&&!mobile&&<path className="ink-ring" d="M-24,-4 C-26,-23 -4,-28 15,-21 M23,-15 C31,5 19,25 -2,25 C-19,25 -27,13 -25,3" pathLength="1" fill="none"/>}
 {!mobile&&<path className="node-mark" d={dotPath(nodeRadius(n),nodeSeed(n.id))} fill="url(#ink-color)"/>}
 {mobile?<NarrowMapCaption node={n} side={n.x<center.x?"left":"right"}/>:<g className="node-caption"><text textAnchor="middle" className="atlas-node-label" y="32">{labels.map((line,j)=><tspan x="0" dy={j?25:0} key={line}>{line}</tspan>)}</text><text textAnchor="middle" className="atlas-node-zh" y={labels.length*25+33}>{n.zh}{childCount?` · ${childCount} ${n.kind==="chapter"?"组":"点"}`:""}</text></g>}
 </g>})}
 </g>{motion&&<ScopeMotion from={motion.from} to={motion.to} progress={progress}/>}</svg>
 <div className="map-tools"><button aria-label="放大图谱" onClick={()=>zoom(1.15)}><Glyph name="plus"/></button><span className="map-scale" aria-live="polite">{Math.round(view.zoom*100)}%</span><button aria-label="缩小图谱" onClick={()=>zoom(1/1.15)}><Glyph name="minus"/></button><span className="tool-divider"/><button aria-label="恢复当前图谱" onClick={()=>{setMotion(null);updateView({x:0,y:0,zoom:1})}}><Glyph name="reset"/></button></div><p className="map-hint">实线归属 / 虚线前置</p>
 </div>}
 </>
}
