import type {MapNode} from "./map-layout";

// A reading-order guide, distinct from the directed prerequisite edges.
export function Terrain({nodes,width:w,active}:{nodes:MapNode[],width:number,active:string}){
 return <g fill="none" stroke="var(--sage)" strokeLinecap="round" strokeWidth="1">
 {nodes.slice(1).map((n,i)=>{
   const p=nodes[i],dy=n.y-p.y,dx=n.x-p.x;
   const outer=Math.abs(dx)<w*.13;
   const bend=(p.x<w*.5?-1:1)*Math.min(w*.245,dy*.87);
   const on=n.id===active||p.id===active;
   const d=outer?
     `M${p.x} ${p.y} C${p.x+bend} ${p.y} ${n.x+bend} ${n.y} ${n.x} ${n.y}`:
     `M${p.x} ${p.y} C${p.x+dx*.6} ${p.y} ${n.x-dx*.6} ${n.y} ${n.x} ${n.y}`;
   return <path key={n.id} d={d} opacity={on?.72:.38}/>;
 })}
 </g>
}
