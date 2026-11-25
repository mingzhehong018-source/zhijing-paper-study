import { childrenOf, findKnowledge } from "@/lib/ink/content";
import { statisticsSourceFor, statisticsWeekRangeFor } from "@/lib/ink/mth113-curriculum";
import Glyph from "./glyph";

const introductions: Record<string,string> = {
  "mth113":"你在校门口记录了八个人的通勤时间。这八个数能告诉你他们今天走了多久。要用它们说出全校学生平常走多久，还缺一个理由。这门课就从这段距离开始。",
  "stats-data-chance":"一份记录告诉你已经发生了什么。要谈下一次会发生什么，先看清数据的来处，再为可能发生的事件建立模型。",
  "stats-random-variables":"一次投篮可以记成进或没进，一趟通勤可以记成分钟。把结果变成数以后，概率如何分布在这些数上？",
  "stats-counting-models":"同一部电话响了三次。固定十分钟数来电、数到首次接通，记录的是两种不同的随机量。",
  "stats-continuous-models":"两次来电相隔多久？同学的身高差多少？都可以连续取值，产生它们的机制却决定了曲线该是什么形状。",
  "stats-inference":"再抽八个人，你会得到另一个平均数。理解这种波动，才能给估计附上不确定性，也才能判断一条拟合直线能说明什么。",
  "stats-week-1":"同一组八人的通勤记录，先要说清它代表谁。把记录排开，才能看到中心在哪里、中间一半有多宽，以及一次很慢的通勤会改变什么。",
};
export default function StatisticsStudyIndex({selected}:{selected:string}){
  const node=findKnowledge(selected), children=childrenOf(selected);
  let first=children[0];
  while(first && ["chapter","group"].includes(first.kind)) first=childrenOf(first.id)[0];
  const week=statisticsSourceFor(selected)?.week;
  const lead=introductions[selected] || (first && first.description);
  return <main className="paper-page stats-index">
    <div className="paper-topline"><a className="back-link" href={node.parent?`/study?concept=${node.parent}`:`/?concept=${selected}`}><Glyph name="back" size={16}/>{node.parent?findKnowledge(node.parent).title:"知识图谱"}</a><span>MTH113{week?` / Week ${week}`:""}</span></div>
    <article><header><h1>{node.title}</h1><p className="stats-subtitle">{node.zh}</p><p className="stats-intro">{lead}</p>
      {first&&<a className="primary-button" href={`/study?concept=${first.id}`}>开始阅读 · {first.zh}</a>}
    </header><nav className="stats-contents" aria-label="知识学习目录"><h2>{node.kind==="course"?"Chapters":node.kind==="chapter"?"Topics by week":"Concepts"}</h2>
    {children.map((child,i)=>{
      const range=statisticsWeekRangeFor(child.id), w=statisticsSourceFor(child.id)?.week;
      const marker=range?`W${range[0]}–${range[1]}`:child.kind==="group"?`W${w}`:String(i+1).padStart(2,"0");
      return <a key={child.id} href={`/study?concept=${child.id}`}><span className="stats-number">{marker}</span><div><strong>{child.title}</strong><p>{introductions[child.id] || child.description.replace(/^Week \d+ · /,"")}</p></div><Glyph name="arrow" size={18}/></a>;
    })}</nav></article>
  </main>;
}
