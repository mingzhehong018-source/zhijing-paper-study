import { findKnowledge, readingNeighboursOf } from "@/lib/ink/content";
import { statisticsSourceFor } from "@/lib/ink/mth113-curriculum";
import { statisticsBridges } from "@/lib/ink/statistics-reading";

export default function StatisticsAdvance({selected,practiceHref}: {selected: string;practiceHref?:string}) {
  const {previous, next} = readingNeighboursOf(selected) ?? {};
  const current = findKnowledge(selected);
  const nextWeek = next && statisticsSourceFor(next.id)?.week;
  return <nav className="stats-advance" aria-label="课程阅读顺序">
    {next && statisticsBridges[next.id] && <p>{statisticsBridges[next.id]}</p>}
    <a className="primary-button" rel={next?"next":undefined} href={"/study?concept="+(next?.id??"mth113")}>
      {next ? (next.parent!==current.parent && nextWeek ? "接着读 Week "+nextWeek+" · " : "下一篇 · ")+next.title : "完成 Week 1–10 · 回到课程目录"}
    </a>
    <div className="stats-reader-return">
      {previous && <a rel="prev" href={"/study?concept="+previous.id}>上一篇 · {previous.title}</a>}
      <a href={"/study?concept="+current.parent}>本周目录</a>
      <a href={"/?concept="+selected}>在图谱中定位</a>
      {practiceHref && <a href={practiceHref}>做对应练习</a>}
    </div>
  </nav>;
}
