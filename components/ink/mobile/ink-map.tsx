"use client";
import {useEffect,useLayoutEffect,useMemo,useRef,useState} from "react";
import {childrenOf,courseFor,findKnowledge} from "@/lib/ink/content";
import {CoursePlate} from "./course-plate";
import Glyph from "../glyph";
import {branchPath,branchStart,caption,initialView,mapLayout,type MapSnapshot,type MapView,type Point} from "./map-layout";
import {Terrain} from "./terrain";
import {edition} from "./map-layout";
import ScopeMotion from "./scope-motion";
import {curvePath,estimateLabel,padBounds,routeBranches,routeRelation,type Bounds} from "./branch-routing";
import {mapZoom,useMapGestures} from "./use-map-gestures";

type Props={
  selected:string;scope:string;noteOpen:boolean;
  onSelect:(id:string)=>void;onScope:(id:string)=>void;onLocate:(id:string)=>void;
  onArticles:()=>void;articles:number;
};
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);
const clamp=(x:number,limit:number)=>Math.max(-limit,Math.min(limit,x));
function readView(scope:string):MapView {
  try{
    const saved=JSON.parse(sessionStorage.getItem("zhijing.map."+edition()+scope)??"null");
    if(saved&&[saved.x,saved.y,saved.zoom].every(Number.isFinite)&&saved.zoom>0)return saved;
  }catch{/* Storage may be unavailable for a local document. */}
  return initialView;
}

export default function InkMap({selected,scope,noteOpen,onSelect,onScope,onLocate,onArticles,articles}:Props){
  const host=useRef<HTMLDivElement>(null);
  const world=useRef<HTMLDivElement>(null);
  const [size,setSize]=useState({width:1280,height:700});
  useLayoutEffect(()=>{
    const el=host.current!;
    function measure(){setSize({width:el.clientWidth,height:el.clientHeight})}
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  const mobile=size.width<=680;
  const compactNote=noteOpen&&(mobile||size.height<395);
  const {nodes,root,portrait,center,width,height}=useMemo(()=>mapLayout(scope,mobile,size,compactNote),[scope,mobile,size,compactNote]);
  const course=root.kind==="course",code=courseFor(scope).code;
  const measureKey=[scope,width,height,compactNote].join(":");
  const [measurement,setMeasurement]=useState<{key:string;bounds:Record<string,Bounds>}|null>(null);
  // Measure the inked glyphs instead of the much larger clickable areas.
  // This keeps connecting strokes clear of bilingual text and the course plate.
  useLayoutEffect(()=>{
    if(!mobile||!world.current)return;
    const element=world.current;
    let live=true;
    function measure(){
      if(!live)return;
      const bounds:Record<string,Bounds>={};
      const box=element.getBoundingClientRect(),scale=box.width/width;
      if(!Number.isFinite(scale)||scale<=0)return;
      for(const node of [root,...nodes]){
        const button=Array.from(element.querySelectorAll<HTMLElement>("[data-node]")).find(el=>el.dataset.node===node.id);
        if(!button)continue;
        const byChild=Array.from(button.children).map(el=>{
          let boxes:DOMRect[];
          if(el instanceof SVGElement)boxes=[el.getBoundingClientRect()];
          else{
            const range=document.createRange();range.selectNodeContents(el);
            boxes=Array.from(range.getClientRects()).filter(r=>r.width>0&&r.height>0);
            if(!boxes.length)boxes=[el.getBoundingClientRect()];
          }
          return {tag:el.tagName.toLowerCase(),boxes:boxes.filter(b=>b.width>0&&b.height>0)};
        }).filter(c=>c.boxes.length);
        const children=byChild.flatMap(c=>c.boxes);
        if(!children.length)continue;
        const b=button.getBoundingClientRect(),bx=b.left+b.width/2,by=b.top+b.height/2;
        // Recover unshifted local coordinates, independent of drag/zoom.
        const boundsOf=(boxes:DOMRect[]):Bounds=>({
          left:Math.round((node.x+(Math.min(...boxes.map(c=>c.left))-bx)/scale)*10)/10,
          right:Math.round((node.x+(Math.max(...boxes.map(c=>c.right))-bx)/scale)*10)/10,
          top:Math.round((node.y+(Math.min(...boxes.map(c=>c.top))-by)/scale)*10)/10,
          bottom:Math.round((node.y+(Math.max(...boxes.map(c=>c.bottom))-by)/scale)*10)/10,
        });
        const actual=boundsOf(children);
        if(node.id===root.id){
          actual.parts=byChild.filter(c=>c.tag!=="em").map(c=>boundsOf(c.boxes));
          actual.glyphs=children.map(c=>boundsOf([c]));
        }
        bounds[node.id]=actual;
      }
      setMeasurement(old=>old?.key===measureKey&&JSON.stringify(old.bounds)===JSON.stringify(bounds)?old:{key:measureKey,bounds});
    }
    measure();
    const observer=new ResizeObserver(measure);
    element.querySelectorAll("[data-node]").forEach(el=>{observer.observe(el);Array.from(el.children).forEach(child=>observer.observe(child))});
    document.fonts?.ready.then(measure).catch(()=>{});
    return ()=>{live=false;observer.disconnect()};
  },[measureKey,mobile,nodes,root,width]);
  const anchorBounds=useMemo(()=>{
    if(!mobile)return null;
    const saved=measurement?.key===measureKey?measurement.bounds:{};
    const b:Record<string,Bounds>={};
    b[root.id]=saved[root.id]??estimateLabel(root.title,root.zh,width*(compactNote?.24:.76),root.x,root.y,true,course,compactNote);
    for(const n of nodes)b[n.id]=saved[n.id]??estimateLabel(caption(n),n.zh,n.width,n.x,n.y,false,false,compactNote);
    return b;
  },[measurement,measureKey,mobile,root,nodes,width,course,compactNote]);
  const branchCurves=useMemo(()=>anchorBounds&&compactNote?routeBranches(anchorBounds[root.id],nodes.map(n=>({id:n.id,bounds:anchorBounds[n.id],side:n.side})),{width,height}):null,[anchorBounds,root.id,nodes,width,height,compactNote]);
  const [hover,setHover]=useState("");
  const [normal,setNormal]=useState<MapView>(initialView);
  const [detail,setDetail]=useState<MapView|null>(null);
  const [motion,setMotion]=useState<{from:MapSnapshot;to:MapSnapshot;progress:number}|null>(null);
  const keyboard=useRef(false);
  const previous=useRef<MapSnapshot|null>(null);
  const selectedNode=nodes.find(n=>n.id===selected);
  const focused=noteOpen&&selectedNode;
  const origin={x:size.width/2,y:size.height/2};
  const offsetY=height/2-center.y;
  function bound(v:MapView){
    const zoom=mapZoom(v.zoom,mobile);
    const pad=Math.max(0,(height-size.height)/2);
    const reach=height*zoom*.42+pad;
    const dy=mobile&&!compactNote?offsetY*(1-zoom):0;
    return {zoom,x:clamp(v.x,width*zoom*.44),y:dy+clamp(v.y-dy,reach)};
  }
  const baseline=height>size.height?{...normal,y:normal.y+(height-size.height)/2}:normal;
  const docked=focused?{x:0,y:clamp(center.y-focused.y,Math.max(0,(height-size.height)/2)),zoom:1}:initialView;
  const view=bound(focused?(detail??docked):baseline);
  function updateView(v:MapView){
    const next=bound(v);
    if(focused)setDetail(next);
    else setNormal({...next,y:next.y-Math.max(0,(height-size.height)/2)});
  }
  function reset(){
    if(focused)setDetail(null);
    else setNormal(initialView);
  }
  const gestures=useMapGestures({scope,mobile,focusedId:focused?selected:undefined,busy:false,
    center:{x:origin.x,y:origin.y-offsetY},view,updateView});
  useLayoutEffect(()=>{
    setDetail(null);setHover("");
  },[noteOpen,selected]);
  useLayoutEffect(()=>{
    setNormal(readView(scope));
    if(keyboard.current){
      host.current?.querySelector<HTMLButtonElement>("[data-root]")?.focus({preventScroll:true});
      keyboard.current=false;
    }
  },[scope]);
  useEffect(()=>{
    if(noteOpen)return;
    const id=setTimeout(()=>{try{sessionStorage.setItem("zhijing.map."+edition()+scope,JSON.stringify(normal))}catch{}},90);
    return ()=>clearTimeout(id);
  },[scope,normal,noteOpen]);
  useLayoutEffect(()=>{
    const from=previous.current;
    if(!from||from.scope===scope||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const to={scope,selected,mobile,size,view:readView(scope)};
    let frame=0;
    const start=performance.now();
    function tick(now:number){
      const progress=Math.max(0,Math.min(1,(now-start)/330));
      setMotion(progress<1?{from:from!,to,progress}:null);
      if(progress<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[scope]);
  useLayoutEffect(()=>{previous.current={scope,mobile,view,selected,size}});
  const {x,y,zoom}=view;
  const focus={x:center.x-x/zoom,y:center.y+(offsetY-y)/zoom};
  const peek=!noteOpen&&zoom>1.56?nodes.filter(n=>childrenOf(n.id).length)
    .sort((a,b)=>distance(a,focus)-distance(b,focus))
    .find(n=>distance(n,focus)<Math.min(size.width,size.height)*.36):undefined;
  const lowerEdge=origin.y-offsetY+y+(height-center.y)*zoom;
  const moreBelow=!noteOpen&&!peek&&zoom<=1&&lowerEdge>size.height+12;
  const activeId=noteOpen?selected:hover||peek?.id||selected;
  const shiftY=(id:string)=>id===activeId&&id!==root.id?-(compactNote?2:5):0;
  const shift=(p:Point,id:string)=>({...p,y:p.y+shiftY(id)});
  const relationCurves=useMemo(()=>{
    if(!anchorBounds)return null;
    const curves:Record<string,ReturnType<typeof routeRelation>>={};
    for(const node of nodes)for(const prior of node.prerequisites){
      if(selected!==prior&&selected!==node.id)continue;
      if(!anchorBounds[prior]||prior===root.id)continue;
      curves[prior+":"+node.id]=routeRelation(anchorBounds[prior],anchorBounds[node.id],Object.entries(anchorBounds).filter(([id])=>id!==prior&&id!==node.id).map(([,b])=>b),{width,height});
    }
    return curves;
  },[anchorBounds,nodes,selected,root.id,width,height]);
  function reveal(p:Point){
    const dx=(p.x-center.x)*zoom+x,dy=(p.y-center.y)*zoom+y-offsetY;
    if(Math.abs(dx)>size.width*.37||Math.abs(dy)>size.height*.41)
      updateView({zoom,x:(center.x-p.x)*zoom,y:(center.y-p.y)*zoom+offsetY});
  }
  const transform=`translate(${center.x+x}px,${center.y+y}px) scale(${zoom}) translate(${-center.x}px,${-center.y}px)`;
  function zoomBy(factor:number){
    const next=mapZoom(zoom*factor,mobile),ratio=next/zoom;
    updateView({x:x*ratio,y:offsetY+(y-offsetY)*ratio,zoom:next});
  }
  // Give the mouse wheel a cursor anchor, leaving modified wheel events
  // to the browser for document magnification.
  const wheel=useRef<(e:WheelEvent)=>void>(()=>{});
  useLayoutEffect(()=>{
    wheel.current=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||!host.current||gestures.dragging)return;
      e.preventDefault();
      const box=host.current.getBoundingClientRect();
      const px=e.clientX-box.left-origin.x,py=e.clientY-box.top-origin.y+offsetY;
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?size.height:1);
      const next=mapZoom(zoom*Math.exp(-clamp(delta,150)*.0017),mobile);
      updateView({x:px-(px-x)*next/zoom,y:py-(py-y)*next/zoom,zoom:next});
    };
  });
  useEffect(()=>{
    const el=host.current!;
    const listener=(e:WheelEvent)=>wheel.current(e);
    el.addEventListener("wheel",listener,{passive:false});
    return ()=>el.removeEventListener("wheel",listener);
  },[]);
  const dependencies=nodes.flatMap(to=>to.prerequisites.flatMap(id=>{
    const from=nodes.find(n=>n.id===id);
    if(!from||(selected!==id&&selected!==to.id))return [];
    const a=shift(from.anchor,id),b=shift(to.anchor,to.id);
    const bend=(from.side===to.side?from.side:0)*(compactNote?15:portrait?14:45);
    const midX=(a.x+b.x)/2-bend;
    const curve=relationCurves?.[id+":"+to.id];
    return <path key={id+":"+to.id} d={curve?curvePath(curve,shiftY(id),shiftY(to.id)):`M${a.x} ${a.y} Q${midX} ${(a.y+b.y)/2+(!bend?(a.y+b.y>height?1:-1)*(compactNote?58:92):0)} ${b.x} ${b.y}`}
      fill="none" stroke="#946647" strokeDasharray="4 5" markerEnd="url(#prior)">
      <title>{`${from.zh} 是 ${to.zh} 的建议前置`}</title>
    </path>;
  }));
  const backToIslands=course&&mobile;
  const centerText=<>
    {course&&!mobile&&<CoursePlate course={code}/>}
    <span lang="en">{course?root.title:caption(root)}</span>
    <small>{root.zh}</small>
    {(backToIslands||!course)&&<em className="atlas-return">{backToIslands?"返回群岛":"返回上级"}</em>}
  </>;
  const centerStyle={left:center.x,top:center.y};
  const centerClass=`atlas-center ${course?"entire":""}`;
  return <>
    <div className={`atlas-window ${gestures.dragging?"moving":""}`} ref={host}
      role="group" aria-label={root.zh+"知识图谱，可拖动平移或双指缩放"}
      onPointerDown={gestures.onPointerDown} onPointerMove={gestures.onPointerMove}
      onPointerCancel={gestures.endPointer} onPointerUp={gestures.endPointer} onLostPointerCapture={gestures.endPointer}
      onClickCapture={e=>{if(gestures.moved.current&&e.detail>0){e.stopPropagation();e.preventDefault()}}}>
      <div ref={world} className="atlas-world" style={{width,height,top:(size.height-height)/2,transform}} data-compact={compactNote||undefined} data-format={mobile?"phone":portrait?"portrait":"wide"}>
        <div className="atlas-layer" key={scope} data-edition={mobile&&!compactNote?edition():undefined} data-branch={root.kind}>
          <svg className="atlas-branches" width={width} height={height} aria-hidden="true">
            <defs><marker id="prior" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 0 8" fill="#946647"/></marker>
             {mobile&&branchCurves&&nodes.map((n,i)=>{
              const c=branchCurves[n.id];if(!c)return null;
              return <linearGradient key={n.id} id={"quiet-branch-"+i} gradientUnits="userSpaceOnUse" x1={c.start.x} y1={c.start.y} x2={c.end.x} y2={c.end.y}>
               <stop offset="0%" stopColor="#687d60" stopOpacity="0"/>
               <stop offset="50%" stopColor="#687d60" stopOpacity=".025"/>
               <stop offset="72%" stopColor="#687d60" stopOpacity=".10"/>
               <stop offset="88%" stopColor="#687d60" stopOpacity=".44"/>
               <stop offset="100%" stopColor="#687d60" stopOpacity=".68"/>
              </linearGradient>
             })}
             {anchorBounds&&<mask id="ink-label-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
               <rect width={width} height={height} fill="white"/>
               {Object.entries(anchorBounds).flatMap(([id,b])=>(b.glyphs??[b]).map((part,i)=>{const r=padBounds(part,3);return <rect key={id+":"+i} x={r.left} y={r.top+shiftY(id)} width={r.right-r.left} height={r.bottom-r.top} rx={3} fill="black"/>}))}
             </mask>}
            </defs>
            <g mask={anchorBounds?"url(#ink-label-mask)":undefined}>
            {mobile&&!compactNote&&<Terrain nodes={nodes} width={width} active={activeId}/>}
            {nodes.map((n,i)=>{
              if(mobile&&!compactNote)return null;
              const end=shift(n.anchor,n.id);
              const start=compactNote?{x:center.x+n.side*width*.12,y:center.y}:branchStart(center,n,portrait,mobile,course);
              return <g key={n.id} className={activeId===n.id?"twig-on":""}>
                <path d={branchCurves?.[n.id]?curvePath(branchCurves[n.id],0,shiftY(n.id)):branchPath(start,end,portrait)} className="atlas-line" data-branch-to={n.id}
                  style={mobile&&branchCurves?.[n.id]?{stroke:activeId===n.id?"var(--sage)":"url(#quiet-branch-"+i+")"}:undefined}/>
                {!mobile&&<circle cx={end.x} cy={end.y} r={n.id===activeId?5:3.8} className="joint"/>}
              </g>;
            })}
            <g className="prerequisite-edges">{dependencies}</g>
            </g>
          </svg>
          {backToIslands?<a href="/" data-root="" data-node={root.id} className={centerClass}
            style={centerStyle} aria-label={root.zh+"，返回知识群岛"} title="返回知识群岛"
            onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))reveal(center)}}>{centerText}</a>:
          <button data-root="" data-node={root.id} className={centerClass}
            style={centerStyle} aria-label={course?"恢复全课图谱":root.zh+"，返回"+findKnowledge(root.parent).zh}
            onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))reveal(center)}}
            onClick={e=>{if(course)reset();else{keyboard.current=e.detail===0;onScope(root.parent)}}}>{centerText}</button>}
          {nodes.map((n,index)=>{
            const count=childrenOf(n.id).length;
            return <button key={n.id} data-node={n.id} data-side={n.side}
              className={`atlas-label ${activeId===n.id?"lit":""} ${selected===n.id?"picked":""}`}
              style={{left:n.x,top:n.y,width:n.width}} aria-pressed={selected===n.id}
              aria-label={n.title+"，"+n.zh+(count?"，"+count+(course?" 个知识组":" 个知识点"):"")}
              onPointerEnter={e=>{if(e.pointerType==="mouse"&&!gestures.dragging)setHover(n.id)}}
              onPointerDown={e=>{if(e.pointerType==="touch"&&!gestures.dragging)setHover(n.id)}}
              onPointerCancel={e=>{if(e.pointerType==="touch")setHover("")}}
              onPointerUp={e=>{if(e.pointerType==="touch")setHover("")}}
              onPointerLeave={()=>setHover("")}
              onFocus={e=>{if(e.currentTarget.matches(":focus-visible")){setHover(n.id);reveal(n)}}}
              onBlur={()=>setHover("")}
              onClick={e=>{keyboard.current=e.detail===0&&count>0;onSelect(n.id)}}>
              {mobile&&!compactNote&&root.kind==="chapter"&&count>0&&<b className="group-size">{count} 个知识点</b>}<span lang="en">{caption(n)}</span><small>{mobile&&!compactNote&&course&&<i className="chapter-no">{String(index+1).padStart(2,"0")}</i>}{n.zh}{count>0&&<em>{count} {course?"组":"点"}</em>}</small>
            </button>;
          })}
        </div>
      </div>
      {motion&&<svg className="atlas-motion" width="100%" height="100%"><ScopeMotion {...motion}/></svg>}
    </div>
    {(moreBelow||(mobile&&!noteOpen&&height>size.height+12))&&<div style={{visibility:moreBelow?"visible":"hidden"}} className="atlas-overflow" aria-hidden="true">上滑查看更多</div>}
    {peek&&<div className="atlas-peek" aria-label={peek.zh+"的下一级"}>
      <strong>{peek.zh}</strong>{childrenOf(peek.id).map(child=>
        <button key={child.id} onClick={()=>onLocate(child.id)}>{child.zh}</button>)}
    </div>}
    {noteOpen&&<button className="atlas-refit" onClick={reset} aria-label="恢复知识组视图"><Glyph name="expand" size={16}/></button>}
    <footer className="atlas-foot">
      <button className="atlas-articles" onClick={onArticles} aria-label={`深度讲解 ${articles}`}><Glyph name="book" size={19}/>全课文章 <span>{articles}</span></button>
      <span className="atlas-legend">{dependencies.length?"实线表示归属，虚线指向后续知识":"拖动探索，点击"+(course?"主题展开":root.kind==="chapter"?"知识组展开":"知识点阅读")}</span>
      <div className="atlas-zoom">
        <button aria-label="缩小图谱" onClick={()=>zoomBy(1/1.2)}><Glyph name="minus"/></button>
        <output aria-live="polite">{Math.round(zoom*100)}%</output>
        <button aria-label="放大图谱" onClick={()=>zoomBy(1.2)}><Glyph name="plus"/></button>
        <button aria-label="恢复当前图谱" title="恢复当前图谱" onClick={reset}><Glyph name="expand" size={17}/></button>
      </div>
    </footer>
  </>;
}
