import {chapterFor,courseFor,readingNeighboursOf} from "@/lib/ink/content";
import Glyph from "./glyph";

export default function ReadingNavigation({selected}:{selected:string}){
 const neighbours=readingNeighboursOf(selected);
 if(!neighbours)return null;
 const {previous,next}=neighbours,course=courseFor(selected);
 if(neighbours.optional){const chapter=chapterFor(selected);return <nav className="page-neighbours reading-neighbours" aria-label="可选拓展导航"><a href={`/study?concept=${chapter.id}`}><span>可选拓展 · 回到本章</span><strong>{chapter.title}</strong><small>查看本章知识与主线入口</small></a><a href={`/?concept=${selected}`}><span>继续自由探索 <Glyph name="arrow" size={15}/></span><strong>回到知识图谱</strong><small>这篇拓展不计入默认阅读顺序</small></a></nav>;}
 return <nav className="page-neighbours reading-neighbours" aria-label="知识点阅读顺序">
  {previous?<a rel="prev" href={`/study?concept=${previous.id}`}><span>上一个知识点</span><strong>{previous.title}</strong><small>{previous.zh}</small></a>:<span/>}
  {next?<a rel="next" href={`/study?concept=${next.id}`}><span>下一个知识点 <Glyph name="arrow" size={15}/></span><strong>{next.title}</strong><small>{next.zh}</small></a>:<a href={`/?concept=${course.root.id}`}><span>本课程主线阅读结束</span><strong>回到知识图谱</strong><small>{course.code} · {course.root.zh}</small></a>}
 </nav>;
}
