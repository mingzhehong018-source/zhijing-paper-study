"use client";

import { useEffect, useState } from "react";
import { examMethods, examWeeks, examQuestionId } from "@/lib/ink/mth113-exam";
import { MathText } from "./math-text";
import ExamReview from "./exam-review";
import "./probability-practice.css";

const practiceWeeks = examWeeks.map(({ week, title, questions }) => ({
  week,
  title,
  questions: questions.map((question, index) => ({
    ...question,
    id: examQuestionId(week, index + 1),
    number: index + 1,
    label: "W" + week + " Q" + (index + 1),
  })),
}));
const practiceQuestions = practiceWeeks.flatMap(week => week.questions);

export default function ProbabilityPractice({ selected, review }: { selected: string; review: boolean }) {
  const practiceHref = "/practice?concept=" + encodeURIComponent(selected);

  return (
    <main className="paper-page deep-study-page exam-workbook" lang="en">
      <div className="paper-topline">
        <a className="back-link" href={"/?concept=" + encodeURIComponent(selected)}>Course map</a>
        <span>MTH113 / Probability and Statistics</span>
      </div>
      <article className="deep-article exam-leaf" aria-labelledby="practice-title">
        <header className="deep-heading" id="practice-top">
          <h1 id="practice-title">{review ? "Exam Review" : "Practice Workbook"}</h1>
        </header>
        <nav className="exam-modes" aria-label="Exam preparation">
          <a href={practiceHref} aria-current={!review ? "page" : undefined}>
            Practice <span lang="zh-CN">刷题</span>
          </a>
          <a href={practiceHref + "&mode=review"} aria-current={review ? "page" : undefined}>
            Exam Review <span lang="zh-CN">全课程复习</span>
          </a>
        </nav>
        {review ? <ExamReview practiceHref={practiceHref}/> : <PracticeWorkbook/>}
      </article>
    </main>
  );
}

function PracticeWorkbook() {
  const [weekNumber, setWeekNumber] = useState(1);
  const [jump, setJump] = useState("");

  useEffect(() => {
    function syncWeek() {
      const id = window.location.hash.slice(1);
      if (!id) setWeekNumber(1);
      const match = /^(?:week-|w)(\d+)(?:-q\d+)?$/.exec(id);
      if (!match || !practiceWeeks.some(week => week.week === Number(match[1]))) return;
      setWeekNumber(Number(match[1]));
      setJump(id);
    }
    syncWeek();
    window.addEventListener("hashchange", syncWeek);
    return () => window.removeEventListener("hashchange", syncWeek);
  }, []);

  useEffect(() => {
    if (!jump) return;
    const target = document.getElementById(jump);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
    setJump("");
  }, [jump]);

  const { week, title, questions } = practiceWeeks[weekNumber - 1];

  return (
    <>
        <nav className="exam-jumps" aria-label="Choose a tutorial week">
          <span className="exam-week-label" aria-hidden="true">Week</span>
          <ol>
            {practiceWeeks.map(({ week, title }) => (
              <li key={week}>
                <a href={"#week-" + week} aria-current={week === weekNumber ? "true" : undefined}
                  aria-label={"Week " + week + " • " + title} title={title}>
                  {week}
                </a>
              </li>
            ))}
          </ol>
          <a className="exam-summary-link" href="#type-summary">Question types</a>
        </nav>

        <section className="exam-week" key={week} aria-labelledby={"week-" + week}>
          <header className="exam-week-title">
            <h2 id={"week-" + week} tabIndex={-1}>{title}</h2>
            <span>{questions.length} questions</span>
          </header>
          <ol className="exam-questions">
            {questions.map(question => (
              <li key={question.id} id={question.id} tabIndex={-1}>
                <span className="exam-number" aria-hidden="true">{question.number}.</span>
                <div className="exam-question">
                  <p className="exam-prompt"><MathText text={question.prompt}/></p>
                  <details className="exam-answer">
                    <summary>
                      <span className="exam-answer-show">Show answer</span>
                      <span className="exam-answer-hide">Hide answer</span>
                      <span className="sr-only"> for question {question.number}</span>
                    </summary>
                    <div className="exam-answer-body lesson-callout">
                      <p className="exam-result"><MathText text={question.answer}/></p>
                      <ol className="exam-steps exam-worked-steps">
                        {question.steps.map(({work, reasonZh}) => (
                          <li key={work}>
                            <p className="exam-work"><MathText text={work}/></p>
                            <p className="exam-note" lang="zh-CN"><MathText text={reasonZh}/></p>
                          </li>
                        ))}
                      </ol>
                      <p className="exam-source">Adapted from Week {week} Tutorial, Q{question.source}</p>
                    </div>
                  </details>
                </div>
              </li>
            ))}
          </ol>
          <div className="exam-pagination">
            {week > 1 && <a href={"#week-" + (week - 1)}>Previous week</a>}
            {week < practiceWeeks.length && <a href={"#week-" + (week + 1)}>Next week</a>}
          </div>
        </section>

        <section className="exam-type-summary" aria-labelledby="type-summary">
          <header>
            <h2 id="type-summary" tabIndex={-1}>Question Types</h2>
            <a href="#practice-top">Back to practice</a>
          </header>
          <div className="exam-methods">
            {Object.entries(examMethods).map(([type, method]) => (
              <details key={type} className="exam-method">
                <summary>{method.title}</summary>
                <div className="exam-method-body">
                  <p className="exam-cue"><MathText text={method.cue}/></p>
                  <p className="exam-note" lang="zh-CN"><MathText text={method.cueZh}/></p>
                  <ol className="exam-steps">
                    <li><MathText text={method.first}/></li>
                    {method.steps.map(step => <li key={step}><MathText text={step}/></li>)}
                  </ol>
                  <div className="exam-review-links">
                    {practiceQuestions.filter(question => question.type === type).map(question => (
                      <a href={"#" + question.id} key={question.id}>{question.label}</a>
                    ))}
                    <a href={"/study?concept=" + method.concept}>Review concept</a>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>
    </>
  );
}
