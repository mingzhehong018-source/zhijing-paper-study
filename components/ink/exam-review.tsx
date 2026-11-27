"use client";

import { useEffect, useRef, useState } from "react";
import {
  mixedQuestions, reviewChecks, reviewTraps, reviewWeeks, test2Checks, test2Sampling,
} from "@/lib/ink/mth113-review";
import { MathText } from "./math-text";
import "./exam-review.css";

type Scope = "test2" | "full";
type QuizQuestion = (typeof mixedQuestions.full)[number];
type Attempt = "correct" | "guessed" | "missed" | "slow";
type Attempts = Record<string, Attempt>;

const storageKey = "zhijing-mth113-exam-review-v1";
const attemptLabels: Record<Attempt, string> = {
  correct: "Solid", guessed: "Guessed correctly", missed: "Missed", slow: "Over 4 minutes",
};

function formatTime(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export default function ExamReview({ practiceHref }: { practiceHref: string }) {
  const [scope, setScope] = useState<Scope>("test2");
  const [attempts, setAttempts] = useState<Attempts>({});
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}") as unknown;
      if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        setAttempts(Object.fromEntries(Object.entries(saved).filter(([, value]) =>
          value === "correct" || value === "guessed" || value === "missed" || value === "slow"
        )));
      }
    } catch {
      // Review remains usable when storage is unavailable.
    }
  }, []);

  function record(newAttempts: Attempts) {
    const updated = { ...attempts, ...newAttempts };
    setAttempts(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // Keep this session's feedback even when browser storage is blocked.
    }
  }

  const test2 = scope === "test2";
  const quickQuestions = test2 ? test2Checks : reviewChecks;
  const mixed = mixedQuestions[scope];
  const weekStatus = new Set<number>();
  const reminders = [
    ...quickQuestions.map((question, index) => ({ question, key: scope + "-quick-" + index })),
    ...mixed.map((question, index) => ({ question, key: scope + "-mixed-" + index })),
  ].flatMap(entry => {
    const attempt = attempts[entry.key];
    if (!attempt || attempt === "correct") return [];
    weekStatus.add(entry.question.week);
    return [{ ...entry, attempt }];
  });

  return (
    <div className="review">
      <section className="review-start" aria-label="Review scope">
        <div className="review-scope">
          <button type="button" aria-pressed={test2} onClick={() => setScope("test2")}>
            Class Test 2 <small>W5–10</small>
          </button>
          <button type="button" aria-pressed={!test2} onClick={() => setScope("full")}>
            Full Course <small>W1–10</small>
          </button>
        </div>
        <p className="review-intro" lang="zh-CN">
          {test2
            ? "按 Class Test 2 补充材料聚焦 W5–10。先练模型选择、样本统计量和回归结果解读。正式考试范围以课程通知为准。"
            : "复习十周讲义与 Tutorial。包含概率基础、随机变量、各类分布、置信区间和回归。"}
        </p>
        <div className="review-start-actions">
          <a className="review-button" href="#quick-check">Start the quick check</a>
          <a className="review-link" href="#review-map">Browse topics</a>
        </div>
      </section>

      <nav className="review-index" aria-label="Review sections">
        <a href="#quick-check">Quick Check</a>
        <a href="#review-map">Review Map</a>
        <a href="#common-traps">Common Traps</a>
        <a href="#mixed-practice">Mixed Practice</a>
        <a href="#last-look">Last Look</a>
      </nav>

      <section className="review-section" id="quick-check">
        <h2>Quick Check <span lang="zh-CN">闭卷摸底</span></h2>
        <p lang="zh-CN">六道起手题，约 10 分钟。选答案前先说出依据。拿不准就勾选猜测，答对也会记进 Last Look。</p>
        <ReviewQuiz key={scope + "-quick"} questions={quickQuestions} attemptKey={scope + "-quick"} record={record}/>
      </section>

      <section className="review-section" id="review-map">
        <h2>Review Map <span lang="zh-CN">按周速览</span></h2>
        <div className="review-map">
          {reviewWeeks.filter(week => !test2 || week.week >= 5).map(({ week, title, zh, topics }) => {
            const samplingOnly = test2 && week === 9;
            return (
              <details className="review-week" key={scope + "-" + week} id={"review-week-" + week}>
                <summary>
                  <span className="review-week-num">W{week}</span>
                  <span className="review-week-name">
                    {samplingOnly ? "Sampling Distributions & CLT" : title}
                    <small lang="zh-CN">{samplingOnly ? "抽样分布与中心极限定理" : zh}</small>
                  </span>
                  {weekStatus.has(week) && <span className="review-revisit">Revisit</span>}
                </summary>
                <dl>
                  {(samplingOnly ? test2Sampling : topics).map(([term, detail]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd lang="zh-CN"><MathText text={detail}/></dd>
                    </div>
                  ))}
                </dl>
                {samplingOnly ? (
                  <div className="review-start-actions">
                    <a className="review-link" href={practiceHref + "#w9-q1"}>Practise the sample mean</a>
                    <a className="review-link" href={practiceHref + "#w9-q2"}>Practise the CLT</a>
                  </div>
                ) : <a className="review-link" href={practiceHref + "#week-" + week}>Practise Week {week}</a>}
              </details>
            );
          })}
        </div>
      </section>

      <section className="review-section" id="common-traps">
        <h2>Common Traps <span lang="zh-CN">易错辨析</span></h2>
        <p lang="zh-CN">先在脑中区分两种问法，再展开检查自己应该写的第一行。</p>
        {reviewTraps.filter(trap => !test2 || trap.test2).map(trap => (
          <details className="review-trap" key={trap.title}>
            <summary>{trap.title}</summary>
            <p>{trap.cue}</p>
            <div className="review-contrast">
              {trap.cases.map(([question, first, reason]) => (
                <div key={question}>
                  <h3><MathText text={question}/></h3>
                  <p className="review-first"><MathText text={first}/></p>
                  <p lang="zh-CN"><MathText text={reason}/></p>
                </div>
              ))}
            </div>
          </details>
        ))}
      </section>

      <section className="review-section" id="mixed-practice">
        <h2>Mixed Practice <span lang="zh-CN">跨章节限时混练</span></h2>
        <p lang="zh-CN">{mixed.length} 道英文选择题，按每题 4 分钟计时。可以标记猜测或跳过，完成后统一查看答案。</p>
        <ReviewQuiz key={scope + "-mixed"} questions={mixed} attemptKey={scope + "-mixed"} record={record} timed/>
      </section>

      <section className="review-section" id="last-look">
        <h2>Last Look <span lang="zh-CN">考前最后一页</span></h2>
        <div className="review-exam-tips" lang="zh-CN">
          {test2 && <p>补充材料列出 25 道选择题、100 分钟。练习时按平均 4 分钟一题分配时间，卡住先标记，第二轮再回来。</p>}
          <p>读题先圈对象和阈值。写出事件再算尾概率，核对时间单位和分母。回归解释题最后检查残差方向、单位及是否外推。</p>
        </div>
        {reminders.length === 0 ? (
          <p lang="zh-CN">完成摸底或混练后，错题、猜对和超时题的提醒会出现在这里，并保留在当前浏览器。</p>
        ) : (
          <ul className="review-reminders">
            {reminders.map(({ question, key, attempt }) => (
              <li key={key}>
                <span>{attemptLabels[attempt]}</span>
                <strong><MathText text={question.takeaway}/></strong>
                <a className="review-link" href={"#review-week-" + question.week}
                  onClick={() => {
                    const week = document.getElementById("review-week-" + question.week);
                    if (week instanceof HTMLDetailsElement) week.open = true;
                  }}>Review W{question.week}</a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

type Answer = { option: number | null; guessed: boolean; elapsed: number };

function classify(answer: Answer, question: QuizQuestion): Attempt {
  if (answer.option !== question.correct) return "missed";
  if (answer.guessed) return "guessed";
  return answer.elapsed > 240 ? "slow" : "correct";
}

function ReviewQuiz({ questions, attemptKey, record, timed = false }: {
  questions: readonly QuizQuestion[];
  attemptKey: string;
  record: (newAttempts: Attempts) => void;
  timed?: boolean;
}) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [option, setOption] = useState<number | null>(null);
  const [guessed, setGuessed] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [itemStartedAt, setItemStartedAt] = useState(0);
  const [clock, setClock] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const current = questions[answers.length];
  const recent = showFeedback ? answers.at(-1) : undefined;
  const feedback = recent ? questions[answers.length - 1] : undefined;

  useEffect(() => {
    if (!timed || startedAt === null || finished) return;
    const timer = window.setInterval(() => setClock(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [timed, startedAt, finished]);

  function start() {
    setAnswers([]);
    setOption(null);
    setGuessed(false);
    setFinished(false);
    setShowFeedback(false);
    const now = Date.now();
    setStartedAt(now);
    setItemStartedAt(now);
    setClock(now);
    requestAnimationFrame(() => title.current?.focus());
  }

  function submit(selected: number | null) {
    if (!current) return;
    const now = Date.now();
    const answer = { option: selected, guessed, elapsed: (now - itemStartedAt) / 1000 };
    const updated = [...answers, answer];
    setAnswers(updated);
    setOption(null);
    setGuessed(false);
    setClock(now);
    setItemStartedAt(now);
    if (!timed) {
      record({ [attemptKey + "-" + answers.length]: classify(answer, current) });
      setShowFeedback(true);
    } else if (updated.length === questions.length) {
      record(Object.fromEntries(updated.map((item, index) =>
        [attemptKey + "-" + index, classify(item, questions[index])]
      )));
      setFinished(true);
    }
    requestAnimationFrame(() => title.current?.focus());
  }

  if (startedAt === null) {
    return <button type="button" className="review-button" onClick={start}>
      {timed ? "Start " + questions.length * 4 + "-minute practice" : "Begin 6 questions"}
    </button>;
  }

  if (finished) {
    const correct = answers.filter((answer, index) => answer.option === questions[index].correct).length;
    return (
      <div className="review-quiz">
        <h3 ref={title} tabIndex={-1}>{correct} / {questions.length} correct</h3>
        <p lang="zh-CN">展开解答核对起手和关键一步。错题、猜对和超时题已加到 Last Look。</p>
        <ol className="review-results">
          {answers.map((answer, index) => {
            const question = questions[index];
            const correct = answer.option === question.correct;
            return (
              <li key={question.prompt}>
                <details>
                  <summary>{correct ? "Correct" : answer.option === null ? "Skipped" : "Incorrect"} · W{question.week}
                    {answer.guessed && correct && " · Guessed"}
                    {timed && answer.elapsed > 240 && " · Over 4 minutes"}
                  </summary>
                  <p><MathText text={question.prompt}/></p>
                  <p><strong>Answer.</strong> <MathText text={question.options[question.correct]}/></p>
                  <p lang="zh-CN"><MathText text={question.why}/></p>
                </details>
              </li>
            );
          })}
        </ol>
        <div className="review-start-actions">
          <a className="review-link" href="#last-look">Open Last Look</a>
          <button type="button" className="review-link" onClick={start}>Try again</button>
        </div>
      </div>
    );
  }

  if (feedback && recent && recent.option !== null) {
    const correct = recent.option === feedback.correct;
    return (
      <div className="review-quiz">
        <h3 ref={title} tabIndex={-1}>{correct ? "Correct" : "Review this step"}</h3>
        <p><MathText text={feedback.prompt}/></p>
        <p><strong>Answer.</strong> <MathText text={feedback.options[feedback.correct]}/></p>
        <p lang="zh-CN"><MathText text={feedback.why}/></p>
        <button className="review-button" type="button" onClick={() => {
          setShowFeedback(false);
          if (!current) setFinished(true);
          requestAnimationFrame(() => title.current?.focus());
        }}>{current ? "Next question" : "See results"}</button>
      </div>
    );
  }

  if (!current) return null;
  const secondsLeft = Math.max(0, questions.length * 240 - Math.floor((clock - startedAt) / 1000));
  return (
    <form className="review-quiz" onSubmit={event => { event.preventDefault(); if (option !== null) submit(option); }}>
      <div className="review-quiz-top">
        <span>{answers.length + 1} of {questions.length}</span>
        {timed && <span aria-label="Time remaining">{secondsLeft ? formatTime(secondsLeft) : "Time’s up"}</span>}
      </div>
      <h3 ref={title} tabIndex={-1}><MathText text={current.prompt}/></h3>
      <fieldset className="review-options">
        <legend className="sr-only">Choose one answer</legend>
        {current.options.map((label, index) => (
          <label key={label}>
            <input type="radio" name={attemptKey} checked={option === index} onChange={() => setOption(index)}/>
            <span><MathText text={label}/></span>
          </label>
        ))}
      </fieldset>
      <label className="review-confidence">
        <input type="checkbox" checked={guessed} onChange={event => setGuessed(event.target.checked)}/>
        I’m guessing
      </label>
      <div className="review-start-actions">
        <button type="submit" className="review-button" disabled={option === null}>
          {timed ? current === questions.at(-1) ? "Submit practice" : "Save and continue" : "Check answer"}
        </button>
        {timed && <button type="button" className="review-link" onClick={() => submit(null)}>Skip question</button>}
      </div>
    </form>
  );
}
