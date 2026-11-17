export type Vec=[number,number];
export const dot=(a:Vec,b:Vec)=>a[0]*b[0]+a[1]*b[1];
export const add=(a:Vec,b:Vec):Vec=>[a[0]+b[0],a[1]+b[1]];
export const scale=(a:Vec,s:number):Vec=>[a[0]*s,a[1]*s];
export const normSq=(a:Vec)=>dot(a,a);
export const fixedVector:Vec=[3,2];
export function basisModel(degrees:number){const a=degrees*Math.PI/180,b1:Vec=[Math.cos(a),Math.sin(a)],b2:Vec=[-Math.sin(a),Math.cos(a)],coordinates:Vec=[dot(fixedVector,b1),dot(fixedVector,b2)];return {b1,b2,coordinates,reconstructed:add(scale(b1,coordinates[0]),scale(b2,coordinates[1]))};}
export function kernelModel(s:number){const input:Vec=[2+s,3-s];return {input,sum:5,difference:2*s-1,kernelDirection:[1,-1] as Vec};}
export function projectionModel(t:number){const target:Vec=[3,2],closest:Vec=[3,0],candidate:Vec=[t,0],residual:Vec=[0,2],difference:Vec=[3-t,0];return {target,closest,candidate,residual,distanceSq:normSq([3-t,2]),minimumSq:4,extraSq:normSq(difference)};}
export const linearVisualMath={
 basisDependent:String.raw`\operatorname{span}\{(1,0),(2,0)\}=\mathbb R\times\{0\}\ne\mathbb R^2`,
 basisRotation:String.raw`[v]_{\mathcal B_\theta}=\begin{pmatrix}3\cos\theta+2\sin\theta\\-3\sin\theta+2\cos\theta\end{pmatrix}`,
 kernelFull:String.raw`S(x,y)=(x+y,x-y),\qquad\ker S=\{(0,0)\}`,
 kernelSum:String.raw`T(x,y)=x+y,\quad (x,y)=(2,3)+s(1,-1),\quad\ker T=\operatorname{span}\{(1,-1)\}`,
 projectionDistance:String.raw`\|v-q\|^2=\underbrace{4}_{\|v-P_Uv\|^2}+\underbrace{(3-t)^2}_{\|P_Uv-q\|^2},\qquad q=(t,0)`
};
