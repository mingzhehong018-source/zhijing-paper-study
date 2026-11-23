import { examMethods, examWeeks } from "@/lib/ink/mth113-exam";
import { MathText } from "./math-text";
import "./probability-practice.css";

const practiceWeeks = examWeeks.map(({ week, title, questions }) => ({
  week,
  title,
  questions: questions.map((question, index) => ({
    ...question,
    id: "w" + week + "-q" + (index + 1),
    number: index + 1,
    label: "W" + week + " · 第 " + (index + 1) + " 题",
  })),
}));
const practiceQuestions = practiceWeeks.flatMap(week => week.questions);

export default function ProbabilityPractice({ selected }: { selected: string }) {
  return (
    <main className="paper-page exam-workbook">
      <div className="paper-topline">
        <a className="back-link" href={"/?concept=" + encodeURIComponent(selected)}>返回图谱</a>
        <span>MTH113 / Week 1–10</span>
      </div>

      <div className="exam-leaf">
        <header className="exam-heading" id="practice-top">
          <h1 lang="en">Exam Practice</h1>
          <p>模板题 · {practiceQuestions.length} 道</p>
        </header>

        <nav className="exam-jumps" aria-label="跳到题目或总结">
          <ul>
            {practiceWeeks.map(({ week }) => (
              <li key={week}><a href={"#week-" + week}>W{week}</a></li>
            ))}
          </ul>
          <a className="exam-summary-link" href="#type-summary">跳到题型总结</a>
        </nav>

        {practiceWeeks.map(({ week, title, questions }) => (
          <section className="exam-week" key={week} aria-labelledby={"week-" + week}>
            <h2 id={"week-" + week} tabIndex={-1}><span>Week {week}</span> <span lang="en">{title}</span></h2>
            <ol className="exam-questions">
              {questions.map(question => (
                <li key={question.id} id={question.id} tabIndex={-1}>
                  <p className="exam-prompt"><MathText text={question.prompt}/></p>
                  <details className="exam-answer">
                    <summary>展开答案<span className="sr-only">（第 {question.number} 题）</span></summary>
                    <div className="exam-answer-body">
                      <p className="exam-result"><MathText text={question.answer}/></p>
                      <ol className="exam-steps">
                        {question.steps.map(step => <li key={step}><MathText text={step}/></li>)}
                      </ol>
                      <p className="exam-source">改编自 Week {week} Tutorial · Q{question.source}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section className="exam-type-summary" aria-labelledby="type-summary">
          <header>
            <h2 id="type-summary" tabIndex={-1}>题型总结</h2>
            <a href="#practice-top">回到题目</a>
          </header>
          {Object.entries(examMethods).map(([type, method]) => (
            <article key={type} className="exam-method">
              <h3 lang="en">{method.title}</h3>
              <p><strong>怎么认</strong> <MathText text={method.cue}/></p>
              <ol className="exam-steps">
                <li><MathText text={method.first}/></li>
                {method.steps.map(step => <li key={step}><MathText text={step}/></li>)}
              </ol>
              <div className="exam-review-links">
                {practiceQuestions.filter(question => question.type === type).map(question => (
                  <a href={"#" + question.id} key={question.id}>{question.label}</a>
                ))}
                <a href={"/study?concept=" + method.concept}>回看知识点</a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
