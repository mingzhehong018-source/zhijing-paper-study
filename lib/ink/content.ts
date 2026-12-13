import {freshmanKnowledge,freshmanCourses,freshmanArticleMeta,isFreshmanId,freshmanRelations} from "./freshman-curriculum";
import {physicsCourse,physicsKnowledge,isPhysicsId,physicsArticleMeta} from "./physics-curriculum";
import {hasDeepLesson} from "./lesson-index";
import {curriculum} from "./curriculum";
import {linearKnowledge,linearExtensions} from "./mth107-curriculum";
import {statisticsCourse,statisticsKnowledge,statisticsSourceFor,statisticsWeekRangeFor} from "./mth113-curriculum";
import {knowledge as samples} from "./sample-content";
export type Knowledge={id:string;title:string;zh:string;kind:"course"|"chapter"|"group"|"concept"|"theorem"|"method";parent:string;chapter:string;essence:string;description:string;pages:[number,number];prerequisites:string[];definition?:string;proof?:string;opening?:{lead:string;paragraphs:string[]};sample:boolean};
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
knowledge.push(...linearKnowledge,...statisticsKnowledge,...physicsKnowledge,...freshmanKnowledge);
export const courseOptions=[course,linearKnowledge[0],statisticsCourse,physicsCourse,...freshmanCourses];
export function courseFor(id:string){
 if(isFreshmanId(id)){const root=freshmanCourses.find(n=>id===n.id||id.startsWith(n.id+"-"))!;const article=freshmanArticleMeta.get(id);return {root,code:root.id.toUpperCase(),noteTitle:article?.source??root.title+" · 课程讲义",pdfOffset:0,firstPage:1,lastPage:100};}
 if(isPhysicsId(id))return {root:physicsCourse,code:"HS-PHY",noteTitle:"高中物理 · 课程蓝图",pdfOffset:0,firstPage:1,lastPage:12};
 if(id==="mth113"||id.startsWith("stats-")){
  const source=statisticsSourceFor(id);
  return {root:statisticsCourse,code:"MTH113",noteTitle:source?"Week "+source.week+" · "+source.file:"MTH113 · W1–W10 课程讲义",pdfOffset:0,firstPage:1,lastPage:source?.pageCount??10};
 }
 const linear=id==="mth107"||id.startsWith("la-");
 return {root:linear?linearKnowledge[0]:course,code:linear?"MTH107":"MTH117",noteTitle:linear?"Advanced Linear Algebra · 2026–2027":"MTH117 module notes 2026",pdfOffset:linear?6:1,firstPage:linear?1:2,lastPage:linear?216:93};
}
export function courseKnowledge(id:string){const root=courseFor(id).root.id;return knowledge.filter(n=>courseFor(n.id).root.id===root);}
export function courseCoverageComplete(id:string){return courseKnowledge(id).filter(n=>["concept","theorem","method"].includes(n.kind)&&!freshmanArticleMeta.get(n.id)?.optional).every(n=>hasDeepLesson(n.id));}
export const chapters=knowledge.filter(n=>n.kind==="chapter");
export const concepts=knowledge.filter(n=>["concept","theorem","method"].includes(n.kind));
export const deepCoverageComplete=concepts.filter(n=>courseFor(n.id).code==="MTH117").every(n=>hasDeepLesson(n.id));
export const groups=knowledge.filter(n=>n.kind==="group");
export const aliases:Record<string,string>={"nested-interval-property":"nested-intervals"};
export function findKnowledge(id:string):Knowledge{return knowledge.find(n=>n.id===(aliases[id]??id))??course;}
// Keep the visual chapter catalogue intact; the main reading route follows prerequisites.
export function readingRouteOf(id:string):Knowledge[]{
 const nodes=courseKnowledge(id).filter(n=>["concept","theorem","method"].includes(n.kind));
 if(isPhysicsId(id))return nodes.filter(n=>!physicsArticleMeta.get(n.id)?.supplement);
 if(courseFor(id).code!=="MTH107"&&!isFreshmanId(id))return nodes;
 const pending=nodes.filter(n=>!linearExtensions.has(n.id)&&!freshmanArticleMeta.get(n.id)?.optional),core=new Set(pending.map(n=>n.id)),seen=new Set<string>(),route:Knowledge[]=[];
 while(pending.length){
  const index=pending.findIndex(n=>n.prerequisites.every(p=>!core.has(p)||seen.has(p)));
  if(index<0)throw new Error("Course reading prerequisites contain a cycle");
  const [next]=pending.splice(index,1);route.push(next);seen.add(next.id);
 }
 return route;
}
export function readingNeighboursOf(id:string){
 const selected=findKnowledge(id);
 if(physicsArticleMeta.get(selected.id)?.supplement||linearExtensions.has(selected.id)||freshmanArticleMeta.get(selected.id)?.optional)return {previous:undefined,next:undefined,optional:true};
 const route=readingRouteOf(selected.id),index=route.findIndex(n=>n.id===selected.id);
 if(index<0)return undefined;
 return {previous:route[index-1],next:route[index+1],optional:false};
}
export function chapterFor(id:string):Knowledge{const n=findKnowledge(id);return chapters.find(c=>c.id===n.chapter)??chapters.find(c=>courseFor(c.id).root.id===courseFor(id).root.id)!;}
export function childrenOf(id:string){return knowledge.filter(n=>n.parent===id);}
export function readingCoverage(id:string){
 const root=findKnowledge(id),pending=[root],items:Knowledge[]=[];
 while(pending.length){const n=pending.pop()!;if(["concept","theorem","method"].includes(n.kind))items.push(n);else pending.push(...childrenOf(n.id));}
 return {total:items.length,complete:items.filter(n=>hasDeepLesson(n.id)).length};
}
export function prerequisitesOf(id:string){return findKnowledge(id).prerequisites.map(findKnowledge);}
export function nextUsesOf(id:string){return knowledge.filter(n=>n.prerequisites.includes(id));}
export function materialLabel(n:Knowledge){if(isFreshmanId(n.id))return freshmanArticleMeta.get(n.id)?.scope==="核心"?"课程内知识":freshmanArticleMeta.get(n.id)?.scope??"课程框架";if(isPhysicsId(n.id))return physicsArticleMeta.get(n.id)?.track==="拓展"?"额外拓展":"课程内知识";if(linearExtensions.has(n.id)||(n.kind==="group"&&childrenOf(n.id).length>0&&childrenOf(n.id).every(c=>linearExtensions.has(c.id))))return "额外拓展";return n.id==="diagonal"?"额外拓展": ["composition-properties","countable-products"].includes(n.id)?"辅助推论":"课程内知识";}
export function sourceLabel(n:Knowledge){if(isFreshmanId(n.id)){const a=freshmanArticleMeta.get(n.id);return a?"§"+a.section+" · "+a.source:"课程框架";}if(isPhysicsId(n.id))return physicsArticleMeta.get(n.id)?.module??"课程框架";const [a,b]=n.pages,offset=courseFor(n.id).pdfOffset;
 const range=statisticsWeekRangeFor(n.id);
 if(range)return "Week "+range.join("–");
 const source=statisticsSourceFor(n.id);
 if(source)return "Week "+source.week+" / PDF "+a+(a===b?"":"–"+b)+" 页";
 return `${materialLabel(n)==="课程内知识"?"讲义":"相关讲义"} p. ${a}${a===b?"":`–${b}`} / PDF ${a+offset}${a===b?"":`–${b+offset}`} 页`;}
export const relations:Relation[]=[
...freshmanRelations,
{from:"stats-regression",to:"la-least-squares",type:"connects",reason:"拟合值是响应向量对拟合空间的正交投影，残差垂直于常数列和解释变量列。"},
{from:"stats-poisson",to:"stats-exponential",type:"connects",reason:"同一常速到达过程，Poisson 数窗口内的事件，指数分布量首次到达的时间。"},
{from:"stats-geometric-tail",to:"stats-exp-memoryless",type:"connects",reason:"几何按试验次数等，指数按连续时间等，两者的条件尾概率都能消去已等待的一段。"},
{from:"stats-binomial",to:"stats-geometric",type:"contrast",reason:"二项固定试验数再数成功，几何固定首次成功再量等待次数。"},
{from:"la-basis",to:"la-coordinates",type:"connects",reason:"基保证表示存在且唯一，有序基把这些系数组成坐标。"},
{from:"la-kernel",to:"la-injectivity",type:"connects",reason:"在线性假设下，两输入相同输出等价于它们的差在核内。"},
{from:"la-kernel",to:"la-image",type:"contrast",reason:"核位于输入空间，记录被消灭的方向；像位于输出空间，记录可到达的结果。"},
{from:"la-projection",to:"la-orthogonal-projection",type:"contrast",reason:"P²=P只保证重复投影不变；正交投影还要求残差垂直像空间，才有最近性。"},
{from:"la-basis",to:"la-orthonormal-basis",type:"contrast",reason:"一般基只需独立且生成；标准正交基另外选择内积并要求方向正交且归一化。"},
{from:"la-orthogonal-projection",to:"la-least-squares",type:"connects",reason:"列空间中的最近输出由正交投影确定，输入是否唯一还取决于核。"},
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
export function readingStatus(n:Knowledge){if(isFreshmanId(n.id)&&freshmanArticleMeta.has(n.id)){const a=freshmanArticleMeta.get(n.id)!;return a.available?"深度讲解 · 已接入":a.optional?"可选拓展 · 正文待补":"概览可读 · 正文待补";}if(physicsArticleMeta.has(n.id))return "深度讲解 · 已接入";return hasDeepLesson(n.id)?"深度讲解已补全":n.sample?"讲解示例 · 深度详解待补":n.kind==="chapter"||n.kind==="group"||n.kind==="course"?"框架已整理":"概览可读 · 深度详解待补";}
