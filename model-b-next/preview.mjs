import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { digest } from './store.mjs';

const require = createRequire(import.meta.url);
let katex;
try { katex = require(process.env.MODEL_B_NEXT_KATEX_PATH || 'katex'); } catch { /* TeX remains readable without dependencies. */ }

const scienceSource = readFileSync(new URL('./vendor/zslie/science-state.mjs',import.meta.url),'utf8')
  .replaceAll('export function ','function ');
const client = readFileSync(new URL('./preview-client.js',import.meta.url),'utf8');
const css = readFileSync(new URL('./preview.css',import.meta.url),'utf8');
const statusNames = {
  delivered:'同版模型审查通过',needs_revision:'待返修',under_review:'审查中',failed:'本次运行中断',
  waiting_for_material:'待补材料',running:'生成中'
};
export const esc = value => String(value??'').replace(/[&<>"']/g, key =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[key]);
const data = value => JSON.stringify(value).replaceAll('<','\\u003c');

function math(tex, displayMode) {
  const source=tex.trim().replace(/^\\\[([\s\S]*)\\\]$/u,'$1')
    .replace(/^\$\$([\s\S]*)\$\$$/u,'$1');
  try {
    if (katex) return katex.renderToString(source,{displayMode,output:'mathml',trust:false,strict:'ignore'});
  } catch { /* Retain invalid TeX for editorial review. */ }
  return '<code class="tex">'+esc(source)+'</code>';
}

function inline(text) {
  return String(text).split(/(\$[^$\n]+\$|\*\*[^*\n]+\*\*)/u).map(s=>
    s.startsWith('$') && s.endsWith('$') && s.length>2 ? math(s.slice(1,-1),false) :
      s.startsWith('**') && s.endsWith('**') && s.length>4 ? '<strong>'+esc(s.slice(2,-2))+'</strong>' : esc(s)
  ).join('');
}

function lab(run, block) {
  const { experiment, bridge }=run;
  if (!bridge || bridge.blockId!==block.id || digest(block)!==bridge.blockDigest ||
      bridge.experimentDigest!==experiment?.digest || !block.text.includes(bridge.quote) ||
      experiment.status!=='interactive_preview') return '';
  return `<aside class="lab" data-experiment>
    <script type="application/json">${data(experiment.scienceModel)}</script>
    <div class="lab-title"><h3>交互实验</h3><span>${run.replay==='source-guided' ? '给定方程的数值复测' : '研发预览'}</span></div>
    <p>${inline(bridge.before)}</p>
    <div class="controls"></div><div class="readings"></div>
    <p class="experiment-error" role="status"></p>
    <div class="lab-actions"><button type="button" data-play hidden>播放</button><button type="button" data-reset>重置</button></div>
    <p>${inline(bridge.after)}</p>
    <details><summary>模型边界</summary><p>${inline(run.reviewerBoundary ?? experiment.scienceModel.boundary)}</p></details>
  </aside>`;
}

function article(run,index) {
  const { article, experiment } = run;
  const status = statusNames[run.status] ?? run.status;
  const header = `<header><p class="kicker">${esc(run.courseId)} · ${esc(status)}</p>
  <h1>${esc(article?.title ?? run.topic)}</h1></header>`;
  if (!article) return `<article id="lesson-${index}">${header}<p>${esc(run.reason ?? '等待运行结果')}</p></article>`;
  const review = run.issues?.length ? '<details class="review"><summary>待核问题</summary><ul>'+
    run.issues.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></details>' : '';
  const sections = article.sections.map(s=>'<section><h2>'+inline(s.title)+'</h2>'+
    s.blocks.map(b=>b.type==='math'?'<div class="display-math">'+math(b.text,true)+'</div>':
      '<p>'+inline(b.text)+'</p>'+lab(run,b)).join('')+'</section>').join('');
  const sources = (run.sources??[]).map(s=>{
    const label=esc(s.title+' · '+s.locator);
    return /^https?:\/\//u.test(s.url) ? '<li><a href="'+esc(s.url)+'" rel="noreferrer">'+label+'</a></li>' : '<li>'+label+'</li>';
  }).join('');
  const outcomes = article.takeaways.length ? '<h2>回顾</h2><ul>'+
    article.takeaways.map(t=>'<li>'+inline(t)+'</li>').join('')+'</ul>' : '';
  const fallback=experiment?.reason && experiment.status==='fallback' ? '<p class="kicker">实验回退 · '+esc(experiment.reason)+'</p>' : '';
  return `<article id="lesson-${index}">${header}
  <p class="lead">${inline(article.lead)}</p>${review}${sections}${outcomes}${fallback}
  <details class="sources"><summary>来源与版本</summary><ul>${sources}</ul><p><code>${esc(run.version)}</code></p></details>
  <a class="back" href="#top">返回目录 ↑</a></article>`;
}

export function renderPreview(runs, { form=false } = {}) {
  const script = 'globalThis.zhijingRunScienceState=(()=>{'+scienceSource+'\nreturn runScienceState;})();\n'+client;
  const links = runs.map((run,index)=>`<a href="#lesson-${index}"><span>${esc(run.topic)}</span>
    <small>${esc(statusNames[run.status]??run.status)}</small></a>`).join('');
  const upload = form ? `<form id="job"><label>学习方向<input name="topic" required maxlength="1500"></label>
    <label>已有基础<input name="foundation" maxlength="1500"></label>
    <label>学习材料 <small>可选 · UTF-8 TXT／Markdown</small><input name="file" type="file" accept=".txt,.md,text/plain,text/markdown"></label>
    <button type="submit">生成讲解</button><p role="status"></p></form>` : '';
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'">
  <title>知径 · Model B Next</title><style>${css}</style>
  <div class="mast" id="top"><div><a href="#top">知径 <span>／</span> Model B Next</a><span>本地研发验收</span></div></div>
  <main><nav aria-label="讲解目录"><h1>讲解目录</h1><div class="topics">${links}</div>${upload}</nav>
  ${runs.map(article).join('')}</main><script>${script}</script></html>`;
}
