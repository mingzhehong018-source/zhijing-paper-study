import {dotPath} from "./map-layout";

/** Small vector ink layers stay crisp at every zoom; no per-node raster filter. */
export default function InkMark({radius:r,seed,className=""}:{radius:number;seed:number;className?:string}){
 const angle=seed*.73;
 const dry=Array.from({length:7},(_,i)=>{const a=angle+i*2.39996,d=r*(.23+(i%3)*.17);return {x:Math.cos(a)*d,y:Math.sin(a)*d,rx:r*(i%2?.045:.075),ry:r*(i%2?.12:.055),rotation:(seed+i*31)%180}});
 return <g className={`node-mark ink-mark ${className}`} aria-hidden="true">
  <path className="ink-edge" d={dotPath(r*1.13,seed+.45)} fill="currentColor" opacity=".1"/>
  <path d={dotPath(r*1.055,seed+.2)} fill="currentColor" opacity=".19"/>
  <path className="ink-body" d={dotPath(r,seed)} fill="currentColor" opacity=".8"/>
  <path d={dotPath(r*.72,seed+1.8)} transform={`translate(${Math.cos(angle)*r*.19},${Math.sin(angle)*r*.14})`} fill="currentColor" opacity=".23"/>
  <path d={dotPath(r*.4,seed+3.2)} transform={`translate(${Math.cos(angle+1)*r*.35},${Math.sin(angle+1)*r*.3})`} fill="currentColor" opacity=".18"/>
  <g className="ink-dry" fill="var(--paper)">{dry.map((p,i)=><ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} transform={`rotate(${p.rotation},${p.x},${p.y})`} opacity={i%3===0?.43:.24}/>)}</g>
 </g>;
}

export function InkBloom({radius,seed}:{radius:number;seed:number}){
 return <g className="ink-bloom" aria-hidden="true" pointerEvents="none">
  <path d={dotPath(radius*3.2,seed+2)} fill="currentColor" opacity=".06"/>
  <path d={dotPath(radius*2.5,seed+4)} fill="currentColor" opacity=".09"/>
  <path d={dotPath(radius*1.8,seed+.6)} fill="currentColor" opacity=".11"/>
 </g>;
}
