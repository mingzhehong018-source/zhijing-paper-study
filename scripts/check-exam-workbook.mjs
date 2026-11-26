import katex from "katex";
import { examMethods, examWeeks } from "../lib/ink/mth113-exam.ts";
import { statisticsLessonIds } from "../lib/ink/mth113-curriculum.ts";

const issues = [];
const uses = new Map();
const concepts = new Set(statisticsLessonIds);
let questionCount = 0;

function checkText(value, location) {
  if (typeof value !== "string" || !value.trim()) {
    issues.push(location + " is empty");
    return;
  }
  const parts = value.split("$");
  if (parts.length % 2 === 0) issues.push(location + " has unmatched $");
  for (let i = 1; i < parts.length; i += 2) {
    try {
      if (!parts[i].trim()) throw new Error("empty math");
      katex.renderToString(parts[i], { throwOnError: true, trust: false });
    } catch (error) {
      issues.push(location + ": " + error.message);
    }
  }
}

for (const [index, week] of examWeeks.entries()) {
  const label = "Week " + week.week;
  // The reader resolves week n at array index n - 1.
  if (week.week !== index + 1) issues.push(label + " is out of order");
  checkText(week.title, label + " title");
  if (!week.questions.length) issues.push(label + " has no questions");
  for (const [i, q] of week.questions.entries()) {
    const id = label + " workbook Q" + (i + 1);
    questionCount++;
    if (!Number.isInteger(q.source) || q.source < 1) issues.push(id + " has invalid tutorial question number");
    if (!Object.hasOwn(examMethods, q.type)) issues.push(id + " has unknown type " + q.type);
    uses.set(q.type, (uses.get(q.type) ?? 0) + 1);
    checkText(q.prompt, id + " prompt");
    checkText(q.answer, id + " answer");
    if (!q.steps.length) issues.push(id + " has no worked solution");
    for (const [j, step] of q.steps.entries()) {
      checkText(step.work, id + " step " + (j + 1));
      checkText(step.reasonZh, id + " explanation " + (j + 1));
    }
  }
}

for (const [type, method] of Object.entries(examMethods)) {
  if (!uses.has(type)) issues.push(type + " has no workbook question");
  if (!concepts.has(method.concept)) issues.push(type + " has unknown study link " + method.concept);
  for (const field of ["title", "cue", "cueZh", "first"]) checkText(method[field], type + "." + field);
  if (!method.steps.length) issues.push(type + " has no steps after its opening move");
  for (const step of method.steps) checkText(step, type + " method step");
}

const singletons = [...uses.values()].filter(count => count === 1).length;
console.log(examWeeks.length + " weeks, " + questionCount + " questions, " + Object.keys(examMethods).length + " methods, " + singletons + " methods with one question.");
if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
}
