import katex from "katex";
import {Fragment} from "react";
export function Formula({tex,display=false}:{tex:string;display?:boolean}){const html=katex.renderToString(tex,{displayMode:display,throwOnError:false,trust:false,strict:"warn",output:"htmlAndMathml"});return <span className={display?"math-display":"math-inline"} dangerouslySetInnerHTML={{__html:html}}/>;}
export function MathText({text}:{text:string}){return <>{text.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/g).map((s,i)=>s.startsWith("$")&&s.endsWith("$")?<Formula key={i} tex={s.slice(1,-1)}/>:s.startsWith("**")&&s.endsWith("**")?<strong key={i}>{s.slice(2,-2)}</strong>:<Fragment key={i}>{s}</Fragment>)}</>;}
