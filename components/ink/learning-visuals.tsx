"use client";
import {useState} from "react";
import {Formula} from "./math-text";
import {assessTail,sequenceValue,intervalWitness,type TailKind} from "@/lib/ink/learning-models";
const num=(v:number)=>v===0?"0":Number(v.toPrecision(4)).toString();
export default function LearningVisual({kind}:{kind:"sequence-tail"|"series-sums"|"sup-witness"}){
 const [error,setError]=useState(20),[start,setStart]=useState(6),[tail,setTail]=useState<TailKind>("reciprocal"),[terms,setTerms]=useState(12),[series,setSeries]=useState<"geometric"|"harmonic">("geometric"),[bound,setBound]=useState(-3),[corrected,setCorrected]=useState(false);
 if(kind==="sup-witness"){
  const w=intervalWitness(bound,corrected),x=(v:number)=>35+(v+3)*100,works=w.inside&&w.exceeds;
  return <figure className="concept-figure learning-visual"><figcaption>A witness must belong to the set · 构造要同时满足两个要求</figcaption>
   <p className="visual-prompt">先取 b=-3，观察直接取中点会发生什么，再试“修正左边界”。</p>
   <div className="visual-switch" role="group" aria-label="选择见证构造"><button aria-pressed={!corrected} onClick={()=>setCorrected(false)}>直接取中点</button><button aria-pressed={corrected} onClick={()=>setCorrected(true)}>修正左边界</button></div>
   <svg viewBox="0 0 510 150" role="img" aria-label={`候选b=${num(bound)}，构造a=${num(w.a)}，${works?"属于(0,1)且超过b":"不属于(0,1)，见证失败"}`}>
    <path d="M25 85H495" stroke="#a7a18b"/><path d={`M${x(0)} 85H${x(1)}`} stroke="#8c9d7d" strokeWidth="7" opacity=".45"/>
    {[0,1].map(v=><g key={v}><circle cx={x(v)} cy="85" r="4" fill="#f6f0e4" stroke="#6e8062"/><text x={x(v)} y="119" textAnchor="middle">{v}</text></g>)}
    <path d={`M${x(bound)} 46V92`} stroke="#9b8060" strokeDasharray="3 4"/><text x={x(bound)} y="33" textAnchor="middle">b={num(bound)}</text>
    <circle cx={x(w.a)} cy="85" r="5" fill={works?"#617756":"#aa6048"}/><text x={x(w.a)} y="62" textAnchor="middle">a={num(w.a)}</text>
   </svg>
   <label className="visual-range">候选 b<input type="range" min="-3" max=".9" step=".1" value={bound} onChange={e=>setBound(Number(e.target.value))}/><output>{num(bound)}</output></label>
   <Formula display tex={corrected?"c=\\max\\{b,0\\},\\quad a=(c+1)/2":"a=(b+1)/2"}/>
   <p className="visual-explanation" role="status">{works?`a=${num(w.a)} 属于(0,1)，且超过 b=${num(bound)}，这个见证有效。`:`a=${num(w.a)} 虽然超过 b，却不属于(0,1)，因此不能用它否定 b 是上界。`}</p>
   <p className="visual-scope">当 b≤−1 时，直接中点不在开区间内。修正方法对所有 b&lt;1 都有效；下方证明用不等式验证这一点。</p>
  </figure>;
 }
 if(kind==="sequence-tail"){
  const epsilon=error/100,state=assessTail(error,start,tail),zig=tail==="zigzag";
  const px=(n:number)=>40+(n-1)*7.45,py=(v:number)=>185-v*70;
  return <figure className="concept-figure learning-visual"><figcaption>An entire tail · 进入一次，是否就一直留在里面？</figcaption>
   <p className="visual-prompt">保持 ε=0.20、N=6，切换数列。第6项仍然合格，后面的项呢？</p>
   <div className="visual-switch" role="group" aria-label="选择数列"><button aria-pressed={!zig} onClick={()=>setTail("reciprocal")}>aₙ = 1/n</button><button aria-pressed={zig} onClick={()=>setTail("zigzag")}>奇数项加倍</button></div>
   {zig&&<Formula display tex="a_n=\\begin{cases}2/n,&n\\text{ odd},\\\\1/n,&n\\text{ even}.\\end{cases}"/>}
   <svg viewBox="0 0 510 236" role="img" aria-label={`${zig?"奇数项加倍":"1/n"}数列，误差${epsilon}，起点${start}，${state.valid?"整个尾部满足要求":`第${state.firstBad}项使该尾部失败`}`}>
    <rect x="28" y={py(epsilon)} width="462" height={epsilon*140} fill="#8a9c7b" opacity=".14"/>
    <path d={`M28 ${py(epsilon)}H490 M28 ${py(-epsilon)}H490`} stroke="#829174" strokeDasharray="4 4"/>
    <path d="M28 185H490 M40 30V220" stroke="#9c9b89" fill="none"/>
    <text x="483" y={py(epsilon)-7} textAnchor="end">+ε</text><text x="483" y={py(-epsilon)+14} textAnchor="end">−ε</text><text x="20" y="189">0</text>
    <path d={`M${px(start)} 30V220`} stroke="#97734b" strokeDasharray="3 4"/><text x={px(start)} y="21" textAnchor="middle">N={start}</text>
    {Array.from({length:60},(_,i)=>{const n=i+1;return <g key={n}><circle cx={px(n)} cy={py(sequenceValue(n,tail))} r={n===state.firstBad?4:n>=start?2.7:1.8} fill={n<start?"#a4a394":(zig&&n%2===1?200:100)<error*n?"#64785a":"#ac6549"}/>{[1,20,40,60].includes(n)&&<text x={px(n)} y="234" textAnchor="middle">{n}</text>}</g>})}
   </svg>
   <label className="visual-range">误差 ε<input type="range" min="5" max="30" step="1" aria-valuetext={epsilon.toFixed(2)} value={error} onChange={e=>setError(Number(e.target.value))}/><output>{epsilon.toFixed(2)}</output></label>
   <label className="visual-range">起点 N<input type="range" min="1" max="60" step="1" value={start} onChange={e=>setStart(Number(e.target.value))}/><output>{start}</output></label>
   <p className="visual-explanation" role="status">{state.valid?`这个 N 有效：${zig?"奇、偶两类后续项各自递减，分别检查起点后的首个奇数项与偶数项，都小于 ε。":"1/N < ε，且后续项更小，因而整个尾部都满足。"}`:`这个 N 失败：第${state.firstBad}项约为${num(sequenceValue(state.firstBad!,tail))}，误差不小于${epsilon.toFixed(2)}。${state.firstBad!==start?"第N项合格，仍不足以保证整个尾部。":""}`}</p>
   <Formula display tex={zig?"|a_n|\\le2/n,\\quad n\\ge N>2/\\varepsilon\\Longrightarrow |a_n|<\\varepsilon":"n\\ge N>1/\\varepsilon\\Longrightarrow 1/n\\le1/N<\\varepsilon"}/>
   <p className="visual-scope">显示前60项。有效性由整段尾部的解析估计判断，并非只检查屏幕上的点。公式给出充分的 N，不保证最小。</p>
  </figure>;
 }
 const geo=series==="geometric",values=Array.from({length:terms},(_,i)=>geo?2**(-(i+1)):1/(i+1)),sums=values.map((_,i)=>values.slice(0,i+1).reduce((a,b)=>a+b,0)),last=sums[terms-1],previous=terms===1?0:sums[terms-2],increment=values[terms-1];
 const px=(i:number)=>44+i*444/29,top=(v:number)=>94-v*64,bottom=(v:number)=>260-v*32,lastX=px(terms-1);
 return <figure className="concept-figure learning-visual"><figcaption>Terms & partial sums · 同一笔增量，在两幅图中对应</figcaption>
  <p className="visual-prompt">移动 n：上图高亮第 n 项，下图高亮累计量最后增加的一段。</p>
  <div className="visual-switch" role="group" aria-label="选择级数"><button aria-pressed={geo} onClick={()=>setSeries("geometric")}>aₙ = 2⁻ⁿ</button><button aria-pressed={!geo} onClick={()=>setSeries("harmonic")}>aₙ = 1/n</button></div>
  <svg viewBox="0 0 510 292" role="img" aria-label={`${geo?"几何":"调和"}级数，a${terms}约为${num(increment)}，s${terms-1}约为${num(previous)}，s${terms}约为${num(last)}。上下图纵轴刻度不同。`}>
   <text x="30" y="19">aₙ · 单项（纵轴 0–1）</text><path d="M30 94H494" stroke="#aaa590"/>
   <text x="30" y="119">sₙ · 前 n 项累计（纵轴 0–4）</text><path d="M30 260H494" stroke="#aaa590"/>
   <path d="M30 228H494" stroke="#a1957a" strokeDasharray="4 4"/><text x="483" y="221" textAnchor="end">1</text>
   {[0,1].map(v=><text key={v} x="15" y={top(v)+4}>{v}</text>)}{[0,4].map(v=><text key={v} x="15" y={bottom(v)+4}>{v}</text>)}
   <polyline points={sums.map((v,i)=>`${px(i)},${bottom(v)}`).join(" ")} stroke="#97734b" strokeWidth="1.2" fill="none" opacity=".6"/>
   <path d={`M${lastX} ${bottom(previous)}V${bottom(last)}`} stroke="#a35e43" strokeWidth="5"/>
   {values.map((v,i)=><g key={i}><path d={`M${px(i)} 94V${top(v)}`} stroke={i===terms-1?"#a35e43":"#7c8c70"} strokeWidth={i===terms-1?5:2}/><circle cx={px(i)} cy={bottom(sums[i])} r={i===terms-1?4:2} fill={i===terms-1?"#a35e43":"#97734b"}/>{[0,7,15,23,29].includes(i)&&<text x={px(i)} y="281" textAnchor="middle">{i+1}</text>}</g>)}
  </svg>
  <label className="visual-range">观察前 n 项<input type="range" min="1" max="30" step="1" value={terms} onChange={e=>setTerms(Number(e.target.value))}/><output>{terms}</output></label>
  <Formula display tex={`s_{${terms}}-s_{${terms-1}}=a_{${terms}}`}/>
  <p className="visual-explanation" role="status">累计量从约 {num(previous)} 增至 {num(last)}，本次增量约为 {num(increment)}。{geo?"每次增量减半，部分和趋向1。":"单项虽变小，任意晚的倍长区间仍至少贡献1/2，累计量没有有限极限。"}</p>
  <Formula display tex={geo?"s_n=\\sum_{k=1}^n2^{-k}=1-2^{-n}\\longrightarrow1":"H_{2n}-H_n=\\sum_{k=n+1}^{2n}\\frac1k\\ge\\frac12"}/>
  <p className="visual-scope">上下图分别用0–1与0–4纵轴尺度，同色表示同一增量。数值为近似显示；下方用对所有指标成立的式子论证无限过程。</p>
 </figure>;
}
