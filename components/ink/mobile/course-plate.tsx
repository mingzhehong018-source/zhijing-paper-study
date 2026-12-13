import {memo} from "react";

// Printed cross-sections. Each strip occludes the strip behind it, so the
// ridges remain crisp at any map scale without canvas textures or filters.
function plate(course:string){
  const linear=course==="MTH107", stats=course==="MTH113";
  const rows=linear?18:46, cols=linear?12:64;
  const point=(i:number,j:number)=>{
    const u=2*i/cols-1,v=2*j/rows-1;
    const x=180+128*u-48*v;
    const peak=(a:number,b:number,s:number,t:number)=>Math.exp(-(((u-a)/s)**2+((v-b)/t)**2));
    const z=stats?112*peak(.02,.02,.54,.54)
      :linear?35*u-26*u*v+17*v
      :88*peak(-.25,-.25,.48,.62)+62*peak(.48,.28,.38,.64)-20*peak(.02,.07,.28,.62)
        +10*Math.sin(u*5-v*3)*(1-u*u);
    return x.toFixed(2)+" "+((linear?82:112)+v*28+u*10-z).toFixed(2);
  };
  const strip=(j:number)=>Array.from({length:cols+1},(_,i)=>point(i,j));
  return Array.from({length:rows},(_,j)=>{
    const back=strip(j),front=strip(j+1);
    return {
      face:"M"+back.join("L")+"L"+[...front].reverse().join("L")+"Z",
      seams:front.map((p,i)=>i%(linear?1:2)===0?"M"+back[i]+"L"+p:"").join(""),
      ridge:"M"+front.join("L"),
    };
  });
}
const plates=new Map<string,ReturnType<typeof plate>>();
export const CoursePlate=memo(function CoursePlate({course}:{course:string}){
  let strips=plates.get(course);
  if(!strips){strips=plate(course);plates.set(course,strips)}
  return <svg viewBox="0 0 360 160" className="course-plate" aria-hidden="true">
    {strips.map(({face,seams,ridge},i)=><g key={i}>
      <path d={face} fill="var(--page)"/>
      <path d={seams} stroke="currentColor" strokeWidth=".72" opacity=".68"/>
      <path d={ridge} fill="none" stroke="currentColor" strokeWidth={i%5===0?1.06:.78}/>
    </g>)}
  </svg>
});

export function BookMark(){
  return <svg className="folio" aria-hidden="true" viewBox="0 0 40 36" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round">
    {[0,1,2].map(i=><path key={i} d={`M20 31 Q12 25 ${2+i*3} ${26-i*3} V${9-i*3} Q14 ${9-i*2} 20 16 Q26 ${9-i*2} ${38-i*3} ${9-i*3} V${26-i*3} Q28 25 20 31Z`}/>)}
    <path d="M20 16V31"/>
  </svg>
}
