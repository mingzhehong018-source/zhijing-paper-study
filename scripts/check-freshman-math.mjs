import fs from 'node:fs';
import assert from 'node:assert/strict';
import {load} from './load-course-module.mjs';
const {freshmanArticleMeta,freshmanCourses,hasFreshmanArticle}=load('lib/ink/freshman-curriculum.ts');
const {knowledge,courseOptions,courseFor,childrenOf,findKnowledge,readingRouteOf,readingNeighboursOf,readingCoverage}=load('lib/ink/content.ts');
const {hasDeepLesson}=load('lib/ink/lesson-index.ts');
const articleDir='public/freshman-math/articles',sourceDir='content/freshman-math';
const items=[...freshmanArticleMeta.values()],ids=new Set(knowledge.map(n=>n.id));
assert.equal(knowledge.length,ids.size);assert.equal(items.length,154);
assert.equal(freshmanCourses.length,2);
assert.equal(courseOptions.length,6);
const actual=items.filter(a=>a.available),html=fs.readdirSync(articleDir),md=fs.readdirSync(sourceDir);
assert.equal(html.length,actual.length);assert.equal(md.length,actual.length);
let formulae=0;
for(const a of items){
 const n=findKnowledge(a.id);assert.equal(n.id,a.id);assert.equal(courseFor(a.id).code,a.code);assert(childrenOf(n.parent).some(x=>x.id===a.id));
 for(const p of n.prerequisites)assert(ids.has(p));
 assert.equal(hasFreshmanArticle(a.id),a.available);assert.equal(hasDeepLesson(a.id),a.available);
 assert.equal(fs.existsSync(`${articleDir}/${a.id}.html`),a.available);
 assert.equal(fs.existsSync(`${sourceDir}/${a.id}.md`),a.available);
 if(a.available){
  const h=fs.readFileSync(`${articleDir}/${a.id}.html`,'utf8');assert(h.startsWith('<')&&h.length>2000&&h.includes('<p>'),a.id);
  assert(!/physics-math-fallback|ZHMATHTOKEN|<script\b|<style\b|javascript:/i.test(h),a.id);
  formulae+=(h.match(/class="katex"/g)||[]).length;
  for(const m of h.matchAll(/href="\/study\?concept=([^"]+)"/g))assert(ids.has(m[1]),a.id+' broken study link');
 }
}
for(const root of freshmanCourses){
 const route=readingRouteOf(root.id),pos=new Map(route.map((n,i)=>[n.id,i]));
 const core=items.filter(a=>a.code===courseFor(root.id).code&&!a.optional);
 assert.equal(route.length,core.length);assert.equal(readingCoverage(root.id).complete,actual.filter(a=>a.code===courseFor(root.id).code).length);
 for(const n of route){for(const p of n.prerequisites)if(pos.has(p))assert(pos.get(p)<pos.get(n.id),n.id+' late prerequisite');assert(readingNeighboursOf(n.id));}
 console.log({course:courseFor(root.id).code,core:core.length,available:core.filter(a=>a.available).length,chapters:childrenOf(root.id).length});
}
console.log({articles:actual.length,formulae,pass:true});
