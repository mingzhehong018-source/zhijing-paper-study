import { quoteIn, filled } from './contracts.mjs';

export function readerSections(article, bridge) {
  return article.sections.map(section => ({
    id: section.id,
    title: section.title,
    blocks: section.blocks.flatMap(({id,type,text}) => {
      const block = {id,type,text};
      if (bridge?.sectionId !== section.id || bridge.blockId !== id) return [block];
      return [block, {id:'integration-before',type:'p',text:bridge.before},
        {id:'integration-after',type:'p',text:bridge.after}];
    })
  }));
}

export function judge({version, outcomes, probes, sections, fact, reader, grade}) {
  const paragraphs = new Map(sections.flatMap(s => s.blocks).map(b => [b.id,b.text]));
  const issues = [];
  function locate(value) { return quoteIn(value?.quote, paragraphs.get(value?.blockId)); }
  function find(items, id) {
    const matches = Array.isArray(items) ? items.filter(x => x?.id === id) : [];
    return matches.length === 1 ? matches[0] : null;
  }
  if (fact.version !== version || !Array.isArray(fact.issues) || !fact.issues.every(filled)) {
    issues.push('事实审校记录缺损或版本不匹配');
  } else {
    issues.push(...fact.issues);
  }
  for (const item of outcomes) {
    const check = find(fact.checks, item.id);
    if (check?.decision !== 'pass' || !filled(check.reason) || !locate(check)) {
      issues.push(`复核必保能力 ${item.id}（${item.text}）${filled(check?.reason) ? '。'+check.reason : '。该项缺少可定位的正文和推理依据。'}`);
    }
  }
  if (reader.version !== version || grade.version !== version) issues.push('试读记录与候选版本不匹配');
  for (const probe of probes) {
    const answer = find(reader.answers, probe.id);
    const judgment = find(grade.checks, probe.id);
    if (!locate(answer) || !filled(answer?.answer) || answer?.blockage !== '' ||
        judgment?.decision !== 'pass' || !filled(judgment.reason)) {
      issues.push('试读在对应能力的推理迁移上缺少足够的正文依据（' + probe.outcomeIds.join(', ') + '）');
    }
  }
  return [...new Set(issues)];
}
