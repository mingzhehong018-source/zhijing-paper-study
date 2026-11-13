import {childrenOf} from "@/lib/ink/content";
import {dotPath,labelLines,mapLayout,nodeRadius,nodeSeed,shortTitles,type MapNode,type MapSnapshot} from "./map-layout";

const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export default function ScopeMotion({from,to,progress}:{from:MapSnapshot;to:MapSnapshot;progress:number}){
 const old=mapLayout(from.scope,from.mobile),next=mapLayout(to.scope,to.mobile),forward=next.root.parent===old.root.id,pivotId=forward?next.root.id:old.root.id;
 const project=(n:MapNode,snapshot:MapSnapshot,center:{x:number;y:number})=>({...n,x:center.x+(n.x-center.x)*snapshot.view.zoom+snapshot.view.x,y:center.y+(n.y-center.y-(n.id===snapshot.selected&&n.id!==snapshot.scope?12:0))*snapshot.view.zoom+snapshot.view.y});
 const a=project([old.root,...old.nodes].find(n=>n.id===pivotId)!,from,old.center),b=project([next.root,...next.nodes].find(n=>n.id===pivotId)!,to,next.center);
 const ease=1-(1-progress)**3,pivot={...b,x:mix(a.x,b.x,ease),y:mix(a.y,b.y,ease)};
 const oldPoint=(n:MapNode)=>{const p=project(n,from,old.center);return {...p,x:mix(p.x,forward?b.x+(p.x-a.x)*1.16:b.x,ease),y:mix(p.y,forward?b.y+(p.y-a.y)*1.16:b.y,ease)}};
 const newPoint=(n:MapNode)=>{const p=project(n,to,next.center),spread=forward?.12:.72;return {...p,x:mix(a.x+(p.x-b.x)*spread,p.x,ease),y:mix(a.y+(p.y-b.y)*spread,p.y,ease)}};
 function label(n:MapNode,root:boolean,mobile:boolean,opacity:number){const labels=labelLines(shortTitles[n.id]??n.title,mobile),count=childrenOf(n.id).length;if(root)return (!mobile||n.id==="course")&&<g opacity={opacity}><text y="44" textAnchor="middle" className="root-title">{n.id==="course"?"MTH117":n.zh}</text><text y="67" textAnchor="middle" className="root-zh">{n.id==="course"?"实分析":`${count} 个${n.kind==="chapter"?"知识组":"知识点"} · 返回上级`}</text></g>;return <g opacity={opacity}><text y="32" textAnchor="middle" className="atlas-node-label">{labels.map((line,i)=><tspan x="0" dy={i?25:0} key={line}>{line}</tspan>)}</text><text y={labels.length*25+33} textAnchor="middle" className="atlas-node-zh">{n.zh}{count?` · ${count} ${n.kind==="chapter"?"组":"点"}`:""}</text></g>}
 function mark(n:MapNode,root:boolean,snapshot:MapSnapshot,opacity:number){return <g key={n.id} transform={`translate(${n.x},${n.y}) scale(${snapshot.view.zoom})`} opacity={opacity}><path d={dotPath(nodeRadius(n,root),root?2:nodeSeed(n.id))} fill="url(#ink-color)" opacity={root?1:.85}/>{label(n,root,snapshot.mobile,1)}</g>}
 function edges(nodes:MapNode[],root:MapNode,incoming:boolean){return nodes.map((n,i)=>{const dx=n.x-root.x,reveal=incoming?clamp((progress-.12-i*.012)/.64):1;return <path key={n.id} d={`M${root.x},${root.y} C${root.x+dx*.55},${root.y} ${n.x-dx*.3},${n.y} ${n.x},${n.y}`} className="connection-base" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-reveal}/>})}
 const oldRoot=old.root.id===pivotId?pivot:oldPoint(old.root),newRoot=next.root.id===pivotId?pivot:newPoint(next.root),oldNodes=old.nodes.map(n=>n.id===pivotId?pivot:oldPoint(n)),newNodes=next.nodes.map(n=>n.id===pivotId?pivot:newPoint(n));
 return <g className="scope-motion" aria-hidden="true" pointerEvents="none" data-progress={progress.toFixed(2)}>
  <g opacity={1-clamp(progress/.65)}>{edges(oldNodes,oldRoot,false)}{[old.root,...old.nodes].filter(n=>n.id!==pivotId).map(n=>mark(oldPoint(n),n.id===old.root.id,from,1))}</g>
  <g opacity={clamp((progress-.12)/.65)}>{edges(newNodes,newRoot,true)}</g>
  {[next.root,...next.nodes].filter(n=>n.id!==pivotId).map((n,i)=>mark(newPoint(n),n.id===next.root.id,to,clamp((progress-.2-i*.012)/.5)))}
  <g transform={`translate(${pivot.x},${pivot.y})`}><ellipse rx={42+ease*22} ry={29+ease*15} fill="url(#wash-color)" opacity={Math.sin(progress*Math.PI)*.6}/><path d={dotPath(mix(nodeRadius(a,!forward)*from.view.zoom,nodeRadius(b,forward)*to.view.zoom,ease),mix(forward?nodeSeed(pivotId):2,forward?2:nodeSeed(pivotId),ease))} fill="url(#ink-color)"/><g transform={`scale(${from.view.zoom})`}>{label(a,!forward,from.mobile,1-clamp(progress/.32))}</g><g transform={`scale(${to.view.zoom})`}>{label(b,forward,to.mobile,clamp((progress-.45)/.35))}</g></g>
 </g>;
}
