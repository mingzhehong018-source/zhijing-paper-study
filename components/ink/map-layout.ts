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
export function mapLayout(scope:string,mobile:boolean){
 const global=findKnowledge(scope).kind==="course",children=childrenOf(scope);
 // Use the tablet's spatial layout on both devices. Only project coordinates
 // into the narrower/taller phone canvas; never replace the atlas with rows.
 const sx=mobile?660/1120:1,sy=mobile?760/700:1;
 const center={x:coordinate(560*sx),y:coordinate(330*sy)};
 const nodes:MapNode[]=children.map((n,i)=>{
  const a=(-90+i*360/children.length)*Math.PI/180,half=Math.ceil(children.length/2),j=i%half;
  const x=global?560+390*Math.cos(a):i<half?245:875;
  const y=global?330+240*Math.sin(a):half===1?330:95+j*460/(half-1);
  return {...n,x:coordinate(x*sx),y:coordinate(y*sy)};
 });
 return {root:{...findKnowledge(scope),...center},nodes,center};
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
