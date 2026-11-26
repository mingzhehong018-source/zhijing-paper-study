import { courseFor, findKnowledge, prerequisitesOf } from "./content";
import type { DeepLesson, LessonBlock } from "./lesson-types";
import { statisticsDefinitions } from "./statistics-definitions";

export const readingHelpModes = {
  intuition: {
    label: "理清直觉",
    instruction: "先用一句话说清这个知识点在解决什么问题。给一个最小的具体例子，再把例子的每一步对应到正式定义或定理。条件与结论分别是什么？",
  },
  reasoning: {
    label: "拆开推导",
    instruction: "先说这段要证明什么。按原文顺序解释关键跳步，每步写出用到的定义、条件或已知结论。如果当前材料缺少我要问的步骤，先请我贴出那一行。",
  },
  prerequisite: {
    label: "找前置卡点",
    instruction: "先找这个问题最可能涉及的一项前置知识，说明它在这里做什么。把它当作待验证的线索。先用一句短问请我解释关键想法，等我回答后再判断是否该回顾它。选择的知识点和图谱关系不能说明我的掌握程度。",
  },
} as const;

export type ReadingHelpMode = keyof typeof readingHelpModes;
export const readingQuestionLimit = 600;
const excerptLimit = 6400;

export function makeReadingHelp(
  lesson: DeepLesson,
  options: { sectionId: string; mode: ReadingHelpMode; question: string; origin: string },
) {
  const node = findKnowledge(lesson.id);
  const course = courseFor(lesson.id);
  const section = lesson.sections.find(item => item.id === options.sectionId);
  const anchor = section ? `#${encodeURIComponent(section.id)}` : "";
  const path = `/study?concept=${encodeURIComponent(lesson.id)}${anchor}`;
  const [start, end] = lesson.sourcePages;
  const firstPdfPage = start + course.pdfOffset;
  const pageRange = start === end ? firstPdfPage : `${firstPdfPage}–${end + course.pdfOffset}`;
  const source = `${course.noteTitle}，PDF 第 ${pageRange} 页`;
  const prerequisites = prerequisitesOf(lesson.id);
  const definition = course.code === "MTH113" ? statisticsDefinitions[lesson.id.slice("stats-".length)] : undefined;
  const excerpt = section
    ? [section.summary, ...section.blocks.flatMap(blockText)]
    : [lesson.lead,
      definition ?? "",
      ...lesson.takeaways.map(text => `本篇要点：${text}`),
      ...lesson.sections.map(item => [item.zh, item.summary].filter(Boolean).join(" · "))];
  const question = options.question.trim().slice(0, readingQuestionLimit);

  return {
    anchor: anchor || "#lesson-title",
    source,
    prerequisites,
    prompt: [
      "请做我的数学学习助手。用中文解释，保留关键英文术语和数学符号。以我给出的讲解为起点，优先回答我的问题。",
      readingHelpModes[options.mode].instruction,
      "区分知径讲解节选和你补充的例子或推导。讲义页码供我回查，回答时以节选为依据。材料不足时说明还需要看哪一行。",
      `课程与概念：${course.code} · ${node.zh}（${node.title}）`,
      `阅读范围：${section ? `${section.zh}（${section.title}）` : "本篇概览"}`,
      `本篇讲义出处：${source}`,
      `知径页面：${options.origin}${path}`,
      prerequisites.length
        ? `图谱列出的直接前置：${prerequisites.map(item => `${item.zh}（${item.title}）`).join("、")}`
        : "图谱未列直接前置。",
      question ? `我的具体问题：${question}` : "",
      "知径讲解节选（页面内容已贴在下方）：",
      boundedExcerpt(excerpt),
    ].filter(Boolean).join("\n\n"),
  };
}

function blockText(block: LessonBlock): string[] {
  switch (block.type) {
    case "p": return [block.text];
    case "math": return [`${block.label ? `${block.label}：` : ""}$$${block.tex}$$`];
    case "callout": return [`${block.title}：${block.text}`];
    case "table": return [block.headers.join(" | "), ...block.rows.map(row => row.join(" | "))];
    case "proof": return [
      `${block.title}。已知：${block.given}；目标：${block.goal}`,
      ...block.steps.map(step => `${step.title}：${step.body} 依据：${step.why}`),
      block.conclusion,
    ];
    case "pause": return [block.question, block.answer];
    case "visual": return [];
  }
}

function boundedExcerpt(passages: string[]): string {
  const excerpt: string[] = [];
  let length = 0;
  let omitted = false;
  for (const passage of passages.filter(text => text.trim())) {
    if (length + passage.length + 2 > excerptLimit) {
      omitted = true;
      continue;
    }
    excerpt.push(passage);
    length += passage.length + 2;
  }
  if (omitted) excerpt.push("（篇幅较长，已省略部分段落。）");
  return excerpt.join("\n\n");
}
