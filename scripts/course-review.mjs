import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { load } from './load-course-module.mjs';

const { deepLessons } = load('lib/ink/lessons.ts');
const { findKnowledge, courseFor } = load('lib/ink/content.ts');
const { statisticsDefinitions } = load('lib/ink/statistics-definitions.ts');
const { statisticsPrerequisiteNotes } = load('lib/ink/statistics-reading.ts');
const dir = 'docs/editorial/reviews';
const digest = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');

function material(lesson) {
  const node = findKnowledge(lesson.id);
  const course = courseFor(lesson.id);
  return {
    course: course.code, source: course.noteTitle, pageOffset: course.pdfOffset,
    title: node.title, zh: node.zh, goal: node.description,
    prerequisites: node.prerequisites.map(id => {
      const n = findKnowledge(id);
      return [id, n.title, n.zh, statisticsPrerequisiteNotes[id]];
    }),
    definition: course.code === 'MTH113' ? statisticsDefinitions[lesson.id.slice('stats-'.length)] : undefined,
    lesson,
  };
}

const pages = new Map(deepLessons.map(lesson => [lesson.id, material(lesson)]));
const versions = Object.fromEntries([...pages].map(([id, page]) => [id, digest(page)]));
const [action = 'check', id] = process.argv.slice(2);
const read = file => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));

function reviewErrors(record, page, version) {
  const errors = [];
  if (record.version !== version) errors.push('审阅对应旧稿');
  for (const field of ['source', 'goal', 'prerequisites', 'reasoning', 'examplePurpose']) {
    if (!record[field]?.trim?.()) errors.push('缺少 ' + field);
  }
  for (const [role, fields] of Object.entries({
    math: ['check', 'result'],
    reader: ['question', 'answer', 'variation', 'variationAnswer', 'mode'],
  })) {
    const review = record[role];
    if (!['pass', 'return'].includes(review?.decision)) errors.push(role + ' 缺少决定');
    for (const field of fields) if (!review?.[field]?.trim?.()) errors.push(role + ' 缺少 ' + field);
    const section = page.lesson.sections.find(s => s.id === review?.section);
    const passages = section ? [section.summary, ...section.blocks.flatMap(b => Object.values(b))].flat(Infinity) : [];
    function contains(value) {
      if (typeof value === 'string') return value.includes(review.quote);
      return value && typeof value === 'object' && Object.values(value).some(contains);
    }
    if (!review?.quote?.trim?.() || !passages.some(contains)) errors.push(role + ' 引文在指定正文段落中找不到');
    if (review?.decision === 'return' && !review.fix?.trim?.()) errors.push(role + ' 缺少返修内容');
  }
  if (!['editor-simulation', 'independent-simulation', 'student'].includes(record.reader?.mode)) errors.push('试读来源未区分');
  return errors;
}

if (action === 'snapshot') {
  // Read-only output for inspecting a specific candidate.
  if (!pages.has(id)) throw new Error('Unknown lesson: ' + id);
  console.log(JSON.stringify({ version: versions[id], ...pages.get(id) }, null, 2));
} else if (action === 'read') {
  const page = pages.get(id);
  if (!page) throw new Error('Unknown lesson: ' + id);
  // The reader sees the teaching text without the writer's goals, verdicts or answer key.
  console.log(JSON.stringify({
    title: page.title, zh: page.zh, lead: page.lesson.lead, definition: page.definition,
    prerequisites: page.prerequisites.map(([, title, zh]) => ({ title, zh })),
    sections: page.lesson.sections, takeaways: page.lesson.takeaways,
  }, null, 2));
} else if (action === 'check' || action === 'status') {
  const baseline = read('legacy-baseline.json');
  const records = new Map();
  const issues = [];
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'legacy-baseline.json')) {
    const record = read(file);
    if (!pages.has(record.id) || file !== record.id + '.json') issues.push('无效记录 ' + file);
    else records.set(record.id, record);
  }
  for (const key of Object.keys(baseline)) if (!pages.has(key)) issues.push(key + ' 基线知识点缺失');
  const counts = {};
  for (const [key, page] of pages) {
    const original = baseline[key] === versions[key];
    const record = records.get(key);
    let state = '待复核';
    if (record) {
      const errors = reviewErrors(record, page, versions[key]);
      issues.push(...errors.map(error => key + ' ' + error));
      state = errors.length ? '证据无效' : record.math.decision === 'pass' && record.reader.decision === 'pass' ? '已审' : '退回';
    }
    if (!original && state !== '已审') issues.push(key + ' 新稿缺少同版双审通过证据');
    const total = counts[page.course] ??= {};
    total[state] = (total[state] ?? 0) + 1;
    if (action === 'status' && (id === key || id === page.course)) console.log(key, state);
  }
  console.table(counts);
  if (issues.length) {
    console.error(issues.join('\n'));
    process.exitCode = 1;
  }
} else {
  throw new Error('Expected check, status [course or lesson], read <lesson>, or snapshot <lesson>');
}
