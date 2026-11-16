"use client";
import {useState} from 'react';
import {Formula} from './math-text';
import {extremumScene,monotoneTerm,nestedScene,type ExtremumMode,type MonotoneMode} from '@/lib/ink/condition-labs';
import {visualMath} from '@/lib/ink/visual-math';
export type ConditionLabKind='extremum-repair'|'nested-repair'|'monotone-repair';
const fmt=(v:number)=>v.toFixed(3).replace(/\.?0+$/,'')||'0';
const ink='#65775b',bronze='#987c56',paper='#f8f3e8',axis='#89907e';
export default function ConditionLab({kind}:{kind:ConditionLabKind}){
 return kind==='extremum-repair'?<ExtremumRepair/>:kind==='nested-repair'?<NestedRepair/>:<MonotoneRepair/>;
}
function ExtremumRepair(){
 const [mode,setMode]=useState<ExtremumMode>('broken'),[percent,setPercent]=useState(70);
 const s=extremumScene(mode,percent),x=(p:number)=>55+410*p,y=(v:number)=>214-174*v;
 const explain=mode==='repaired'?`此时 K=[0,1]，f(p)=p 连续。p=1 合法且取得收入1，任何其他合法价格的收入都不超过1。当前候选p=${fmt(s.p)}，收入${fmt(s.value)}。`:`当前候选 p=${fmt(s.p)} 合法，收入${fmt(s.value)}。改成 q=${fmt(s.q)}，仍合法且收入${fmt(s.qValue)}更高。${mode==='broken'?'即使选p=1，收入也会掉到0。':'边界1被排除，不能选它作为最大点。'}`;
 return <figure className="concept-figure condition-lab"><figcaption>先找最优方案遇到的障碍，再只改一处条件。</figcaption>
 <div className="visual-switch" role="group" aria-label="比较极值定理条件">{([
 ['broken','终点收入掉到0'],['repaired','接上终点'],['open','删去终点']
 ] as const).map(([value,label])=><button type="button" key={value} aria-pressed={mode===value} onClick={()=>setMode(value)}>{label}</button>)}</div>
 <p className="condition-facts">{s.compact?'紧域：是':'紧域：否'}<span>{s.continuous?'连续：是':'连续：否'}</span><span>{s.attained?'最大值：取得':'最大值：不存在'}</span></p>
 <svg viewBox="0 0 520 263" role="img" aria-label={`${mode==='broken'?'闭区间上的收入在右端点跳到零':mode==='repaired'?'保留终点且连续，最大值在右端点取得':'函数连续但右端点不在定义域'}。候选价格${fmt(s.p)}，收入${fmt(s.value)}。`}>
  <path d="M40 214H490 M55 228V25" fill="none" stroke={axis}/>
  <path d="M55 40H465V214" fill="none" stroke={axis} strokeDasharray="3 5" opacity=".5"/>
  <text x="38" y="218" textAnchor="end">0</text><text x="465" y="241" textAnchor="middle">1</text><text x="38" y="44" textAnchor="end">1</text><text x="492" y="241">p</text><text x="65" y="25">f(p)</text>
  <path d="M55 214L465 40" stroke={ink} strokeWidth="2" fill="none"/>
  <circle cx="55" cy="214" r="4" fill={ink}/>
  <circle cx="465" cy="40" r="5" fill={mode==='repaired'?ink:paper} stroke={ink} strokeWidth="1.7" className="condition-end"/>
  <circle cx="465" cy="214" r="5" fill={ink} className="condition-discrete" style={{opacity:mode==='broken'?1:0}}/>
  <g className="condition-moving" style={{transform:`translate(${x(s.p)}px,${y(s.value)}px)`}}><circle r="5" fill={bronze}/><text x="-8" y="-12" textAnchor="end">p</text></g>
  <g className="condition-moving" style={{transform:`translate(${x(s.q)}px,${y(s.qValue)}px)`}}><circle r="3" fill={ink}/><text x="-9" y="18" textAnchor="end">{s.attained?'max':'q'}</text></g>
 </svg>
 <label className="visual-range">选择候选价格 p<input type="range" min="0" max={mode==='open'?99:100} step="1" value={s.percent} aria-valuetext={fmt(s.p)} onChange={e=>setPercent(Number(e.target.value))}/><output>{fmt(s.p)}</output></label>
 <p className="visual-explanation" role="status" aria-atomic="true">{explain}</p>
 <Formula display tex={mode==='broken'?visualMath.extremumBroken:mode==='repaired'?visualMath.extremumRepaired:visualMath.extremumOpen}/>
 <p className="visual-scope">{mode==='repaired'?'只把f(1)接到1，就补上此模型缺少的连续性。':mode==='broken'?'对任意p<1，中点q=(p+1)/2都有更高收入；p=1的收入0又不如p=1/2。这个论证覆盖所有候选，不只覆盖滑块上的样本。':'从修好的模型只删去输入端点1，连续性仍在，却失去紧性和最大值。每个p<1都能被仍小于1的中点q超过。'}</p>
 </figure>;
}
function NestedRepair(){
 const [closed,setClosed]=useState(false),[layers,setLayers]=useState(4);
 const s=nestedScene(closed,layers),left=68,width=385;
 return <figure className="concept-figure condition-lab"><figcaption>每一层都非空，能否留下一个永久有效的点？</figcaption>
 <div className="visual-switch" role="group" aria-label="比较闭区间套条件"><button type="button" aria-pressed={!closed} onClick={()=>setClosed(false)}>排除端点</button><button type="button" aria-pressed={closed} onClick={()=>setClosed(true)}>保留端点</button></div>
 <svg viewBox="0 0 520 266" role="img" aria-label={`显示前${s.layers}层${closed?'闭':'开'}区间，${closed?'零属于每一层':'零不属于任何一层'}。有限层候选为1除以${2*s.layers}。`}>
  <path d="M68 19V226" stroke={bronze} strokeDasharray="3 5" opacity=".65"/>
  {Array.from({length:s.layers},(_,i)=>{const n=i+1,cy=38+i*26,right=left+width/n;return <g key={n}>
   <text x="22" y={cy+5}>I{n}</text><path d={`M${left} ${cy}H${right}`} stroke={ink} strokeWidth="3" opacity=".55"/>
   <circle cx={left} cy={cy} r="4" fill={closed?ink:paper} stroke={ink} strokeWidth="1.4" className="condition-end"/>
   <circle cx={right} cy={cy} r="4" fill={closed?ink:paper} stroke={ink} strokeWidth="1.4" className="condition-end"/>
  </g>})}
  <g className="condition-moving" style={{transform:`translate(${left+width*s.changingWitness}px,${38+(s.layers-1)*26}px)`}}><circle r="4" fill={bronze}/></g>
  <text x="68" y="248" textAnchor="middle">0</text><text x="453" y="248" textAnchor="middle">1</text>
 </svg>
 <label className="visual-range">只显示前几层<input type="range" min="1" max="7" step="1" value={s.layers} onChange={e=>setLayers(Number(e.target.value))}/><output>{s.layers}</output></label>
 <p className="visual-explanation" role="status" aria-atomic="true">前{s.layers}层的共同部分为{closed?'[0,':'(0,'}1/{s.layers}{closed?']':')'}，其中1/{2*s.layers}是本轮可用候选。{closed?'补上端点后，0属于每一层，因此它是所有层的共同点。':'候选随层数改变；任意固定x>0都会在n>1/x时被排除。0也不允许，所以所有层的交集为空。'}</p>
 <Formula display tex={closed?visualMath.nestedRepairClosed:visualMath.nestedRepairOpen}/>
 <p className="visual-scope">图只展示有限层，所有层的结论由区间公式验证。此对比只改变端点是否保留；定理中的有界、嵌套和实数环境也各有用途，正文会分别检查。</p>
 </figure>;
}
function MonotoneRepair(){
 const [mode,setMode]=useState<MonotoneMode>('oscillating');
 const x=(n:number)=>48+(n-1)*38,y=(v:number)=>214-v*54;
 return <figure className="concept-figure condition-lab"><figcaption>范围控制与方向控制，缺一项会发生什么？</figcaption>
 <div className="visual-switch" role="group" aria-label="比较单调收敛条件">{([
 ['oscillating','只有有界'],['repaired','补上单调'],['unbounded','只有单调']
 ] as const).map(([value,label])=><button type="button" key={value} aria-pressed={mode===value} onClick={()=>setMode(value)}>{label}</button>)}</div>
 <svg viewBox="0 0 520 265" role="img" aria-label={`数列前12项，${mode==='oscillating'?'在零与一之间交替，有界却不收敛':mode==='repaired'?'非递减且有上界一，趋于一':'每项n除以四，递增但无上界，趋于正无穷'}。`}>
  {mode!=='unbounded'&&<rect x="38" y={y(1)} width="454" height="54" fill={ink} opacity=".07"/>}
  <path d="M30 214H493 M38 225V27" fill="none" stroke={axis}/>
  {[0,1,2,3].map(v=><g key={v}><path d={`M34 ${y(v)}H42`} stroke={axis}/><text x="24" y={y(v)+5} textAnchor="end">{v}</text></g>)}
  {mode!=='unbounded'&&<path d={`M38 ${y(1)}H493`} stroke={ink} strokeDasharray="3 5" opacity=".65"/>}
  {Array.from({length:12},(_,i)=>i+1).map(n=><g key={n} className="condition-moving" style={{transform:`translate(${x(n)}px,${y(monotoneTerm(mode,n))}px)`}}><circle r="4" fill={n%2?ink:bronze}/></g>)}
  {[1,4,8,12].map(n=><text key={n} x={x(n)} y="242" textAnchor="middle">{n}</text>)}<text x="494" y="242">n</text>
 </svg>
 <p className="visual-explanation" role="status" aria-atomic="true">{mode==='oscillating'?'aₙ在0与1之间交替，始终有界，却在每个尾部都保留两种相距1的值，不能有有限极限。':mode==='repaired'?'aₙ=1−1/n非递减，且一直不超过1。靠近1的一项出现后，后面不会再退回误差带外，因此整列趋向1。':'aₙ=n/4严格递增，但超过任意有限上界。若只保留单调、不保留有界，就只能得到趋向正无穷，得不到有限极限。'}</p>
 <Formula display tex={mode==='oscillating'?visualMath.monotoneOscillating:mode==='repaired'?visualMath.monotoneRepaired:visualMath.monotoneUnbounded}/>
 <p className="visual-scope">只画前12项，结论来自公式的全尾部性质。有界拦住向远处逃走，单调排除反复退回；二者在实数完备性支持下，才共同保证有限极限。</p>
 </figure>;
}
