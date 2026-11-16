export type ExtremumMode='broken'|'repaired'|'open';
export type MonotoneMode='oscillating'|'repaired'|'unbounded';
export function extremumScene(mode:ExtremumMode,requestedPercent:number){
 const percent=Math.min(mode==='open'?99:100,Math.max(0,Math.round(requestedPercent)));
 const p=percent/100,value=mode==='broken'&&percent===100?0:p;
 const q=mode==='repaired'?1:percent===100 ? .5 : (p+1)/2;
 return {percent,p,value,q,qValue:q,compact:mode!=='open',continuous:mode!=='broken',attained:mode==='repaired'};
}
export function monotoneTerm(mode:MonotoneMode,n:number){
 return mode==='oscillating'?(n%2===0?1:0):mode==='repaired'?1-1/n:n/4;
}
export function nestedScene(closed:boolean,requestedLayers:number){
 const layers=Math.max(1,Math.min(7,Math.round(requestedLayers)));
 return {closed,layers,finiteEnd:1/layers,changingWitness:1/(2*layers),hasCommonPoint:closed};
}
