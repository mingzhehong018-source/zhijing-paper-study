import fs from 'node:fs';
import assert from 'node:assert/strict';
import {load} from './load-course-module.mjs';
const {physicsData}=load('lib/ink/physics-data.ts');
const {knowledge,courseOptions,courseFor,findKnowledge,childrenOf,readingRouteOf,readingNeighboursOf}=load('lib/ink/content.ts');
const {hasPhysicsArticle}=load('lib/ink/physics-curriculum.ts');
const {hasDeepLesson}=load('lib/ink/lesson-index.ts');
const rows=physicsData.articles,ids=new Set(rows.map(r=>r.id));
assert.equal(rows.length,162);assert.equal(ids.size,162);assert.equal(rows.filter(x=>!x.supplement).length,161);
assert.equal(physicsData.chapters.length,12);assert.equal(physicsData.chapters.flatMap(x=>x.groups).length,44);
assert(courseOptions.some(x=>x.id==='hs-physics'));
assert.equal(childrenOf('hs-physics').length,12);
assert.equal(readingRouteOf('hs-physics').length,161);
const knowledgeIds=new Set(knowledge.map(n=>n.id));assert.equal(knowledgeIds.size,knowledge.length);
const articleDir='public/physics/articles';
assert.equal(fs.readdirSync(articleDir).length,162);
let images=0,formulae=0;
for(const a of rows){
 const n=findKnowledge(a.id);
 assert.equal(n.id,a.id);assert.equal(courseFor(a.id).root.id,'hs-physics');
 assert(childrenOf(n.parent).some(x=>x.id===a.id));assert.equal(courseFor(n.parent).root.id,'hs-physics');
 assert(hasPhysicsArticle(a.id)&&hasDeepLesson(a.id));
 const article=fs.readFileSync(`${articleDir}/${a.id}.html`,'utf8');
 assert(article.length>1000 && article.includes('<p>'),a.id+' empty');
 assert(!article.includes('physics-math-fallback'),a.id+' bad math');
 for(const m of article.matchAll(/src="(\/physics\/(?:figures|interactions)\/[^"]+)"/g)){assert(fs.existsSync('public'+m[1]),a.id+' broken asset '+m[1]);images++;}
 for(const m of article.matchAll(/href="\/study\?concept=([^"]+)"/g))assert(ids.has(m[1]),a.id+' broken study link');
 formulae+=(article.match(/class="katex"/g)||[]).length;
 if(!a.supplement){const neighbor=readingNeighboursOf(a.id);assert(neighbor);for(const n of [neighbor.previous,neighbor.next])if(n)assert(ids.has(n.id));}
}
const route=readingRouteOf('hs-physics');assert.equal(route[0].id,'HS-PHY-01-01');assert.equal(route.at(-1).id,'HS-PHY-12-11');
console.log({articles:rows.length,main:161,chapters:12,groups:44,linkedAssets:images,formulae,pass:true});
