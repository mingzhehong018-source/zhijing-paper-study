"use client";

import { useRef, useState } from "react";
import type { DeepLesson } from "@/lib/ink/lesson-types";
import { makeReadingHelp, readingHelpModes, readingQuestionLimit, type ReadingHelpMode } from "@/lib/ink/reading-help";
import Glyph from "./glyph";

export default function ReadingHelp({ lesson }: { lesson: DeepLesson }) {
  const [sectionId, setSectionId] = useState("");
  const [mode, setMode] = useState<ReadingHelpMode>("intuition");
  const [question, setQuestion] = useState("");
  const [origin, setOrigin] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [copying, setCopying] = useState(false);
  const preview = useRef<HTMLDetailsElement>(null);
  const promptField = useRef<HTMLTextAreaElement>(null);
  const initialised = useRef(false);
  const help = makeReadingHelp(lesson, { sectionId, mode, question, origin });

  function useCurrentSection() {
    if (initialised.current) return;
    initialised.current = true;
    setOrigin(window.location.origin);
    const section = lesson.sections.find(item => window.location.hash === `#${encodeURIComponent(item.id)}`);
    if (section) setSectionId(section.id);
  }

  async function copyPrompt() {
    setCopying(true);
    setCopyStatus("");
    try {
      await navigator.clipboard.writeText(help.prompt);
      setCopyStatus("已复制。打开 ChatGPT 后粘贴提问。");
    } catch {
      if (preview.current) preview.current.open = true;
      promptField.current?.focus();
      promptField.current?.select();
      setCopyStatus("内容已选中，你可以手动复制。");
    } finally {
      setCopying(false);
    }
  }

  return (
    <details className="reading-help" onToggle={event => { if (event.currentTarget.open) useCurrentSection(); }}>
      <summary>卡住了？问学习助手<Glyph name="plus" size={14}/></summary>
      <div className="reading-help-sheet">
        <p className="reading-help-intro">选一段卡住的讲解，带上原文和出处去 ChatGPT 提问。</p>
        <div className="reading-help-fields">
          <label>
            阅读范围
            <select value={sectionId} onChange={event => { setSectionId(event.target.value); setCopyStatus(""); }}>
              <option value="">本篇概览</option>
              {lesson.sections.map(section => <option key={section.id} value={section.id}>{lesson.id.startsWith("stats-") ? section.title : section.zh}</option>)}
            </select>
          </label>
          <label>
            提问角度
            <select value={mode} onChange={event => { setMode(event.target.value as ReadingHelpMode); setCopyStatus(""); }}>
              {Object.entries(readingHelpModes).map(([value, option]) => <option key={value} value={value}>{option.label}</option>)}
            </select>
          </label>
        </div>
        <label className="reading-help-question">
          你的具体问题 <span>选填</span>
          <textarea
            value={question}
            onChange={event => { setQuestion(event.target.value); setCopyStatus(""); }}
            maxLength={readingQuestionLimit}
            rows={2}
            placeholder="比如，这一步为什么必须用到这个条件？"
          />
        </label>
        <p className="reading-help-source"><a href={help.anchor}>定位原文</a><span>{help.source}</span></p>
        {mode === "prerequisite" && help.prerequisites.length > 0 && (
          <div className="reading-help-prerequisites">
            <p>图谱中的直接前置知识</p>
            <ul>{help.prerequisites.map(item => <li key={item.id}><a href={`/study?concept=${encodeURIComponent(item.id)}`}>{lesson.id.startsWith("stats-") ? item.title : item.zh}</a></li>)}</ul>
          </div>
        )}
        <details className="reading-help-preview" ref={preview}>
          <summary>查看将复制的内容</summary>
          <textarea ref={promptField} value={help.prompt} aria-label="待复制的提问" readOnly rows={7}/>
        </details>
        <div className="reading-help-actions">
          <button className="primary-button" type="button" disabled={copying} onClick={copyPrompt}>复制提问</button>
          <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">打开 ChatGPT</a>
        </div>
        <p className="reading-help-status" role="status">{copyStatus}</p>
      </div>
    </details>
  );
}
