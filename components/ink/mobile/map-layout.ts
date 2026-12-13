import {childrenOf,findKnowledge,type Knowledge} from "@/lib/ink/content";

export type Point={x:number;y:number};
export type MapView=Point&{zoom:number};
export type Dimensions={width:number;height:number};
export type MapSnapshot={scope:string;mobile:boolean;view:MapView;selected:string;size?:Dimensions};
export type MapNode=Knowledge&Point&{side:number;anchor:Point;width:number};
export const initialView={x:0,y:0,zoom:1};
const round=(n:number)=>Math.round(n*10)/10;
const compact:Record<string,string>={
  mappings:"Functions & Cardinality",reals:"Real Numbers",sequences:"Sequences",series:"Series",
  exponential:"Exp & Log","la-eigen-theory":"Eigenvalues & Structure",
};
export const caption=(n:Knowledge)=>compact[n.id]??n.title;

export function edition(){return "C"}
// Use the same geometry for the animated transitions and the interactive map.
export function mapLayout(scope:string,mobile:boolean,size?:Dimensions,compactNote=false){
  const root=findKnowledge(scope),list=childrenOf(scope),count=list.length;
  const width=size?.width??(mobile?390:1280),available=size?.height??(mobile?650:700);
  if(compactNote){
    // The docked sheet gives the map less height. Keep sibling labels in
    // context instead of cropping a zoomed section of the main diagram.
    const leftCount=Math.ceil(count/2);
    const height=Math.max(available,Math.max(1,leftCount)*(width<325?71:61)+10);
    const center={x:width/2,y:height/2};
    const nodes:MapNode[]=list.map((node,index)=>{
      const side=index<leftCount?-1:1;
      const length=side<0?leftCount:count-leftCount;
      const row=side<0?index:index-leftCount;
      const x=center.x+side*width*.345;
      const y=center.y+(row-(length-1)/2)*Math.min(84,(height-10)/length);
      return {...node,x,y,side,width:width*.305,anchor:{x:center.x+side*width*.193,y}};
    });
    return {nodes,center,width,height,portrait:false,root:{...root,...center}};
  }
  const course=root.kind==="course",portrait=mobile||available>width*1.07;
  if(mobile){
    const small=count<=4,rows=Math.ceil(count/2);
    const step=course?(width<320?112:97):(width<320?126:111);
    const height=Math.max(available,small?410:115+rows*step);
    const center={x:width*.5,y:small?height*.15:57};
    const nodes:MapNode[]=list.map((node,i)=>{
      const row=Math.floor(i/2),single=count%2===1&&i===count-1;
      const right=(i%2===1)!==(row%2===1);
      const side=single?0:right?1:-1;
      const u=small?count===1?.5:[.30,.70,.30,.70][i]:single?.5:right?.747:.253;
      const x=width*u;
      // Offset by reading order so the eye always moves down on the return leg.
      const y=small?height*(count===1?.59:.37+i*.48/(count-1)):
        147+(height-197)*(row+(single?0:i%2*.29))/Math.max(1,rows-1+(count%2===0?.29:0));
      return {...node,x,y,side,width:width*(small?.56:single?.78:.475),anchor:{x,y}};
    });
    return {nodes,center,width,height,portrait:true,root:{...root,...center}};
  }
  const shortCourse=false;
  const gap=mobile?(course?(shortCourse?122:142):128):course?269:165;
  const rows=Math.ceil(count/2),topRows=Math.floor(rows/2);
  const minRow=mobile?(course?(shortCourse?66:73):(width<340?111:91)):106;
  const height=Math.max(available,portrait?gap+rows*minRow:rows*(course?92:110)+24);
  const step=Math.min((height-gap)/rows,mobile?(rows<=2?156:128):206);
  const margin=(height-step*rows-gap)/2;
  const center={x:width/2,y:portrait?margin+topRows*step+gap/2:height/2};
  if(portrait&&count<=2)center.y=height*.31;
  const nodes:MapNode[]=list.map((node,index)=>{
    if(portrait){
      const row=Math.floor(index/2),above=row<topRows;
      const side=(count%2===1&&index===count-1)?0:index%2===0?-1:1;
      const spread=(mobile?.271:.278)*width;
      const baseY=count<=2?height*.7:margin+step*(row+.5)+(above?0:gap);
      // Subtle staggering creates open side channels for links on phones.
      // It also keeps a single last node from sitting on a long central axis.
      const stagger=mobile&&side&&count>2?(row%2===0?side:-side)*(count<=5?17:Math.min(10,step*.09)):0;
      const lastOffset=mobile&&!side&&count>2?width*.10:0;
      const y=baseY+stagger;
      const x=center.x+side*spread+lastOffset;
      return {...node,side,x:round(x),y:round(y),width:side?width*.444:width*(mobile&&count>2?.69:.76),
        anchor:{x:round(center.x+side*(mobile?width*.054:width*.086)),y:round(side?y:y-(mobile?34:48))}};
    }
    const leftCount=Math.ceil(count/2);
    const side=index<leftCount?-1:1;
    const length=side<0?leftCount:count-leftCount;
    const row=side<0?index:index-leftCount;
    const extent=length>=4?.405:length===3?.35:.245;
    const t=length===1?0:2*row/(length-1)-1;
    const y=height*(.5+t*extent);
    const reach=width*(.239-.062*t*t);
    const x=center.x+side*reach;
    return {...node,side,x:round(x),y:round(y),width:Math.min(354,width/2-reach-20),
      anchor:{x:round(x),y:round(y)}};
  });
  return {nodes,center,width,height,portrait,root:{...root,...center}};
}

export function branchPath(from:Point,to:Point,portrait:boolean){
  const dx=to.x-from.x,dy=to.y-from.y;
  if(portrait)return `M${from.x} ${from.y} C${from.x+dx*.2} ${from.y+dy*.54} ${from.x+dx*.15} ${to.y} ${to.x} ${to.y}`;
  return `M${from.x} ${from.y} C${from.x+dx*.52} ${from.y+dy*.09} ${to.x-dx*.44} ${to.y} ${to.x} ${to.y}`;
}

export function branchStart(center:Point,node:MapNode,portrait:boolean,mobile:boolean,course:boolean){
  if(portrait)return {x:center.x+node.side*(mobile?3:10),y:center.y+Math.sign(node.y-center.y)*(course?(mobile?Math.min(75,center.y*.325):123):(mobile?51:69))};
  const distance=Math.min(center.x*(course?.287:.276),course?198:179);
  return {x:center.x+node.side*distance,y:center.y+(node.y-center.y)*.21};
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
