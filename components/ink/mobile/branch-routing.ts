// Routes are in canvas coordinates. The text is the node: ports are placed
// on its visible bounds, rather than on an artificial vertical trunk.
import type {Point} from "./map-layout";
export type Bounds={left:number;right:number;top:number;bottom:number;parts?:Bounds[];glyphs?:Bounds[]};
type Port={point:Point;normal:Point;id:string};
type Segment={controlA:Point;controlB:Point;end:Point};
export type Curve=Segment&{start:Point;segments?:Segment[]};
type SampledCurve=Curve&{samples:Point[];portId:string};
export type BranchTarget={id:string;bounds:Bounds;side?:number};

const round=(v:number)=>Math.round(v*10)/10;
const plus=(p:Point,d:Point,scale:number):Point=>({x:p.x+d.x*scale,y:p.y+d.y*scale});
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);
const midpoint=(r:Bounds):Point=>({x:(r.left+r.right)/2,y:(r.top+r.bottom)/2});
const inside=(p:Point,r:Bounds)=>p.x>r.left&&p.x<r.right&&p.y>r.top&&p.y<r.bottom;
export const padBounds=(r:Bounds,n:number):Bounds=>({left:r.left-n,right:r.right+n,top:r.top-n,bottom:r.bottom+n});
export const rectAt=(x:number,y:number,w:number,h:number):Bounds=>({left:x-w/2,right:x+w/2,top:y-h/2,bottom:y+h/2});
export function estimateLabel(title:string,zh:string,width:number,x:number,y:number,root=false,course=false,compact=false):Bounds{
 const maxWidth=Math.max(38,width-(root?4:10));
 const zhSize=compact?15:root?15:17.5,enSize=root?(course?30:24):17.4;
 const enWidth=title.length*enSize*.48,cnWidth=zh.length*zhSize,bodyWidth=Math.min(maxWidth,Math.max(35,cnWidth,compact?0:enWidth,0));
 const cnRows=Math.max(1,Math.ceil(cnWidth/maxWidth)),enRows=Math.max(1,Math.ceil(enWidth/maxWidth));
 const h=cnRows*zhSize*1.4+(compact?0:enRows*enSize*1.08+4)+(root&&!compact?20:0);
 return rectAt(x,y,bodyWidth,h);
}
function ports(box:Bounds,source:boolean):Port[]{
 const w=box.right-box.left,h=box.bottom-box.top;
 const hor=source?[.12,.32,.5,.68,.88]:[.27,.5,.73];
 const ver=source?[.17,.38,.59,.83]:[.5];
 const result:Port[]=[];
 for(const f of hor){
  result.push({point:{x:box.left+w*f,y:box.top},normal:{x:0,y:-1},id:"top:"+f});
  result.push({point:{x:box.left+w*f,y:box.bottom},normal:{x:0,y:1},id:"bottom:"+f});
 }
 for(const f of ver){
  result.push({point:{x:box.left,y:box.top+h*f},normal:{x:-1,y:0},id:"left:"+f});
  result.push({point:{x:box.right,y:box.top+h*f},normal:{x:1,y:0},id:"right:"+f});
 }
 return result;
}
function sample(curve:Curve,steps=24):Point[]{
 const segments=curve.segments??[curve];let start=curve.start;const points=[start];
 for(const seg of segments){
  const count=segments.length===1?steps:Math.max(8,Math.min(20,Math.ceil(distance(start,seg.end)/4)));
  for(let i=1;i<=count;i++){
   const t=i/count,s=1-t,a=s*s*s,b=3*s*s*t,c=3*s*t*t,d=t*t*t;
   points.push({x:a*start.x+b*seg.controlA.x+c*seg.controlB.x+d*seg.end.x,y:a*start.y+b*seg.controlA.y+c*seg.controlB.y+d*seg.end.y});
  }
  start=seg.end;
 }
 return points;
}
// A long branch can pass the nearer text in the open corridor, turning
// outward only after the obstruction. Tangents are continuous at each join.
function corridorCurve(a:Port,b:Port,obstacles:Bounds[],center:Point,section?:{side:number;vertical:number;near:boolean}):Curve[]{
 if(!section||!section.side||!section.vertical||section.near)return [];
 const sy=section.vertical,sx=section.side;
 const blocking=obstacles.filter(r=>sx*(midpoint(r).x-center.x)>8&&sy*(midpoint(r).y-a.point.y)>3&&sy*(b.point.y-midpoint(r).y)>10);
 if(!blocking.length)return [];
 const before=sy>0?Math.min(...blocking.map(r=>r.top))-10:Math.max(...blocking.map(r=>r.bottom))+10;
 const after=sy>0?Math.max(...blocking.map(r=>r.bottom))+10:Math.min(...blocking.map(r=>r.top))-10;
 if(sy*(before-a.point.y)<10||sy*(b.point.y-after)<10)return [];
 const boundary=sx>0?Math.min(...blocking.map(r=>r.left)):Math.max(...blocking.map(r=>r.right));
 return [8,12,17,22].map(gap=>{
  const x=boundary-sx*gap,p1={x,y:before},p2={x,y:after},v={x:0,y:sy};
  const l1=Math.min(33,distance(a.point,p1)*.34),l2=distance(p1,p2)*.34,l3=Math.min(50,distance(p2,b.point)*.38);
  const segments:Segment[]=[
   {controlA:plus(a.point,a.normal,l1),controlB:plus(p1,v,-l1),end:p1},
   {controlA:plus(p1,v,l2),controlB:plus(p2,v,-l2),end:p2},
   {controlA:plus(p2,v,l3),controlB:plus(b.point,b.normal,l3),end:b.point}
  ];
  return {start:a.point,controlA:segments[0].controlA,controlB:segments[2].controlB,end:b.point,segments};
 });
}
function direction(a:Point,b:Point):Point{
 const length=distance(a,b)||1;return {x:(b.x-a.x)/length,y:(b.y-a.y)/length};
}
function cross(a:Point,b:Point,c:Point){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);}
function intersect(a:Point,b:Point,c:Point,d:Point){
 return cross(a,b,c)*cross(a,b,d)<-0.0001&&cross(c,d,a)*cross(c,d,b)<-0.0001;
}
function crosses(a:Point[],b:Point[]){
 for(let i=1;i<a.length;i++)for(let j=1;j<b.length;j++)
  if(intersect(a[i-1],a[i],b[j-1],b[j])) return true;
 return false;
}
function selectCurve(from:Bounds,to:Bounds,obstacles:Bounds[],viewport:{width:number;height:number},used:Map<string,number>,previous:SampledCurve[],section?:{side:number;vertical:number;near:boolean}):SampledCurve{
 // Leave a clear gap around each title. Different sides and offsets are
 // evaluated, so distant nodes can use the center corridor while nearby
 // nodes can connect to a corner or the side of the topic.
 const center=midpoint(from);
 const broadStarts=ports(padBounds(from,6),true);
 const topPart=from.parts?.reduce((best,p)=>p.top<best.top?p:best,from.parts[0]);
 const allStarts=from.parts?.length?[
  ...broadStarts.filter(p=>p.normal.y===1),
  ...ports(padBounds(topPart??from,6),true).filter(p=>p.normal.y===-1),
  ...from.parts.flatMap((part,i)=>ports(padBounds(part,6),true).filter(p=>p.normal.x!==0).map(p=>({...p,id:"part:"+i+":"+p.id}))),
 ]:broadStarts;
 const allEnds=ports(padBounds(to,5),false);
 const naturalEnds=section?allEnds.filter(p=>(section.vertical===0||p.normal.y!==section.vertical)&&(section.side===0||p.normal.x!==section.side)):allEnds;
 const centerEnd=section?.side===0&&section.vertical!==0?naturalEnds.filter(p=>p.normal.y===-section.vertical&&p.id.endsWith(":0.5")):[];
 const ends=centerEnd.length?centerEnd:naturalEnds.length?naturalEnds:allEnds;
 const preferred=section?allStarts.filter(p=>
  (section.side===0?Math.abs(p.point.x-center.x)<(from.right-from.left)*.3:section.side*(p.point.x-center.x)>4)&&
  (section.vertical===0||section.vertical*(p.point.y-center.y)>=-1)):allStarts;
 const starts=preferred.length?preferred:allStarts;
 const blockers=[...(from.glyphs??[from]).map(r=>padBounds(r,1)),padBounds(to,1),...obstacles.map(r=>padBounds(r,4))];
 let best:SampledCurve|undefined,score=Infinity;
 for(const a of starts)for(const b of ends){
  const d=distance(a.point,b.point),v=direction(a.point,b.point);
  const alignment=(1-(a.normal.x*v.x+a.normal.y*v.y))*12+(1+(b.normal.x*v.x+b.normal.y*v.y))*11;
  const spread=(used.get(a.id)||0)*450;
  // Keep left and right target branches attached on their own side.
  // Nearby neighbors favor corner/side ports; remote ones receive room
  // near the center to pass between the paired labels.
  const sidePort=section?.near&&section.side!==0&&a.normal.x===section.side;
  const titleBias=sidePort&&(from.bottom-from.top)>105&&section?.vertical===1&&a.point.y-center.y>(from.bottom-from.top)*.26?65:0;
  const sideBias=sidePort?-85+titleBias:0;
  const centerBias=section?.side===0?Math.abs(a.point.x-center.x)*1.25:0;
  const bias=sideBias+centerBias;
  if(d+alignment+spread+bias>=score)continue;
  const candidates:Curve[]=[.24,.34,.46,.65].map(ratio=>{
   const control=Math.max(8,Math.min(125,d*ratio));
   return {start:a.point,controlA:plus(a.point,a.normal,control),controlB:plus(b.point,b.normal,control),end:b.point};
  });
  candidates.push(...corridorCurve(a,b,obstacles,center,section));
  for(const candidate of candidates){
   const points=sample(candidate);
   let n=0,length=0;
   for(let i=1;i<points.length;i++){
    const p=points[i];
    length+=distance(points[i-1],p);
    // Penalise lines behind any label or outside the canvas. Crossing a
    // label matters far more than a slightly longer graceful arc.
    n+=blockers.some(r=>inside(p,r))?1:0;
    if(p.x<3||p.x>viewport.width-3||p.y<3||p.y>viewport.height-3)n++;
    if(section&&section.side!==0&&section.side*(p.x-center.x)<-5)n+=.4;
    if(section&&section.vertical!==0&&section.vertical*(p.y-center.y)<-5)n+=.4;
   }
   const cost=length+alignment+spread+bias+n*900+(candidate.segments?10:0);
   if(cost>=score)continue;
   const crossing=previous.reduce((value,prior)=>value+(crosses(points,prior.samples)?1800:0),0);
   if(cost+crossing<score){score=cost+crossing;best={...candidate,samples:points,portId:a.id}}
  }
 }
 if(best)return best;
 const a=starts[0],b=ends[0];const curve={start:a.point,controlA:a.point,controlB:b.point,end:b.point};
 return {...curve,samples:sample(curve),portId:a.id};
}

export function routeBranches(root:Bounds,targets:BranchTarget[],viewport:{width:number;height:number}):Record<string,Curve>{
 const previous:SampledCurve[]=[],used=new Map<string,number>(),out:Record<string,Curve>={};
 // Protect the open corridors to the farthest nodes first.
 const ordered=[...targets].sort((a,b)=>distance(midpoint(root),midpoint(b.bounds))-distance(midpoint(root),midpoint(a.bounds)));
 const center=midpoint(root),sectors=targets.map(n=>{
  const pt=midpoint(n.bounds);
  return {id:n.id,side:n.side===0?0:Math.abs(pt.x-center.x)<18?0:Math.sign(pt.x-center.x),
    vertical:Math.abs(pt.y-center.y)<(root.bottom-root.top)*.23?0:Math.sign(pt.y-center.y),
    distance:distance(pt,center)};
 });
 for(const target of ordered){
  const section=sectors.find(s=>s.id===target.id)!;
  const inSector=sectors.filter(s=>s.side===section.side&&s.vertical===section.vertical);
  const near=inSector.length===1||section.distance<=Math.min(...inSector.map(s=>s.distance))+.1;
  const obstacles=targets.filter(n=>n.id!==target.id).map(n=>n.bounds);
  const curve=selectCurve(root,target.bounds,obstacles,viewport,used,previous,{side:section.side,vertical:section.vertical,near});
  out[target.id]=curve;previous.push(curve);used.set(curve.portId,(used.get(curve.portId)||0)+1);
 }
 return out;
}

export function routeRelation(from:Bounds,to:Bounds,obstacles:Bounds[],viewport:{width:number;height:number}):Curve{
 return selectCurve(from,to,obstacles,viewport,new Map(),[]);
}

export function curvePath(curve:Curve,fromShift=0,toShift=0){
 const f=(p:Point,y=0)=>round(p.x)+" "+round(p.y+y);
 if(curve.segments)return "M"+f(curve.start,fromShift)+curve.segments.map((s,i)=>" C"+f(s.controlA,i===0?fromShift:0)+" "+f(s.controlB,i===curve.segments!.length-1?toShift:0)+" "+f(s.end,i===curve.segments!.length-1?toShift:0)).join("");
 return "M"+f(curve.start,fromShift)+" C"+f(curve.controlA,fromShift)+" "+f(curve.controlB,toShift)+" "+f(curve.end,toShift);
}
