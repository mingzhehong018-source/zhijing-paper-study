import {childrenOf,findKnowledge,type Knowledge} from "@/lib/ink/content";

export const shortTitles:Record<string,string>={"la-inner-products":"Inner Products","la-eigen-theory":"Eigen-theory",mappings:"Functions & Size",continuous:"Continuous Functions",exponential:"Exp & Log",foundations:"Logic & Sets",reals:"Real Numbers",sequences:"Sequences",series:"Series",limits:"Limits & Continuity",topology:"Topology of ℝ"};
export type MapView={x:number;y:number;zoom:number};
export type MapNode=Knowledge&{x:number;y:number};
export type MapSnapshot={scope:string;mobile:boolean;view:MapView;selected:string};
// Stable SVG serialization avoids tiny server/browser trig differences during hydration.
const coordinate=(value:number)=>Number(value.toFixed(4));
export const dotPath=(r:number,seed:number)=>Array.from({length:64},(_,i)=>{const a=i*Math.PI/32,rr=r*(1+Math.sin(a*3+seed)*.045+Math.cos(a*5+seed*.7)*.025);return `${i?"L":"M"}${coordinate(Math.cos(a)*rr)},${coordinate(Math.sin(a)*rr)}`}).join(" ")+" Z";
export const nodeSeed=(id:string)=>Array.from(id).reduce((n,c)=>n+c.charCodeAt(0),0)%97;
export function labelLines(text:string,mobile:boolean){const out:string[]=[];for(const word of text.split(" ")){if(!out.length||out[out.length-1].length+word.length>(mobile?19:26))out.push(word);else out[out.length-1]+=" "+word;}return out;}
export function nodeRadius(n:Knowledge,root=false){const count=childrenOf(n.id).length;return root?(n.kind==="course"?21:16):n.kind==="chapter"?12+Math.sqrt(count)*1.8:n.kind==="group"?8+Math.sqrt(count)*1.5:6.5;}
export const narrowMapWidth=400;
export const narrowMapFocusHeight=270;

export function narrowCaption(node:Knowledge){
 const title=Array.from(node.zh);
 return {
  primary:title.length<=9?[node.zh]:[title.slice(0,7).join(""),title.slice(7).join("")],
  secondary:labelLines(shortTitles[node.id]??node.title,true),
 };
}

export function mapLayout(scope:string,mobile:boolean){
 const root=findKnowledge(scope),children=childrenOf(scope),global=root.kind==="course";
 if(mobile&&!global){
  const center={x:narrowMapWidth/2,y:35};
  const gap=96;
  const nodes=children.map((node,index)=>({
   ...node,
   x:index%2?226:174,
   y:105+Math.floor(index/2)*gap+(index%2?24:0),
  }));
  const height=Math.max(285,...nodes.map(node=>node.y+105));
  return {root:{...root,...center},nodes,center,width:narrowMapWidth,height};
 }
 if(mobile){
  const hasTopNode=children.length%2===1;
  const pairs=Math.floor(children.length/2);
  const top=pairs===1?157:hasTopNode?118:62;
  const gap=94;
  const height=Math.max(310,top+Math.max(0,pairs-1)*gap+103);
  const center={x:narrowMapWidth/2,y:pairs?top+((pairs-1)*gap)/2-(pairs===1?34:8):178};
  const nodes=children.map((node,index)=>{
   if(hasTopNode&&index===0)return {...node,x:center.x,y:33};
   const branch=index-Number(hasTopNode);
   const right=branch<pairs;
   const row=right?branch:2*pairs-1-branch;
   const spread=88+20*Math.sin(((row+1)/(pairs+1))*Math.PI);
   return {...node,x:coordinate(center.x+(right?spread:-spread)),y:top+row*gap+(right?-8:8)};
  });
  return {root:{...root,...center},nodes,center,width:narrowMapWidth,height};
 }
 const center={x:560,y:330},half=Math.ceil(children.length/2);
 const nodes=children.map((node,index)=>{
  const angle=(-90+index*360/children.length)*Math.PI/180;
  const physicsOverview=scope==="hs-physics";
  // Twelve physics branches need more vertical separation than the nine-theme ellipse.
  const x=global&&!physicsOverview?center.x+390*Math.cos(angle):index<half?245:875;
  const y=global&&!physicsOverview?center.y+240*Math.sin(angle):half===1?330:physicsOverview?65+(index%half)*560/(half-1):95+(index%half)*460/(half-1);
  return {...node,x:coordinate(x),y:coordinate(y)};
 });
 return {root:{...root,...center},nodes,center,width:1120,height:700};
}
export type ScopeTransition={kind:"in"|"out"|"across";fromPivot:string;toPivot:string};
export function scopeTransition(from:string,to:string):ScopeTransition|null{
 if(from===to||findKnowledge(from).id!==from||findKnowledge(to).id!==to||!childrenOf(from).length||!childrenOf(to).length)return null;
 // A breadcrumb/search can skip a level. Anchor to the visible branch on that path.
 function branchToward(ancestor:string,descendant:string){let n=findKnowledge(descendant);while(n.parent){if(n.parent===ancestor)return n.id;n=findKnowledge(n.parent)}return null;}
 const inward=branchToward(from,to);if(inward)return {kind:"in",fromPivot:inward,toPivot:to};
 const outward=branchToward(to,from);if(outward)return {kind:"out",fromPivot:from,toPivot:outward};
 // Cross-branch search/relations dissolve around the two scope centres.
 return {kind:"across",fromPivot:from,toPivot:to};
}
