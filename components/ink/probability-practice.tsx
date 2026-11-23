"use client";

import { useEffect, useState } from "react";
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
    label: "W" + week + " Q" + (index + 1),
  })),
}));
const practiceQuestions = practiceWeeks.flatMap(week => week.questions);

export default function ProbabilityPractice({ selected }: { selected: string }) {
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
    <main className="paper-page exam-workbook" lang="en">
      <div className="exam-leaf">
        <header className="exam-heading" id="practice-top">
          <a className="exam-map-link" href={"/?concept=" + encodeURIComponent(selected)}>Course map</a>
          <div className="exam-masthead">
            <div>
              <p>MTH113 / Probability and Statistics</p>
              <h1>Practice Workbook</h1>
            </div>
            <a className="exam-summary-link" href="#type-summary">Question types</a>
          </div>
        </header>

        <nav className="exam-jumps" aria-label="Choose a tutorial week">
          <ol>
            {practiceWeeks.map(({ week, title }) => (
              <li key={week}>
                <a href={"#week-" + week} aria-current={week === weekNumber ? "true" : undefined}
                  aria-label={"Week " + week + " • " + title} title={title}>
                  <span>Week</span> <strong>{String(week).padStart(2, "0")}</strong>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <section className="exam-week" key={week} aria-labelledby={"week-" + week}>
          <header className="exam-week-title">
            <h2 id={"week-" + week} tabIndex={-1}>{title}</h2>
            <span>{questions.length} questions</span>
          </header>
          <ol className="exam-questions">
            {questions.map(question => (
              <li key={question.id} id={question.id} tabIndex={-1}>
                <span className="exam-number" aria-hidden="true">{String(question.number).padStart(2, "0")}</span>
                <div className="exam-question">
                  <p className="exam-prompt"><MathText text={question.prompt}/></p>
                  <details className="exam-answer">
                    <summary>
                      <span className="exam-answer-show">Show answer</span>
                      <span className="exam-answer-hide">Hide answer</span>
                      <span className="sr-only"> for question {question.number}</span>
                    </summary>
                    <div className="exam-answer-body">
                      <p className="exam-result"><MathText text={question.answer}/></p>
                      <ol className="exam-steps">
                        {question.steps.map(step => <li key={step}><MathText text={step}/></li>)}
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
          <div className="exam-method-grid">
            {Object.entries(examMethods).map(([type, method]) => (
              <details key={type} className="exam-method">
                <summary>{method.title}</summary>
                <div className="exam-method-body">
                  <p className="exam-cue"><MathText text={method.cue}/></p>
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
      </div>
    </main>
  );
}
