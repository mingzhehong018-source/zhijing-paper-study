const isText = value => typeof value === 'string' && Boolean(value.trim());

export function hasPassage(page, reference, { beforeWorkedExample = false } = {}) {
  if (!isText(reference?.quote)) return false;
  if (reference.section === 'lead') return page.lesson.lead.includes(reference.quote);
  if (reference.section === 'formal-definition') return page.definition?.includes(reference.quote) ?? false;
  const index = page.lesson.sections.findIndex(section => section.id === reference.section);
  if (index < 0) return false;
  const exampleIndex = page.lesson.sections.findIndex(section => section.id === 'worked-example');
  if (beforeWorkedExample && exampleIndex >= 0 && index >= exampleIndex) return false;
  const section = page.lesson.sections[index];
  function contains(value) {
    if (typeof value === 'string') return value.includes(reference.quote);
    return Boolean(value && typeof value === 'object' && Object.values(value).some(contains));
  }
  return [section.summary, section.blocks].some(contains);
}

export function reasoningReviewErrors(record, page) {
  if (record.protocol !== 2) return ['缺少第二版讲解设计与试读记录'];
  const errors = [];
  const plan = record.plan;
  for (const field of ['entryKnowledge', 'learningOutcome', 'openingQuestion', 'approach']) {
    if (!isText(plan?.[field])) errors.push('讲解设计缺少 ' + field);
  }
  for (const field of ['keyAssumption', 'boundaryCheck']) {
    if (!isText(record.math?.[field])) errors.push('数学审校缺少 ' + field);
  }

  const moves = plan?.moves;
  if (!Array.isArray(moves) || !moves.length) return [...errors, '缺少写稿前列出的关键推理'];
  const ids = new Set();
  const answers = Array.isArray(record.reader?.moves) ? record.reader.moves : [];
  for (const move of moves) {
    if (!isText(move?.id) || ids.has(move.id)) {
      errors.push('关键推理的编号缺失或重复');
      continue;
    }
    ids.add(move.id);
    for (const field of ['from', 'to', 'because', 'probe']) {
      if (!isText(move[field])) errors.push(move.id + ' 缺少 ' + field);
    }
    const matches = answers.filter(answer => answer?.id === move.id);
    if (matches.length !== 1) {
      errors.push(move.id + ' 需要一条试读回答');
    } else {
      const answer = matches[0];
      if (!isText(answer.explanation)) errors.push(move.id + ' 缺少用自己的话写出的推理');
      if (!hasPassage(page, answer, { beforeWorkedExample: true })) {
        errors.push(move.id + ' 在例题之前找不到回答所用的正文依据');
      }
    }
  }
  if (answers.some(answer => !ids.has(answer?.id))) errors.push('试读引用了不存在的推理编号');

  const reader = record.reader;
  if (!isText(reader?.openingAnswer) || !hasPassage(page, reader.openingEvidence, { beforeWorkedExample: true })) {
    errors.push('正文缺少开篇疑问的可定位回答');
  }
  const transfer = reader?.transfer;
  if (!ids.has(transfer?.move) || !isText(transfer?.changed) || !hasPassage(page, transfer, { beforeWorkedExample: true })) {
    errors.push('变式需记录改了什么、检验哪一步，以及正文依据');
  }
  return errors;
}
