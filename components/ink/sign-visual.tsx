"use client";
import {useState} from "react";
import {Formula} from "./math-text";
import {signWindow} from "@/lib/ink/sign-window";
export default function SignVisual(){
 const [limit,setLimit]=useState(2),[ticks,setTicks]=useState(65),[altered,setAltered]=useState(false);
 const state=signWindow(limit,ticks),r=state.radius,center=altered?(limit===0?2:-limit):limit,x=(t:number)=>260+t*245,y=(v:number)=>136-v*18;
 return <figure className="concept-figure learning-visual"><figcaption>A margin protects the sign · 先留出余量，再收紧输入范围</figcaption>
 <p className="visual-prompt">取 a=0，观察 x≠0 时的 f(x)=L+4x。先缩小 δ，再改变 L 或中心值。</p>
 <div className="visual-switch" role="group" aria-label="选择极限值">{[2,-2,0].map(v=><button key={v} aria-pressed={limit===v} onClick={()=>setLimit(v)}>L = {v}</button>)}</div>
 <svg viewBox="0 0 520 266" role="img" aria-label={`极限${limit}，输入半径${r}，中心值${center}。${limit===0?"任意窗口都有正负值":state.valid?"整个去心窗口保持极限符号":"窗口太宽，有相反符号值"}`}>
  {limit!==0&&<rect x="35" y={y(limit+Math.abs(limit)/2)} width="450" height={Math.abs(limit)*18} fill="#9dad8b" opacity=".15"/>}
  <rect x={x(-r)} y="24" width={r*490} height="218" fill="#b6a07c" opacity=".10"/>
  <path d="M28 136H495 M260 20V244" stroke="#969b88" fill="none"/>
  <path d={`M${x(-.88)} ${y(limit-3.52)}L${x(.88)} ${y(limit+3.52)}`} stroke="#a8aa98" fill="none"/>
  <path d={`M${x(-r)} ${y(limit-4*r)}L${x(r)} ${y(limit+4*r)}`} stroke="#866d4a" strokeWidth="2.5" fill="none"/>
  <path d={`M${x(-r)} 25V242 M${x(r)} 25V242`} stroke="#968362" strokeDasharray="4 4"/>
  <text x={x(-r)} y="260" textAnchor="middle">−δ</text><text x={x(r)} y="260" textAnchor="middle">δ</text>
  <text x="273" y="236">x=0</text><text x="480" y="128">y=0</text>
  {limit!==0&&<><path d={`M35 ${y(limit)}H485`} stroke="#819473" strokeDasharray="3 4"/><text x="40" y={y(limit)-8}>L={limit}</text></>}
  <circle cx="260" cy={y(limit)} r="4.5" fill="#f6f0e4" stroke="#756d55"/>
  <circle cx="260" cy={y(center)} r="3" fill="#936046"/><text x="275" y={y(center)-9}>f(0)={center}</text>
 </svg>
 <label className="visual-range">输入半径 δ<input type="range" min="5" max="80" step="1" aria-valuetext={r.toFixed(2)} value={ticks} onChange={e=>setTicks(Number(e.target.value))}/><output>{r.toFixed(2)}</output></label>
 <div className="visual-switch"><button onClick={()=>setTicks(25)} disabled={limit===0}>取 ε=|L|/2，令 δ=0.25</button><button aria-pressed={altered} onClick={()=>setAltered(!altered)}>只改变中心值</button></div>
 <p className="visual-explanation" role="status">{limit===0?"L=0 时没有离零的正余量。本例中，无论 δ 多小，x=δ/2 与 x=−δ/2 都给出相反符号。":state.valid?`整个去心窗口都${limit>0?"为正":"为负"}：4δ≤|L| 且 |x|<δ，所以 |4x|<|L|，不会越过零。`:`δ=${r.toFixed(2)} 太宽。例如 x≈${state.witness.toFixed(3)} 在去心窗口内，f(x)≈${(limit+4*state.witness).toFixed(3)} 已与 L 异号。缩小窗口试试。`}</p>
 <Formula display tex={limit===0?String.raw`f(x)=4x\longrightarrow0`:String.raw`|f(x)-L|=4|x|<|L|/2\quad\text{if }0<|x|<1/4`}/>
 <p className="visual-scope">本图取 L=±2 或0；δ=0.25 的半余量公式用于 L=±2。反馈依据解析不等式判断整个窗口。保号只检查合法的去心输入，中心值怎样改动都不影响极限。</p>
 </figure>;
}
