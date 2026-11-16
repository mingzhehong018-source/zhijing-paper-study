"use client";
import {useState} from "react";
import {Formula} from "./math-text";
export default function LearningVisual({kind}:{kind:"sequence-tail"|"series-sums"}){
 const [epsilon,setEpsilon]=useState(.2),[start,setStart]=useState(6),[terms,setTerms]=useState(12),[series,setSeries]=useState<"geometric"|"harmonic">("geometric");
 if(kind==="sequence-tail"){
  const threshold=Math.floor(1/epsilon)+1,valid=start>=threshold;
  const px=(n:number)=>40+(n-1)*14.8,py=(v:number)=>174-v*128;
  return <figure className="concept-figure learning-visual"><figcaption>An entire tail · 一个起点，控制全部后续项</figcaption><svg viewBox="0 0 510 224" role="img" aria-label={`数列1/n，误差${epsilon}，起点${start}，${valid?"整个尾部满足要求":"起点项不满足要求"}`}>
   <rect x="28" y={py(epsilon)} width="462" height={epsilon*256} fill="#8a9c7b" opacity=".14"/>
   <path d={`M28 ${py(epsilon)}H490 M28 ${py(-epsilon)}H490`} stroke="#829174" strokeDasharray="4 4"/>
   <path d="M28 174H490 M40 30V212" stroke="#9c9b89" fill="none"/>
   <text x="478" y={py(epsilon)-7} textAnchor="end">+ε</text><text x="478" y={py(-epsilon)+14} textAnchor="end">−ε</text><text x="20" y="178">0</text>
   <path d={`M${px(start)} 30V212`} stroke="#97734b" strokeDasharray="3 4"/><text x={px(start)} y="21" textAnchor="middle">N={start}</text>
   {Array.from({length:30},(_,i)=>{const n=i+1;return <g key={n}><circle cx={px(n)} cy={py(1/n)} r={n>=start?4:2.6} fill={n<start?"#a4a394":1/n<epsilon?"#64785a":"#ac6549"}/>{[1,10,20,30].includes(n)&&<text x={px(n)} y="222" textAnchor="middle">{n}</text>}</g>})}
  </svg>
  <label className="visual-range">误差 ε<input type="range" min=".05" max=".3" step=".01" value={epsilon} onChange={e=>setEpsilon(Number(e.target.value))}/><output>{epsilon.toFixed(2)}</output></label>
  <label className="visual-range">起点 N<input type="range" min="1" max="30" step="1" value={start} onChange={e=>setStart(Number(e.target.value))}/><output>{start}</output></label>
  <p className="visual-explanation" role="status">{valid?`这个 N 有效：1/${start} < ${epsilon.toFixed(2)}，此后项更小，所以全部满足。`:`这个 N 失败：起点项 1/${start} ≥ ${epsilon.toFixed(2)}。可将 N 移到 ${threshold} 或更后。`}</p>
  <Formula display tex="n\ge N>1/\varepsilon\quad\Longrightarrow\quad 1/n\le1/N<\varepsilon"/>
  <p className="visual-scope">画面只显示前30项；整段无限尾部的保证来自 1/n 随 n 增大而减小。可选误差范围为0.05–0.30。</p>
 </figure>;
 }
 const geo=series==="geometric",values=Array.from({length:terms},(_,i)=>geo?2**(-(i+1)):1/(i+1)),sums=values.map((_,i)=>values.slice(0,i+1).reduce((a,b)=>a+b,0));
 const px=(i:number)=>44+i*444/29,top=(v:number)=>94-v*64,bottom=(v:number)=>260-v*32;
 return <figure className="concept-figure learning-visual"><figcaption>Terms & partial sums · 每次增加多少，累计到哪里</figcaption>
 <div className="visual-switch" role="group" aria-label="选择级数"><button aria-pressed={geo} onClick={()=>setSeries("geometric")}>aₙ = 2⁻ⁿ</button><button aria-pressed={!geo} onClick={()=>setSeries("harmonic")}>aₙ = 1/n</button></div>
 <svg viewBox="0 0 510 292" role="img" aria-label={`${geo?"几何":"调和"}级数前${terms}项，末项${values.at(-1)?.toFixed(4)}，部分和${sums.at(-1)?.toFixed(4)}。上下图纵轴刻度不同。`}>
  <text x="30" y="19">aₙ · 单项（纵轴 0–1）</text><path d="M30 94H494" stroke="#aaa590"/>
  <text x="30" y="119">sₙ · 前 n 项累计（纵轴 0–4）</text><path d="M30 260H494" stroke="#aaa590"/>
  <path d="M30 228H494" stroke="#a1957a" strokeDasharray="4 4"/><text x="483" y="221" textAnchor="end">1</text>
  {[0,1].map(v=><text key={v} x="15" y={top(v)+4}>{v}</text>)}{[0,4].map(v=><text key={v} x="15" y={bottom(v)+4}>{v}</text>)}
  <polyline points={sums.map((v,i)=>`${px(i)},${bottom(v)}`).join(" ")} stroke="#97734b" strokeWidth="1.5" fill="none"/>
  {values.map((v,i)=><g key={i}><path d={`M${px(i)} 94V${top(v)}`} stroke="#7c8c70" strokeWidth="3"/><circle cx={px(i)} cy={bottom(sums[i])} r="2.8" fill="#97734b"/>{[0,7,15,23,29].includes(i)&&<text x={px(i)} y="281" textAnchor="middle">{i+1}</text>}</g>)}
 </svg>
 <label className="visual-range">累计项数 n<input type="range" min="1" max="30" step="1" value={terms} onChange={e=>setTerms(Number(e.target.value))}/><output>{terms}</output></label>
 <p className="visual-explanation" role="status">第 {terms} 项约为 {values.at(-1)?.toFixed(4)}；前 {terms} 项累计约为 {sums.at(-1)?.toFixed(4)}。{geo?"部分和始终小于1，且与1的差正好为2⁻ⁿ。":"单项变小，累计量仍增加；任意晚的倍长区间仍至少贡献1/2，正文会解释。"}</p>
 <Formula display tex={geo?"s_n=\\sum_{k=1}^n2^{-k}=1-2^{-n}\\longrightarrow1":"H_{2n}-H_n=\\sum_{k=n+1}^{2n}\\frac1k\\ge\\frac12"}/>
 <p className="visual-scope">上下图分别使用固定的0–1与0–4纵轴尺度。显示有限项只作观察；收敛与发散结论需要对所有指标有效的论证。</p>
 </figure>;
}
