import {createHash} from 'node:crypto';

export function passageDigest(text) {
  return createHash('sha256').update(text, 'utf16le').digest('hex');
}

function splitsCharacter(text, offset) {
  return offset > 0 && offset < text.length &&
    /[\uD800-\uDBFF]/u.test(text[offset - 1]) && /[\uDC00-\uDFFF]/u.test(text[offset]);
}

export function isPassageRange(text, {start, end}) {
  return Number.isInteger(start) && Number.isInteger(end) &&
    start >= 0 && end > start && end <= text.length &&
    !splitsCharacter(text, start) && !splitsCharacter(text, end);
}

export function bindAnchor(node, span, sourceIds) {
  return {graphNodeId:node.id, passageDigest:passageDigest(node.text),
    start:span.start, end:span.end, quote:node.text.slice(span.start, span.end), sourceIds};
}

export function anchorMatches(node, decision) {
  const {span, anchor} = decision;
  if (!node || !span || !isPassageRange(node.text, span)) return false;
  // Older drafts may only carry the range, or the range and quote.
  if (!anchor) return true;
  return anchor.start === span.start && anchor.end === span.end &&
    anchor.quote === node.text.slice(span.start, span.end) &&
    (anchor.graphNodeId === undefined || anchor.graphNodeId === node.id) &&
    (anchor.passageDigest === undefined || anchor.passageDigest === passageDigest(node.text));
}

export function paragraphRange(text, {start, end}) {
  const preceding = text.slice(0,start);
  const following = text.slice(end);
  const nextBreak = /\r\n|\r|\n/u.exec(following);
  return {
    start:Math.max(preceding.lastIndexOf('\n'),preceding.lastIndexOf('\r'))+1,
    end:/[\r\n]$/u.test(text.slice(0,end)) ? end : nextBreak ? end+nextBreak.index : text.length
  };
}
