import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {execFileSync} from 'node:child_process';import ts from 'typescript';import katex from 'katex';
const req=createRequire(import.meta.url),cache=new Map();function load(rel){const f=path.resolve(rel);if(cache.has(f))return cache.get(f).exports;const m={exports:{}};cache.set(f,m);new Function('require','module','exports',ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(id=>id.startsWith('.')?load(path.resolve(path.dirname(f),id+'.ts')):req(id),m,m.exports);return m.exports;}
const c=load('lib/ink/content.ts'),{linearKnowledge,linearExtensions}=load('lib/ink/mth107-curriculum.ts'),{basisModel,kernelModel,projectionModel,linearVisualMath}=load('lib/ink/linear-models.ts'),{deepLessons}=load('lib/ink/lessons.ts');
const ids=new Set();for(const n of c.knowledge){assert(!ids.has(n.id),'duplicate ID '+n.id);ids.add(n.id);}const visiting=new Set(),done=new Set();function visit(id){assert(!visiting.has(id),'prerequisite cycle '+id);if(done.has(id))return;visiting.add(id);const n=c.findKnowledge(id);assert.equal(n.id,id,'missing prerequisite '+id);for(const id of n.prerequisites)visit(id);visiting.delete(id);done.add(id);}for(const n of linearKnowledge){visit(n.id);if(n.parent){assert(ids.has(n.parent),'unknown parent '+n.id);assert.equal(c.courseFor(n.id).root.id,c.courseFor(n.parent).root.id);}for(const p of n.prerequisites)assert(p.startsWith('la-'),'mixed course prerequisite '+n.id);assert(n.pages[0]>=1&&n.pages[1]<=216&&n.pages[0]<=n.pages[1]);for(const value of [n.description,n.definition,n.opening?.lead,...(n.opening?.paragraphs??[])].filter(Boolean)){const bits=value.split(/\$([^$]+)\$/g);assert.equal((value.match(/\$/g)||[]).length%2,0,'math delimiter '+n.id);for(let i=1;i<bits.length;i+=2)katex.renderToString(bits[i],{throwOnError:true,strict:'error',trust:false});}}
assert.equal(c.childrenOf('mth107').length,5);assert.equal(c.courseFor('la-basis').pdfOffset,6);assert.equal(c.courseFor('supremum').pdfOffset,1);assert.equal(c.courseCoverageComplete('course'),true);assert.equal(c.courseCoverageComplete('mth107'),false);assert.equal(deepLessons.filter(l=>!l.id.startsWith('la-')).length,176);assert.equal(deepLessons.filter(l=>l.id.startsWith('la-')).length,39);assert(c.sourceLabel(c.findKnowledge('la-basis')).includes('PDF 54–56'));assert.equal(c.materialLabel(c.findKnowledge('la-quotient')),'额外拓展');assert.equal(c.materialLabel(c.findKnowledge('la-kernel')),'课程内知识');for(const tex of Object.values(linearVisualMath))katex.renderToString(tex,{throwOnError:true,strict:'error',trust:false});
const near=(a,b)=>assert(Math.abs(a-b)<1e-10,`${a} != ${b}`);let states=0;for(let deg=-30;deg<=75;deg++){const b=basisModel(deg);near(b.reconstructed[0],3);near(b.reconstructed[1],2);near(b.b1[0]*b.b2[0]+b.b1[1]*b.b2[1],0);states++;}for(let i=-20;i<=20;i++){const k=kernelModel(i/10);near(k.input[0]+k.input[1],k.sum);near(k.input[0]-k.input[1],k.difference);states++;}for(let i=-20;i<=100;i++){const p=projectionModel(i/20);near(p.distanceSq,p.minimumSq+p.extraSq);assert(p.distanceSq>=4);states++;}near(projectionModel(3).distanceSq,4);near(projectionModel(5).distanceSq,8);
const {linearOpenings}=load('lib/ink/mth107-openings.ts');
assert.equal(Object.keys(linearOpenings).length,8);
for(const [id,opening] of Object.entries(linearOpenings)){
 assert.equal(c.findKnowledge(id).id,id,'unknown opening '+id);
 assert.equal(c.findKnowledge(id).opening,opening);
 assert(opening.lead.length>0&&opening.paragraphs.length>=2,'incomplete opening '+id);
}
// Check the new examples against their defining identities, including off-optimum choices.
let openingStates=0;
const readings=[170,171,175],mean=readings.reduce((a,b)=>a+b,0)/3;
near(mean,172);near(readings.reduce((sum,x)=>sum+x-mean,0),0);
for(let i=-80;i<=80;i++){
 const candidate=mean+i/4;
 near(readings.reduce((sum,x)=>sum+(x-candidate)**2,0),14+3*(candidate-mean)**2);
 openingStates++;
}
const records=[20,24,22],fitted=[21,22,23],residual=records.map((x,i)=>x-fitted[i]);
near(residual.reduce((a,b)=>a+b,0),0);near(residual.reduce((sum,x,i)=>sum+i*x,0),0);
for(let a=18;a<=24;a++)for(let b=-2;b<=4;b++){
 const predicted=records.map((_,i)=>a+b*i);
 near(predicted.reduce((sum,x,i)=>sum+(records[i]-x)**2,0),6+predicted.reduce((sum,x,i)=>sum+(x-fitted[i])**2,0));openingStates++;
}
const grey=rgb=>rgb.reduce((a,b)=>a+b,0)/3;
near(grey([90,0,0]),grey([0,0,90]));near(grey([90,0,-90]),0);
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
 const mid=(x+y)/2,side=(x-y)/2;near(mid+side,x);near(mid-side,y);
 const tx=3*x+y,ty=x+3*y;near(tx+ty,4*(x+y));near(tx-ty,2*(x-y));
 near(grey([x,y,-x-y]),0);openingStates++;
}
const eigenLesson=deepLessons.find(l=>l.id==='la-eigenvalue');assert(eigenLesson&&eigenLesson.sections.length>=7);
assert(eigenLesson.sections.some(s=>s.blocks.some(b=>b.type==='proof')));
const chapterCounts={'la-foundations':12,'la-vector-spaces':24};
for(const [id,total] of Object.entries(chapterCounts))assert.deepEqual(c.readingCoverage(id),{total,complete:total},'chapter coverage '+id);
assert.deepEqual(c.readingCoverage('mth107'),{total:99,complete:39});
assert.deepEqual(c.readingCoverage('course'),{total:176,complete:176});
assert.deepEqual(c.readingCoverage('la-linear-map'),{total:1,complete:0});
const batch=deepLessons.filter(l=>Object.hasOwn(chapterCounts,c.findKnowledge(l.id).chapter)&&l.id!=='la-basis');
assert.equal(batch.length,35);
for(const lesson of batch){
 const blocks=lesson.sections.flatMap(s=>s.blocks);
 assert(blocks.some(b=>b.type==='callout'),'formal core '+lesson.id);
 assert(lesson.takeaways.length>=2,'takeaways '+lesson.id);
 if(c.findKnowledge(lesson.id).kind==='theorem')assert(blocks.some(b=>b.type==='proof'),'theorem proof '+lesson.id);
}
// Independent elimination checks on the published direction-count examples.
function rank(rows,mod=0){
 const a=rows.map(r=>r.slice()),cols=a[0]?.length??0,normal=x=>mod?((x%mod)+mod)%mod:x;let pivot=0;
 for(let col=0;col<cols&&pivot<a.length;col++){
  const k=a.findIndex((r,i)=>i>=pivot&&Math.abs(normal(r[col]))>1e-9);if(k<0)continue;
  [a[pivot],a[k]]=[a[k],a[pivot]];const divisor=normal(a[pivot][col]);
  for(let j=col;j<cols;j++)a[pivot][j]=normal(a[pivot][j]/divisor);
  for(let i=0;i<a.length;i++)if(i!==pivot){const factor=normal(a[i][col]);for(let j=col;j<cols;j++)a[i][j]=normal(a[i][j]-factor*a[pivot][j]);}
  pivot++;
 }return pivot;
}
assert.equal(rank([[1,1],[1,-1]]),2);assert.equal(rank([[1,1],[1,-1]],2),1);
assert.equal(rank([[1,1],[2,2],[3,3]]),1);
assert.equal(rank([[1,0],[0,1],[1,1]]),2); // Pairwise distinct lines are not a three-part direct sum.
assert.equal(rank([[1,0,-1],[0,1,-1]]),2);
const U=[[1,0,0],[0,1,0]],W=[[0,1,0],[0,0,1]];
assert.equal(rank(U)+rank(W)-rank([...U,...W]),1);
let linearStates=0;
for(let a=-3;a<=3;a++)for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
 assert.equal(rank([[1,0],[a,1]]),2);
 const u=[x-a*y,0],w=[a*y,y];near(u[0]+w[0],x);near(u[1]+w[1],y);
 const first=(x+y)/2,second=(x-y)/2;near(first+second,x);near(first-second,y);
 linearStates++;
}
const changed=execFileSync('git',['diff','--name-only'],{encoding:'utf8'}).trim().split('\n');for(const f of changed.filter(f=>/^lib\/ink\/lessons-.+\.ts$/.test(f)))assert(/^lib\/ink\/lessons-mth107(?:-.+)?\.ts$/.test(f),'existing MTH117 article changed: '+f);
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
console.log(JSON.stringify({readingLinks,groupTransitions,chapterTransitions,courseBoundaries:'isolated',openingStates,linearStates,completedChapters:chapterCounts,newArticles:batch.length}));
console.log(JSON.stringify({chapters:5,groups:linearKnowledge.filter(n=>n.kind==='group').length,concepts:linearKnowledge.filter(n=>['concept','theorem','method'].includes(n.kind)).length,extensions:linearExtensions.size,samples:4,completedArticles:39,modelStates:states,prerequisiteNodes:done.size,preservedMTH117Lessons:176,issues:[]},null,2));
