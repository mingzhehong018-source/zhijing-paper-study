export function prerequisiteErrors(knowledge, aliases) {
  const nodes = new Map(knowledge.map(node => [node.id, node]));
  const errors = [];
  const visiting = new Set();
  const visited = new Set();

  function visit(id) {
    visiting.add(id);
    for (const rawId of nodes.get(id).prerequisites) {
      const prerequisite = aliases[rawId] ?? rawId;
      if (!nodes.has(prerequisite)) {
        errors.push(id + ' 引用了缺失的前置节点 ' + rawId);
      } else if (visiting.has(prerequisite)) {
        const cycle = [...visiting];
        errors.push('前置关系循环：' + [...cycle.slice(cycle.indexOf(prerequisite)), prerequisite].join(' → '));
      } else if (!visited.has(prerequisite)) {
        visit(prerequisite);
      }
    }
    visiting.delete(id);
    visited.add(id);
  }

  for (const id of nodes.keys()) {
    if (!visited.has(id)) visit(id);
  }
  return errors;
}
