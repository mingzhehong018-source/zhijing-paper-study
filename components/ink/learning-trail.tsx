import {findKnowledge} from "@/lib/ink/content";
import {learningTrailFor, trailMapHref, trailStudyHref} from "@/lib/ink/learning-trails";
import Glyph from "./glyph";
import {MathText} from "./math-text";

export function LearningTrail({courseCode, rootId, selected}: {
  courseCode: string;
  rootId: string;
  selected: string;
}) {
  const trail = learningTrailFor(courseCode);
  if (!trail) return null;
  const stepIndex = Math.max(0, trail.steps.findIndex(step => step.id === selected));
  const step = trail.steps[stepIndex];
  const next = trail.steps[stepIndex + 1];
  const current = findKnowledge(step.id);
  const isStatistics = courseCode === "MTH113";

  return <main className="learning-trail">
    <div className="trail-topline">
      <a href={`/?concept=${rootId}`}><Glyph name="back" size={15}/>全课图谱</a>
      <span>{courseCode} {isStatistics?"专题案例":"学习路线"}</span>
    </div>
    <header className="trail-heading">
      <h1>{trail.title}</h1>
      <p><MathText text={trail.introduction}/></p>
    </header>
    <nav aria-label="路线知识点">
      <ol className="trail-stops">
        {trail.steps.map((item, index) => <li key={item.id} data-active={index === stepIndex || undefined}>
          <a href={trailMapHref(item.id)} aria-current={index === stepIndex ? "step" : undefined}>
            <span className="trail-dot" aria-hidden="true"/>
            <span className="trail-stop-label">{item.label}</span>
          </a>
          {index < trail.steps.length - 1 && <span className="trail-arrow" aria-hidden="true"/>}
        </li>)}
      </ol>
    </nav>
    <article className="trail-note" aria-labelledby="trail-concept-title">
      <header>
        <span className="trail-position">第 {stepIndex + 1} 站 / 共 {trail.steps.length} 站</span>
        <h2 id="trail-concept-title">{current.title}</h2>
        <p>{current.zh}</p>
      </header>
      <div className="trail-note-body">
        <p><MathText text={step.idea}/></p>
        {next && <div className="trail-reason">
          <a href={trailMapHref(next.id)}>为什么接着学「{next.label}」<Glyph name="arrow" size={16}/></a>
          <p>{step.nextReason}</p>
        </div>}
        <div className="trail-note-actions">
          <a className="primary-button" href={trailStudyHref(step.id)}>阅读详细讲解<Glyph name="book" size={15}/></a>
          <a href={`/?concept=${step.id}`}>在图谱中定位</a>
          {isStatistics && <a href="/study?concept=mth113">浏览全课</a>}
        </div>
      </div>
    </article>
  </main>;
}
