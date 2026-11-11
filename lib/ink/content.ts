import {hasDeepLesson} from "./lesson-index";
import {curriculum} from "./curriculum";
import {knowledge as samples} from "./sample-content";
export type Knowledge={id:string;title:string;zh:string;kind:"course"|"chapter"|"group"|"concept"|"theorem"|"method";parent:string;chapter:string;essence:string;description:string;pages:[number,number];prerequisites:string[];definition?:string;proof?:string;sample:boolean};
export type Relation={from:string;to:string;type:"equivalent"|"contrast"|"connects";reason:string};
export const course:Knowledge={id:"course",title:"Real Analysis",zh:"实分析",kind:"course",parent:"",chapter:"",essence:"从数学语言，走向实数分析。",description:"沿讲义连接全课知识、前置关系与重要定理。从图谱逐层展开，点击知识点阅读定义、推导、辨析与拓展。",pages:[2,93],prerequisites:[],sample:false};
export const knowledge:Knowledge[]=[course];
for(const c of curriculum){
 knowledge.push({id:c.id,title:c.title,zh:c.zh,kind:"chapter",parent:"course",chapter:c.id,essence:c.zh,description:c.summary,pages:c.pages,prerequisites:[],sample:false});
 for(const g of c.groups){
  knowledge.push({id:g.id,title:g.title,zh:g.zh,kind:"group",parent:c.id,chapter:c.id,essence:g.zh,description:`这一组连接${g.entries.map(e=>e[2]).join("、")}。从具体概念进入，查看各自的含义与前置关系。`,pages:[Math.min(...g.entries.map(e=>e[3])),Math.max(...g.entries.map(e=>e[3]))],prerequisites:[],sample:false});
  for(const e of g.entries){const draft=samples.find(s=>s.id===e[0]&&(!("children"in s)||e[0]==="supremum"));
   knowledge.push({id:e[0],title:e[1],zh:e[2],kind:e[6]??"concept",parent:g.id,chapter:c.id,essence:draft?.essence??e[2],description:e[4],pages:[e[3],e[3]],prerequisites:e[5]??[],definition:draft?.definition,proof:draft?.proof,sample:!!draft});
  }
 }
}
export const chapters=knowledge.filter(n=>n.kind==="chapter");
export const concepts=knowledge.filter(n=>["concept","theorem","method"].includes(n.kind));
export const deepCoverageComplete=concepts.every(n=>hasDeepLesson(n.id));
export const groups=knowledge.filter(n=>n.kind==="group");
export const aliases:Record<string,string>={"nested-interval-property":"nested-intervals"};
export function findKnowledge(id:string):Knowledge{return knowledge.find(n=>n.id===(aliases[id]??id))??course;}
export function chapterFor(id:string):Knowledge{const n=findKnowledge(id);return chapters.find(c=>c.id===n.chapter)??chapters[2];}
export function childrenOf(id:string){return knowledge.filter(n=>n.parent===id);}
export function prerequisitesOf(id:string){return findKnowledge(id).prerequisites.map(findKnowledge);}
export function nextUsesOf(id:string){return knowledge.filter(n=>n.prerequisites.includes(id));}
export function materialLabel(n:Knowledge){return n.id==="diagonal"?"额外拓展": ["composition-properties","countable-products"].includes(n.id)?"辅助推论":"课程内知识";}
export function sourceLabel(n:Knowledge){const [a,b]=n.pages;return `${materialLabel(n)==="课程内知识"?"讲义":"相关讲义"} p. ${a}${a===b?"":`–${b}`} / PDF ${a+1}${a===b?"":`–${b+1}`} 页`;}
export const relations:Relation[]=[
{from:"supremum",to:"approximation",type:"equivalent",reason:"对非空集合，在候选值已经是上界的前提下，最小性与 ε 逼近性质等价。"},
{from:"completeness",to:"nested-intervals",type:"equivalent",reason:"完备性推出闭区间套；反向使用时还需有序域的阿基米德性质。"},
{from:"completeness",to:"bw-sets",type:"equivalent",reason:"有序域背景下，集合版 BW 与确界完备性等价；这不是两条互相循环的学习前置。"},
{from:"completeness",to:"monotone-convergence",type:"equivalent",reason:"有序域背景下，有界单调数列收敛与确界完备性相互刻画。"},
{from:"completeness",to:"cauchy-criterion",type:"connects",reason:"ℝ 的完备性保证 Cauchy 数列收敛；一般有序域的反向刻画还需阿基米德条件。"},
{from:"limit-point",to:"adherence",type:"contrast",reason:"聚点使用去心邻域；粘附点不去心，所以集合中的孤立点是粘附点却不是聚点。"},
{from:"supremum",to:"maximum-minimum",type:"contrast",reason:"上确界是最小上界；最大值还要求该数属于集合。"},
{from:"preimage",to:"inverse",type:"contrast",reason:"任何函数都有集合的原像运算，但逆函数要求到其像集为单射。"},
{from:"rational-countable",to:"rational-density",type:"contrast",reason:"ℚ 既可数又在 ℝ 中稠密；编号能力与局部是否处处可接近是不同维度。"},
{from:"bw-sets",to:"bw-sequences",type:"connects",reason:"前者讨论无限集合的聚点，后者讨论有界数列的收敛子列，重复项需要单独考虑。"},
{from:"series-definition",to:"sequence-limit",type:"connects",reason:"级数的收敛正是它的部分和数列收敛，而不是通项数列收敛。"}
];
export const relatedTo=(id:string)=>relations.filter(r=>r.from===id||r.to===id).map(r=>({...r,node:findKnowledge(r.from===id?r.to:r.from)}));
export const relationNames={equivalent:"条件下等价",contrast:"概念辨析",connects:"知识联系"};
export function readingStatus(n:Knowledge){return hasDeepLesson(n.id)?"深度讲解已补全":n.sample?"讲解示例 · 深度详解待补":n.kind==="chapter"||n.kind==="group"||n.kind==="course"?"框架已整理":"概览可读 · 深度详解待补";}
