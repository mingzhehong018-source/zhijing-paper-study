const publicHeaders = { Accept: 'application/json', 'User-Agent': 'ZhijingLearningStudio/1.0 (https://github.com/mingzhehong018-source/zhijing-paper-study)' };

async function publicJson(url) {
  const response = await fetch(url, { headers: publicHeaders, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error('Public metadata API returned HTTP ' + response.status);
  return response.json();
}

function abstractText(markup) {
  if (typeof markup !== 'string') return '';
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return markup.replace(/<\/(?:jats:)?(?:p|title)>/gi, ' ').replace(/<[^>]*>/g,'').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, name) => {
    if (name[0] !== '#') return entities[name.toLowerCase()];
    const code = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  }).replace(/\s+/g,' ').trim();
}

async function crossrefAbstracts(topic) {
  const url = new URL('https://api.crossref.org/works');
  url.search = new URLSearchParams({ 'query.bibliographic': topic, filter:'has-abstract:true', rows:'4', select:'DOI,title,abstract' });
  const result = await publicJson(url);
  const sources = [];
  for (const work of result.message?.items || []) {
    const title = abstractText(work.title?.[0]);
    const excerpt = abstractText(work.abstract);
    if (!title || !excerpt || typeof work.DOI !== 'string' || !/^10\.\d{4,9}\/\S+$/i.test(work.DOI)) continue;
    const doi = work.DOI;
    sources.push({id:'doi:' + doi.toLowerCase(), title, locator:'Crossref 出版商登记摘要 · DOI ' + doi, url:'https://doi.org/' + doi.split('/').map(encodeURIComponent).join('/'), excerpt:excerpt.slice(0,5000)});
  }
  return sources;
}

async function encyclopediaIntros(topic) {
  const language = /\p{Script=Han}/u.test(topic) ? 'zh' : 'en';
  const origin = 'https://' + language + '.wikipedia.org';
  const url = new URL('/w/api.php', origin);
  url.search = new URLSearchParams({ action:'query', format:'json', formatversion:'2', generator:'search', gsrsearch:topic, gsrnamespace:'0', gsrlimit:'3', prop:'extracts|info', exintro:'1', explaintext:'1', exlimit:'3' });
  const result = await publicJson(url);
  return (result.query?.pages || []).filter(page => page.title && Number.isSafeInteger(page.pageid) && Number.isSafeInteger(page.lastrevid) && page.extract?.trim()).map(page => ({
    id:'wiki:' + language + ':' + page.lastrevid, title:page.title, locator:'Wikipedia 条目导言 · 修订 ' + page.lastrevid,
    url:origin + '/w/index.php?oldid=' + page.lastrevid, excerpt:page.extract.trim().slice(0,5000)
  }));
}

// Search is credential-free. An empty array sends the caller back to source submission.
export async function searchSources(topic, _env) {
  const query = typeof topic === 'string' ? topic.trim() : '';
  if (!query) return [];
  const results = await Promise.allSettled([crossrefAbstracts(query), encyclopediaIntros(query)]);
  const records = results.flatMap(result => result.status === 'fulfilled' ? result.value : []);
  return [...new Map(records.map(record => [record.id, record])).values()];
}

