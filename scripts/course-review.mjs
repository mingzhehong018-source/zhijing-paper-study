import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomInt } from 'node:crypto';
import { load } from './load-course-module.mjs';
import { hasPassage, reasoningReviewErrors } from './course-reasoning-review.mjs';
import { prerequisiteErrors } from './course-prerequisites.mjs';

const { deepLessons } = load('lib/ink/lessons.ts');
const { findKnowledge, courseFor, knowledge, aliases, courseOptions, readingRouteOf } = load('lib/ink/content.ts');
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
const [action = 'check', id, ...args] = process.argv.slice(2);
const read = file => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));

function readerMaterial(page, beforeExample = false) {
  const { lead, sections, takeaways } = page.lesson;
  const exampleIndex = sections.findIndex(section => section.id === 'worked-example');
  return {
    title: page.title, zh: page.zh, lead, definition: page.definition,
    prerequisites: page.prerequisites.map(([, title, zh]) => ({ title, zh })),
    sections: beforeExample && exampleIndex >= 0 ? sections.slice(0, exampleIndex) : sections,
    takeaways: beforeExample ? undefined : takeaways,
  };
}

function readSnapshot(file) {
  const { version, ...page } = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!page.lesson?.id || digest(page) !== version) throw new Error('快照版本校验失败：' + file);
  return { version, page };
}

function writeComparison(beforeFile, afterFile, questionsFile, outputDir) {
  if (!beforeFile || !afterFile || !questionsFile || !outputDir) {
    throw new Error('Usage: compare <before.json> <after.json> <questions.json> <new-output-dir>');
  }
  const before = readSnapshot(beforeFile);
  const after = readSnapshot(afterFile);
  if (before.page.lesson.id !== after.page.lesson.id || before.version === after.version) {
    throw new Error('试读对照需要同一知识点的两个不同版本');
  }
  const questions = JSON.parse(fs.readFileSync(questionsFile, 'utf8'));
  if (!Array.isArray(questions) || !questions.length || questions.some(q => typeof q !== 'string' || !q.trim())) {
    throw new Error('Questions must be a nonempty JSON array of question strings');
  }

  fs.mkdirSync(outputDir);
  const versions = randomInt(2) === 0 ? [before, after] : [after, before];
  const mapping = {};
  for (const [index, label] of ['A', 'B'].entries()) {
    const snapshot = versions[index];
    const packet = { ...readerMaterial(snapshot.page, true), questions };
    fs.writeFileSync(path.join(outputDir, label + '.json'), JSON.stringify(packet, null, 2) + '\n');
    mapping[label] = { role: snapshot === before ? 'baseline' : 'candidate', version: snapshot.version };
  }
  fs.writeFileSync(path.join(outputDir, 'editor-key.json'), JSON.stringify(mapping, null, 2) + '\n');
}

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
    if (!hasPassage(page, review)) errors.push(role + ' 引文在指定正文段落中找不到');
    if (review?.decision === 'return' && !review.fix?.trim?.()) errors.push(role + ' 缺少返修内容');
  }
  if (!['editor-simulation', 'independent-simulation', 'student'].includes(record.reader?.mode)) errors.push('试读来源未区分');
  return errors;
}

if (action === 'snapshot') {
  // Read-only output for inspecting a specific candidate.
  if (!pages.has(id)) throw new Error('Unknown lesson: ' + id);
  console.log(JSON.stringify({ version: versions[id], ...pages.get(id) }, null, 2));
} else if (action === 'batch') {
  const outputDir = id;
  const ids = [...new Set(args)];
  if (!outputDir || !ids.length) throw new Error('Usage: batch <new-output-dir> <lesson-id> ...');
  for (const key of ids) {
    if (!pages.has(key)) throw new Error('Unknown lesson: ' + key);
  }
  fs.mkdirSync(outputDir);
  for (const key of ids) {
    const page = pages.get(key);
    const write = (suffix, data) =>
      fs.writeFileSync(path.join(outputDir, key + suffix), JSON.stringify(data, null, 2) + '\n');
    write('.snapshot.json', { version: versions[key], ...page });
    write('.reader.json', readerMaterial(page, true));
  }
} else if (action === 'read') {
  const page = pages.get(id);
  if (!page) throw new Error('Unknown lesson: ' + id);
  console.log(JSON.stringify(readerMaterial(page), null, 2));
} else if (action === 'compare') {
  writeComparison(id, ...args);
} else if (action === 'graph') {
  const issues = prerequisiteErrors(knowledge, aliases);
  if (issues.length) {
    console.error(issues.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('前置关系校验通过：' + knowledge.length + ' 个节点。');
    for (const course of courseOptions) {
      const route = readingRouteOf(course.id);
      const positions = new Map(route.map((node, index) => [node.id, index]));
      for (const node of route) {
        for (const id of node.prerequisites) {
          if (positions.get(aliases[id] ?? id) > positions.get(node.id)) {
            console.log(courseFor(node.id).code + ' 阅读顺序待复核：' + node.id + ' 的前置 ' + id + ' 排在后面');
          }
        }
      }
    }
  }
} else if (action === 'check' || action === 'status') {
  const baseline = read('legacy-baseline.json');
  const records = new Map();
  const issues = action === 'check' ? prerequisiteErrors(knowledge, aliases) : [];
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
      if (!original || record.protocol !== undefined) {
        errors.push(...reasoningReviewErrors(record, page));
      }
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
  throw new Error('Expected check, graph, status [course or lesson], batch <new-output-dir> <lesson-id> ..., read <lesson>, snapshot <lesson>, or compare <before.json> <after.json> <questions.json> <new-output-dir>');
}
