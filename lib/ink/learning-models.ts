export type TailKind = "reciprocal" | "zigzag";
export function sequenceValue(n:number,kind:TailKind){return (kind==="zigzag"&&n%2===1?2:1)/n;}
// Within each parity the terms decrease. Thus these two indices attain the
// maximum of the infinite tail. Integer comparisons retain strict boundaries.
export function assessTail(epsilonHundredths:number,start:number,kind:TailKind){
 const bad=[start,start+1].find(n=>(kind==="zigzag"&&n%2===1?200:100)>=epsilonHundredths*n);
 return {valid:bad===undefined,firstBad:bad,sufficientStart:Math.floor((kind==="zigzag"?200:100)/epsilonHundredths)+1};
}
export function intervalWitness(b:number,corrected:boolean){
 const c=corrected?Math.max(b,0):b,a=(c+1)/2;
 return {c,a,inside:a>0&&a<1,exceeds:a>b};
}
export const learningMath={
 alternatingSequence:String.raw`a_n=\begin{cases}2/n,&n\text{ odd},\\1/n,&n\text{ even}.\end{cases}`,
};
