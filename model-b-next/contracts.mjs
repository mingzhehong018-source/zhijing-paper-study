const suppliedText = (value, max, code, required = true) => {
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) throw Error(code);
  return value.trim();
};
export const filled = value => typeof value === 'string' && Boolean(value.trim());
export const list = value => Array.isArray(value) && value.length > 0;
export const validId = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,99}$/u.test(value);
export const ensure = (condition, code) => { if (!condition) throw Error(code); };
export const quoteIn = (quote, text) => filled(quote) && quote.length >= 8 &&
  typeof text === 'string' && text.includes(quote);

function uniqueIds(items) {
  return items.every(item => validId(item?.id)) && new Set(items.map(item => item.id)).size === items.length;
}

function safeSourceUrl(value = '') {
  if (!value) return '';
  const url = new URL(suppliedText(value, 3000, 'input_source_url'));
  ensure(['http:', 'https:'].includes(url.protocol) && !url.username && !url.password, 'input_source_url');
  return url.href;
}

export function normalizeInput(raw) {
  ensure(raw && typeof raw === 'object', 'input_invalid');
  const pack = raw.materialPack ?? raw;
  const topic = suppliedText(raw.topic ?? raw.direction ?? pack.goal, 1500, 'input_topic_required');
  const courseId = pack.courseId ?? raw.courseCode ?? 'model-b-next';
  const targetNodeId = pack.targetNodeId ?? raw.conceptId ?? 'topic';
  ensure(validId(courseId) && validId(targetNodeId), 'input_course_or_node_id');
  const records = [];
  function add(item) {
    records.push({
      id: item.id, title: suppliedText(item.title, 500, 'input_source_title'),
      locator: suppliedText(item.locator ?? '提交全文', 500, 'input_source_locator'),
      url: safeSourceUrl(item.url), excerpt: suppliedText(item.excerpt, 80_000, 'input_material_text')
    });
  }
  ensure(Array.isArray(pack.evidence ?? []) && Array.isArray(raw.uploads ?? []) &&
    Array.isArray(raw.records ?? []), 'input_material_list');
  for (const source of pack.evidence ?? []) {
    if (source.verified === false || source.verificationStatus === 'unverified') continue;
    if (list(source.excerpts)) {
      for (const passage of source.excerpts) add({
        ...source, id: source.id + ':' + passage.id, locator: passage.locator ?? passage.location ?? source.locator,
        excerpt: passage.text ?? passage.excerpt
      });
    } else {
      add({ ...source, excerpt: source.excerpt ?? source.summary });
    }
  }
  for (const [index, upload] of (raw.uploads ?? []).entries()) {
    add({ id: 'upload-' + (index + 1), title: upload.name, excerpt: upload.text, locator: '上传文件全文' });
  }
  for (const item of raw.records ?? []) add(item);
  ensure(records.length <= 40 && uniqueIds(records) &&
    records.reduce((total, current) => total + current.excerpt.length, 0) <= 180_000, 'input_material_budget');
  const graph = raw.graph ?? pack.graph ?? { nodes: [{id:targetNodeId, title:topic}], edges: [] };
  ensure(list(graph.nodes) && graph.nodes.length <= 100 && uniqueIds(graph.nodes) &&
    graph.nodes.some(node => node.id === targetNodeId) && Array.isArray(graph.edges) && graph.edges.length <= 500 &&
    graph.edges.every(edge => graph.nodes.some(n => n.id === (edge.source ?? edge.from)) &&
      graph.nodes.some(n => n.id === (edge.target ?? edge.to))), 'input_graph_links');
  ensure(Buffer.byteLength(JSON.stringify(graph)) <= 100_000, 'input_graph_budget');
  const baselineCapabilities = raw.baselineCapabilities ?? [];
  ensure(Array.isArray(baselineCapabilities) && baselineCapabilities.length <= 12 &&
    baselineCapabilities.every(item => filled(item) && item.length <= 500), 'input_baseline');
  const sourcePages = raw.sourcePages ?? pack.sourcePages;
  if (sourcePages != null) {
    ensure(Array.isArray(sourcePages) && sourcePages.length===2 &&
      sourcePages.every(page=>Number.isSafeInteger(page) && page>0) && sourcePages[0]<=sourcePages[1],
    'input_source_pages');
  }
  return {
    courseId, targetNodeId, topic, graph, records, baselineCapabilities,
    language: suppliedText(raw.language ?? '简体中文', 40, 'input_language'),
    foundation: suppliedText(raw.foundation ?? pack.entryKnowledge ?? '初次学习此主题，具备一般中学基础', 1500, 'input_foundation'),
    scope: suppliedText(raw.scope ?? '', 1500, 'input_scope', false),
    ...(sourcePages ? {sourcePages} : {})
  };
}

export function validateResearch(value, records) {
  const method = Array.isArray(value.method) ? value.method.map(item => item?.text ?? item)
    .filter(filled).join('\n') : value.method;
  ensure(filled(value.title) && filled(value.goal) && filled(method) &&
    list(value.reasoning) && value.reasoning.every(filled) && list(value.outcomes) &&
    value.outcomes.length <= 10 &&
    Array.isArray(value.gaps) && value.gaps.every(g => filled(g?.text) && typeof g.blocking === 'boolean') &&
    value.outcomes.every(o => filled(o?.text) && list(o.sourceIds)), 'research_contract');
  ensure(value.outcomes.every(o => o.sourceIds.every(id => records.some(record => record.id === id))),
    'research_source_id');
  const experiment = value.experiment;
  ensure(experiment === null || experiment && ['bottleneck','prediction','variable','observable','inference','boundary']
    .every(key => filled(experiment[key]) || list(experiment[key]) && experiment[key].every(filled)),
  'research_experiment_contract');
  const outcomes = value.outcomes.map(({text,sourceIds},index) => ({id:'outcome-'+(index+1),text,sourceIds}));
  return {...value,method,outcomes,experiment:experiment && Object.fromEntries(Object.entries(experiment)
    .map(([key,item])=>[key,Array.isArray(item) ? item.join('，') : item]))};
}

export function validateLock(value, outcomes) {
  const probes = value.probes;
  ensure(list(probes) && probes.length <= 12 && uniqueIds(probes) &&
    probes.every(p => filled(p.question) && filled(p.criterion) && list(p.outcomeIds) &&
      p.outcomeIds.every(id => outcomes.some(o => o.id === id))) &&
    outcomes.every(o => probes.some(p => p.outcomeIds.includes(o.id))), 'acceptance_contract');
  return probes;
}

export function validateArticle(article, records) {
  ensure(filled(article.title) && filled(article.lead) &&
    list(article.sections) && article.sections.length <= 24 && uniqueIds(article.sections) &&
    Array.isArray(article.takeaways) && article.takeaways.every(filled), 'article_contract');
  const blocks = article.sections.flatMap(section => {
    ensure(filled(section.title) && list(section.blocks), 'article_section_contract');
    return section.blocks;
  });
  ensure(blocks.length <= 160 && uniqueIds(blocks) && blocks.some(b => b.type === 'p') &&
    blocks.every(b => filled(b.text) && b.text.length <= 15_000 && ['p','math'].includes(b.type) &&
      Array.isArray(b.sourceIds) && b.sourceIds.every(id => records.some(record => record.id === id))),
  'article_block_contract');
  ensure(article.experimentSectionId === null || article.sections.some(s => s.id === article.experimentSectionId),
    'article_experiment_section_unknown');
  // Keep only the student contract. Model-generated source notes and answer fields stay out of the projection.
  return {
    title: article.title, lead: article.lead, takeaways: article.takeaways,
    experimentSectionId: article.experimentSectionId,
    sections: article.sections.map(s => ({
      id: s.id, title: s.title,
      blocks: s.blocks.map(b => ({id:b.id, type:b.type, text:b.text, sourceIds:b.sourceIds}))
    }))
  };
}

export function deepLesson(article, {targetNodeId, records, graph, sourcePages}) {
  return {
    id: targetNodeId, lead: article.lead,
    minutes: Math.max(1, Math.ceil(article.sections.flatMap(s => s.blocks).reduce((sum,b) => sum + b.text.length,0) / 380)),
    sourcePages: sourcePages ?? null,
    sourceRefs: records.map(r => r.title + ' · ' + r.locator),
    sections: article.sections.map(s => ({
      id: s.id, title: s.title, zh: '', summary: '',
      blocks: s.blocks.map(b => b.type === 'math' ? {type:'math',tex:b.text} : {type:'p',text:b.text})
    })),
    takeaways: article.takeaways,
    connections: graph.edges.filter(e => (e.source ?? e.from) === targetNodeId)
      .map(e => ({id:e.target ?? e.to,reason:e.reason ?? e.label ?? ''}))
  };
}
