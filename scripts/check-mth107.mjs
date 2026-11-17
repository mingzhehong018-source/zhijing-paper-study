import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {execFileSync} from 'node:child_process';import ts from 'typescript';import katex from 'katex';
const req=createRequire(import.meta.url),cache=new Map();function load(rel){const f=path.resolve(rel);if(cache.has(f))return cache.get(f).exports;const m={exports:{}};cache.set(f,m);new Function('require','module','exports',ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(id=>id.startsWith('.')?load(path.resolve(path.dirname(f),id+'.ts')):req(id),m,m.exports);return m.exports;}
const c=load('lib/ink/content.ts'),{linearKnowledge,linearExtensions}=load('lib/ink/mth107-curriculum.ts'),{basisModel,kernelModel,projectionModel,linearVisualMath}=load('lib/ink/linear-models.ts'),{deepLessons}=load('lib/ink/lessons.ts');
const ids=new Set();for(const n of c.knowledge){assert(!ids.has(n.id),'duplicate ID '+n.id);ids.add(n.id);}const visiting=new Set(),done=new Set();function visit(id){assert(!visiting.has(id),'prerequisite cycle '+id);if(done.has(id))return;visiting.add(id);const n=c.findKnowledge(id);assert.equal(n.id,id,'missing prerequisite '+id);for(const id of n.prerequisites)visit(id);visiting.delete(id);done.add(id);}for(const n of linearKnowledge){visit(n.id);if(n.parent){assert(ids.has(n.parent),'unknown parent '+n.id);assert.equal(c.courseFor(n.id).root.id,c.courseFor(n.parent).root.id);}for(const p of n.prerequisites)assert(p.startsWith('la-'),'mixed course prerequisite '+n.id);assert(n.pages[0]>=1&&n.pages[1]<=216&&n.pages[0]<=n.pages[1]);for(const value of [n.description,n.definition].filter(Boolean)){const bits=value.split(/\$([^$]+)\$/g);assert.equal((value.match(/\$/g)||[]).length%2,0,'math delimiter '+n.id);for(let i=1;i<bits.length;i+=2)katex.renderToString(bits[i],{throwOnError:true,strict:'error',trust:false});}}
assert.equal(c.childrenOf('mth107').length,5);assert.equal(c.courseFor('la-basis').pdfOffset,6);assert.equal(c.courseFor('supremum').pdfOffset,1);assert.equal(c.courseCoverageComplete('course'),true);assert.equal(c.courseCoverageComplete('mth107'),false);assert.equal(deepLessons.filter(l=>!l.id.startsWith('la-')).length,176);assert.equal(deepLessons.filter(l=>l.id.startsWith('la-')).length,3);assert(c.sourceLabel(c.findKnowledge('la-basis')).includes('PDF 54–56'));assert.equal(c.materialLabel(c.findKnowledge('la-quotient')),'额外拓展');assert.equal(c.materialLabel(c.findKnowledge('la-kernel')),'课程内知识');for(const tex of Object.values(linearVisualMath))katex.renderToString(tex,{throwOnError:true,strict:'error',trust:false});
const near=(a,b)=>assert(Math.abs(a-b)<1e-10,`${a} != ${b}`);let states=0;for(let deg=-30;deg<=75;deg++){const b=basisModel(deg);near(b.reconstructed[0],3);near(b.reconstructed[1],2);near(b.b1[0]*b.b2[0]+b.b1[1]*b.b2[1],0);states++;}for(let i=-20;i<=20;i++){const k=kernelModel(i/10);near(k.input[0]+k.input[1],k.sum);near(k.input[0]-k.input[1],k.difference);states++;}for(let i=-20;i<=100;i++){const p=projectionModel(i/20);near(p.distanceSq,p.minimumSq+p.extraSq);assert(p.distanceSq>=4);states++;}near(projectionModel(3).distanceSq,4);near(projectionModel(5).distanceSq,8);
const changed=execFileSync('git',['diff','--name-only'],{encoding:'utf8'}).trim().split('\n');for(const f of changed.filter(f=>/^lib\/ink\/lessons-.+\.ts$/.test(f)))assert.equal(f,'lib/ink/lessons-mth107.ts','existing MTH117 article changed');
// Reading navigation must continue across groups and chapters, within its course.
let readingLinks=0,groupTransitions=0,chapterTransitions=0;
for(const root of c.courseOptions){
 const route=c.courseKnowledge(root.id).filter(n=>['concept','theorem','method'].includes(n.kind));
 for(const [i,n] of route.entries()){
  const neighbours=c.readingNeighboursOf(n.id);
  assert.equal(neighbours.previous?.id,route[i-1]?.id,'previous '+n.id);
  assert.equal(neighbours.next?.id,route[i+1]?.id,'next '+n.id);
  if(neighbours.next){
   assert.equal(c.courseFor(neighbours.next.id).root.id,root.id,'course boundary '+n.id);
   assert.equal(c.readingNeighboursOf(neighbours.next.id).previous.id,n.id);
   readingLinks++;if(n.parent!==neighbours.next.parent)groupTransitions++;if(n.chapter!==neighbours.next.chapter)chapterTransitions++;
  }
 }
}
for(const n of c.knowledge.filter(n=>['course','chapter','group'].includes(n.kind)))assert.equal(c.readingNeighboursOf(n.id),undefined);
assert.equal(c.readingNeighboursOf('unknown-node'),undefined);
assert.equal(c.readingNeighboursOf('nested-interval-property').next.id,c.readingNeighboursOf('nested-intervals').next.id);
assert(groupTransitions>0);assert(chapterTransitions>0);
console.log(JSON.stringify({readingLinks,groupTransitions,chapterTransitions,courseBoundaries:'isolated'}));
console.log(JSON.stringify({chapters:5,groups:linearKnowledge.filter(n=>n.kind==='group').length,concepts:linearKnowledge.filter(n=>['concept','theorem','method'].includes(n.kind)).length,extensions:linearExtensions.size,samples:3,modelStates:states,prerequisiteNodes:done.size,preservedMTH117Lessons:176,issues:[]},null,2));
