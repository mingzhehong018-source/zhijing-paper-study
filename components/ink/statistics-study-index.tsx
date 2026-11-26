import { childrenOf, findKnowledge } from "@/lib/ink/content";
import { statisticsSourceFor, statisticsWeekRangeFor } from "@/lib/ink/mth113-curriculum";
import { trailMapHref } from "@/lib/ink/learning-trails";
import Glyph from "./glyph";

const introductions: Record<string,string> = {
  "mth113":"你在校门口记录了八个人的通勤时间。这八个数能告诉你他们今天走了多久。要用它们说出全校学生平常走多久，还缺一个理由。这门课就从这段距离开始。",
  "stats-data-chance":"一份记录告诉你已经发生了什么。要谈下一次会发生什么，先看清数据的来处，再为可能发生的事件建立模型。",
  "stats-random-variables":"一次投篮可以记成进或没进，一趟通勤可以记成分钟。把结果变成数以后，概率如何分布在这些数上？",
  "stats-counting-models":"同一部电话响了三次。固定十分钟数来电、数到首次接通，记录的是两种不同的随机量。",
  "stats-continuous-models":"两次来电相隔多久？同学的身高差多少？都可以连续取值，产生它们的机制却决定了曲线该是什么形状。",
  "stats-inference":"Week 9 用一份样本估计总体里未知的量，并交代估计有多不确定。Week 10 多看一列信息，研究给定广告费时的平均销量如何变化。先把这两个问题分开，再看它们怎样接起来。",
  "stats-week-1":"同一组八人的通勤记录，先要说清它代表谁。把记录排开，才能看到中心在哪里、中间一半有多宽，以及一次很慢的通勤会改变什么。",
  "stats-week-2":"先确定哪些结果算事件，再给它们分配概率。条件概率把比较范围缩到已知的那组，贝叶斯公式再沿着证据倒查原因。",
  "stats-week-3":"把两单配送的日志变成迟到次数：先看每种次数有多常见，再求长期平均与波动。用 0 和 1 来计数时，平均可以按单相加，波动还取决于两单会不会一起迟到。",
  "stats-week-4":"沿同一条等待时间曲线，正着读概率，倒着找承诺时间，再把每段概率加上时间权重来算平均。",
  "stats-week-5":"一次质检写成 0 或 1。固定抽若干件时，全批坏件数有了自己的分布，由它反推怎样抽样才更可能发现缺陷。",
  "stats-week-6":"可以固定十分钟数来电，也可以数到第一通成交为止。先问什么量固定、什么量随机，再从机制选模型。",
  "stats-week-7":"均匀模型用相同长度换相同面积。正态模型先用标准差换刻度，再沿同一条标准曲线读面积。",
  "stats-week-8":"先用概率要求反推规格阈值，再看等待模型。指数尾概率从泊松的零次事件得来，剩余等待如何分布取决于到达风险是否恒定。",
  "stats-week-9":"只测了 64 颗电池，怎么说整条线的平均续航？先看每次重抽、重新算出的 sample mean 会怎么变。这个 sampling distribution 给下一步的 confidence interval 提供依据。",
  "stats-week-9-intervals":"抽了 64 颗电池，平均续航 51 小时。这个数字能告诉工厂多少？四篇沿着同一条生产线走：先理解一个范围是怎么来的，再分别估平均时长和未达标比例，最后算下一次该抽多少颗。",
  "stats-confidence":"从一批电池的 51 小时出发，构造一条区间，再解释 95% 在重复抽样时指什么。",
  "stats-ci-mean":"沿用 64 颗电池。已知或需要估计单颗续航的波动时，分别该给 51 小时留多宽？",
  "stats-ci-proportion":"把同一条生产线的问题改成「有多少电池不达标」。保留估计值加减半宽，换算比例的波动。",
  "stats-sample-size":"上次半宽 1.96 小时，下次想缩到 1 小时。从目标反推 sample size。",
  "stats-week-10":"一家店有几周的广告费和销量。回到下一周，给定广告费，平均大概卖多少？用同一组三个点走完选线、预测、评价拟合和检查假设。",
};
const chapterDefinitions: Record<string, { title: string; text: string }> = {
  "stats-inference": {
    title: "Statistical Inference",
    text: "Statistical inference uses sample data to draw conclusions about an underlying population or data-generating process, while accounting for uncertainty under a sampling design or statistical model.",
  },
  "stats-week-9": {
    title: "Statistical Inference",
    text: "Statistical inference uses a statistic computed from a sample to learn about a population parameter. Its sampling distribution describes the uncertainty that comes from drawing a different sample.",
  },
  "stats-week-9-intervals": {
    title: "Confidence Interval",
    text: "A confidence interval is constructed from a sample by a procedure designed to cover a population parameter at a specified long-run rate under the method’s assumptions.",
  },
  "stats-week-10": {
    title: "Simple Linear Regression",
    text: "Simple linear regression models the mean of a response variable as a straight-line function of one explanatory variable. Least squares fits the line by minimising the sum of squared vertical differences from the observed points.",
  },
};
export default function StatisticsStudyIndex({selected}:{selected:string}){
  const node=findKnowledge(selected), children=childrenOf(selected);
  let first=children[0];
  while(first && ["chapter","group"].includes(first.kind)) first=childrenOf(first.id)[0];
  const week=statisticsSourceFor(selected)?.week;
  const definition=chapterDefinitions[selected];
  const lead=introductions[selected] || (first && first.description);
  return <main className="paper-page stats-index">
    <div className="paper-topline"><a className="back-link" href={node.parent?`/study?concept=${node.parent}`:`/?concept=${selected}`}><Glyph name="back" size={16}/>{node.parent?findKnowledge(node.parent).title:"知识图谱"}</a><span>MTH113{week?` / Week ${week}`:""}</span></div>
    <article><header><h1>{node.title}</h1><p className="stats-subtitle">{node.zh}</p><p className="stats-intro">{lead}</p>
      {definition && <section className="stats-definition" aria-labelledby="stats-topic-definition"><h2 id="stats-topic-definition">{definition.title}</h2><p lang="en">{definition.text}</p></section>}
      <div className="stats-start-actions">
        {first && <a className="primary-button" href={"/study?concept="+first.id}>{node.kind==="course"?"从 Week 1 开始":"从 "+first.title+" 开始"}</a>}
        {node.kind==="course" && <a href={trailMapHref(node.id)}>专题案例 · 从 100 单配送估计超时率</a>}
      </div>
    </header><nav className="stats-contents" aria-label="知识学习目录"><h2>{node.kind==="course"?"Course Sequence":node.kind==="chapter"?"Topics by week":"Concepts"}</h2>
    {children.map((child,i)=>{
      const range=statisticsWeekRangeFor(child.id), w=statisticsSourceFor(child.id)?.week;
      const marker=range?`W${range[0]}–${range[1]}`:child.kind==="group"?`W${w}`:String(i+1).padStart(2,"0");
      return <a key={child.id} href={`/study?concept=${child.id}`}><span className="stats-number">{marker}</span><div><strong>{child.title}</strong><p>{introductions[child.id] || child.description.replace(/^Week \d+ · /,"")}</p></div><Glyph name="arrow" size={18}/></a>;
    })}</nav></article>
  </main>;
}
