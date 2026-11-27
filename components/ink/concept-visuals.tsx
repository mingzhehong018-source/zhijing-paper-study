"use client";
import {useState} from "react";
import {Formula} from "./math-text";
import LinearVisual from "./linear-visuals";
import SignVisual from "./sign-visual";
import ConditionLab from "./condition-labs";
import type {VisualKind} from "@/lib/ink/lesson-types";
import LearningVisual from "./learning-visuals";
import StatisticsVisual, {ScatterplotComparison} from "./statistics-visuals";
import {BayesVisual,WaitingMeanVisual} from "./probability-visuals";
import {RemainingWaitVisual,TransferVisual} from "./distribution-visuals";
import {MeanIntervalVisual,NormalAreaVisual,ResidualDiagnosticsVisual,SamplePlanningVisual} from "./inference-visuals";
import {visualMath} from "@/lib/ink/visual-math";
const x=(v:number)=>45+v*350;
function Axis(){return <><path d="M25 103 H485 m-7-4 7 4-7 4" fill="none" stroke="#89907e"/>{[0,1].map(v=><g key={v}><path d={`M${x(v)} 99 v8`} stroke="#89907e"/><text x={x(v)} y="130" textAnchor="middle">{v}</text></g>)}</>}
function End({cx,closed=false}:{cx:number;closed?:boolean}){return <circle cx={cx} cy="103" r="4" fill={closed?"#65775b":"#f8f3e8"} stroke="#65775b" strokeWidth="1.4"/>}
export default function ConceptVisual({kind}:{kind:VisualKind}){
 const [bound,setBound]=useState(1.15),[epsilon,setEpsilon]=useState(.3),[closed,setClosed]=useState(false),[level,setLevel]=useState(4),[wide,setWide]=useState(false),[precision,setPrecision]=useState(2);
 if(kind==="linear-basis"||kind==="linear-kernel"||kind==="linear-projection")return <LinearVisual kind={kind}/>;
 if(kind==="extremum-repair"||kind==="nested-repair"||kind==="monotone-repair")return <ConditionLab kind={kind}/>;
 if(kind==="sign-window")return <SignVisual/>;
 if(kind==="sequence-tail"||kind==="series-sums"||kind==="sup-witness")return <LearningVisual kind={kind}/>;
 if(kind==="stats-density"||kind==="stats-coverage"||kind==="stats-regression")return <StatisticsVisual kind={kind}/>;
 if(kind==="stats-scatterplot-comparison")return <ScatterplotComparison/>;
 if(kind==="stats-bayes")return <BayesVisual/>;
 if(kind==="stats-clt")return <WaitingMeanVisual/>;
 if(kind==="stats-call-binomial"||kind==="stats-call-poisson"||kind==="stats-call-geometric")return <TransferVisual kind={kind}/>;
 if(kind==="stats-remaining-wait")return <RemainingWaitVisual/>;
 if(kind==="stats-normal-area"||kind==="stats-normal-quantiles")return <NormalAreaVisual inverse={kind==="stats-normal-quantiles"}/>;
 if(kind==="stats-mean-interval")return <MeanIntervalVisual/>;
 if(kind==="stats-sample-planning")return <SamplePlanningVisual/>;
 if(kind==="stats-residuals")return <ResidualDiagnosticsVisual/>;
 if(kind==="bounds")return <figure className="concept-figure"><figcaption>一个集合，可以有很多上界。</figcaption><svg viewBox="0 0 510 162" role="img" aria-label={`A=(0,1)，候选上界 b=${bound.toFixed(2)}`}><Axis/><path d={`M${x(0)} 103 H${x(1)}`} stroke="#9daa8b" strokeWidth="7" opacity=".48"/><End cx={x(0)}/><End cx={x(1)}/><path d={`M${x(bound)} 50 V110`} stroke="#987c56" strokeDasharray="3 4"/><text x={x(bound)} y="38" textAnchor="middle">{`b = ${bound.toFixed(2)}`}</text><text x="215" y="155" textAnchor="middle">A = (0, 1)</text></svg><label className="visual-range">移动候选上界 b<input type="range" aria-label="移动上界 b" min="0.2" max="1.2" step="0.01" value={bound} onChange={e=>setBound(Number(e.target.value))}/><output>{bound.toFixed(2)}</output></label><p className="visual-explanation">{bound>=1?"b 盖住了 A 中所有元素，因此是上界。b 不必属于 A，也可以比 1 更大。":"b 小于 1，而 (b+1)/2 属于 A 且比 b 大，所以 b 不能盖住整个集合。"}</p><Formula display tex={bound>=1?visualMath.boundYes:visualMath.boundNo}/></figure>;
 if(kind==="supremum"){const a=1-epsilon/2;return <figure className="concept-figure"><figcaption>靠近上确界，与取得最大值，是两件事。</figcaption><div className="visual-switch" role="group" aria-label="选择集合的端点"><button aria-pressed={!closed} onClick={()=>setClosed(false)}>A = (0, 1)</button><button aria-pressed={closed} onClick={()=>setClosed(true)}>A = (0, 1]</button></div><svg viewBox="0 0 510 170" role="img" aria-label={`上确界为1，epsilon=${epsilon.toFixed(2)}，${closed?"最大值为1":"没有最大值"}`}><Axis/><path d={`M${x(0)} 103 H${x(1)}`} stroke="#9daa8b" strokeWidth="7" opacity=".48"/><End cx={x(0)}/><End cx={x(1)} closed={closed}/><path d={`M${x(1-epsilon)} 65 V110`} stroke="#9f8968" strokeDasharray="2 4"/><text x={x(1-epsilon)} y="53" textAnchor="middle">s − ε</text><circle cx={x(a)} cy="103" r="4" fill="#987b53"/><text x={x(a)} y="153" textAnchor="middle">a</text><text x={x(1)+25} y="83">s = 1</text></svg><label className="visual-range">调整逼近范围 ε<input type="range" aria-label="调整逼近范围 epsilon" min="0.05" max="0.9" step="0.01" value={epsilon} onChange={e=>setEpsilon(Number(e.target.value))}/><output>{epsilon.toFixed(2)}</output></label><p className="visual-explanation">图中展示 0＜ε＜1，选 a=1−ε/2。a 随 ε 改变。两个集合的上确界都为 1；{closed?"包含右端点时，1 也是最大值。":"不包含右端点时，没有最大值。"}</p><Formula display tex={visualMath.supremum}/></figure>}
 if(kind==="nested")return <figure className="concept-figure"><figcaption>存在公共点，不要求长度趋于零。</figcaption><div className="visual-switch" role="group" aria-label="选择区间套"><button aria-pressed={!wide} onClick={()=>setWide(false)}>长度趋于零</button><button aria-pressed={wide} onClick={()=>setWide(true)}>保留一个区间</button></div><svg viewBox="0 0 510 230" role="img" aria-label={wide?"区间套[0,1+1/n]的交集是[0,1]":"区间套[0,2^(1−n)]的交集是{0}"}>{Array.from({length:level},(_,i)=>{const n=i+1,end=wide?1+1/n:2**(1-n),y=28+i*26;return <g key={n}><text x="25" y={y+5}>{`I${n}`}</text><path d={`M70 ${y} H${70+end*195}`} stroke="#8da17b" strokeWidth="5" opacity={.42+i*.06}/><path d={`M70 ${y-5} V${y+5} M${70+end*195} ${y-5} V${y+5}`} stroke="#596d4d" strokeWidth="1.5"/><text x={85+end*195} y={y+5}>{Number(end.toFixed(3))}</text></g>})}<path d="M70 17 V210" stroke="#987c56" strokeDasharray="3 4" opacity=".6"/><text x="70" y="226" textAnchor="middle">0</text>{wide&&<text x="265" y="226" textAnchor="middle">1</text>}</svg><label className="visual-range">显示前 n 层<input type="range" aria-label="显示区间套层数" min="1" max="7" step="1" value={level} onChange={e=>setLevel(Number(e.target.value))}/><output>{level}</output></label><p className="visual-explanation">图中展示有限层，正文讨论所有 n 的交集。{wide?"长度没有趋零，公共部分是整个 [0,1]。":"长度趋零，唯一公共点是 0。"}</p><Formula display tex={wide?visualMath.nestedWide:visualMath.nestedPoint}/></figure>;
 const q=Math.floor(Math.SQRT2*10**precision)/10**precision,pos=(v:number)=>45+(v-1.35)*4700;
 return <figure className="concept-figure"><figcaption>有理数能任意接近 √2，但都不等于它。</figcaption><svg viewBox="0 0 510 155" role="img" aria-label="实数轴上的若干有理数点与根号二，仅作示意"><path d="M24 100 H487 m-6-4 6 4-6 4" fill="none" stroke="#89907e"/>{[1.36,1.37,1.38,1.39,1.4,1.41,1.414].map(v=><circle cx={pos(v)} cy="100" key={v} r="3" fill="#899c75"/>)}<circle cx={pos(q)} cy="100" r="4.5" fill="#997c53"/><text x={pos(q)} y="141" textAnchor="middle">{q.toFixed(precision)}</text><path d={`M${pos(Math.SQRT2)} 35 V111`} stroke="#7f8c70" strokeDasharray="3 4"/><text x={pos(Math.SQRT2)+22} y="29">√2 ∈ ℝ ∖ ℚ</text></svg><label className="visual-range">小数近似位数<input type="range" aria-label="有理数近似的小数位数" min="1" max="4" step="1" value={precision} onChange={e=>setPrecision(Number(e.target.value))}/><output>{precision}</output></label><p className="visual-explanation">{q.toFixed(precision)} 是平方小于 2 的有理数。图画在 ℝ 上，有理数点只作部分示意；正文用有理扰动证明 A 在 ℚ 中没有上确界，而非凭图判断。</p></figure>;
}
