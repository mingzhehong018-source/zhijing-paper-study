import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {execFileSync} from 'node:child_process';import ts from 'typescript';import katex from 'katex';
const req=createRequire(import.meta.url),cache=new Map();function load(rel){const f=path.resolve(rel);if(cache.has(f))return cache.get(f).exports;const m={exports:{}};cache.set(f,m);new Function('require','module','exports',ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(id=>id.startsWith('.')?load(path.resolve(path.dirname(f),id+'.ts')):req(id),m,m.exports);return m.exports;}
const c=load('lib/ink/content.ts'),{linearKnowledge,linearExtensions}=load('lib/ink/mth107-curriculum.ts'),{basisModel,kernelModel,projectionModel,linearVisualMath}=load('lib/ink/linear-models.ts'),{deepLessons}=load('lib/ink/lessons.ts');
const ids=new Set();for(const n of c.knowledge){assert(!ids.has(n.id),'duplicate ID '+n.id);ids.add(n.id);}const visiting=new Set(),done=new Set();function visit(id){assert(!visiting.has(id),'prerequisite cycle '+id);if(done.has(id))return;visiting.add(id);const n=c.findKnowledge(id);assert.equal(n.id,id,'missing prerequisite '+id);for(const id of n.prerequisites)visit(id);visiting.delete(id);done.add(id);}for(const n of linearKnowledge){visit(n.id);if(n.parent){assert(ids.has(n.parent),'unknown parent '+n.id);assert.equal(c.courseFor(n.id).root.id,c.courseFor(n.parent).root.id);}for(const p of n.prerequisites)assert(p.startsWith('la-'),'mixed course prerequisite '+n.id);assert(n.pages[0]>=1&&n.pages[1]<=216&&n.pages[0]<=n.pages[1]);for(const value of [n.description,n.definition,n.opening?.lead,...(n.opening?.paragraphs??[])].filter(Boolean)){const bits=value.split(/\$([^$]+)\$/g);assert.equal((value.match(/\$/g)||[]).length%2,0,'math delimiter '+n.id);for(let i=1;i<bits.length;i+=2)katex.renderToString(bits[i],{throwOnError:true,strict:'error',trust:false});}}
assert.equal(c.childrenOf('mth107').length,5);assert.equal(c.courseFor('la-basis').pdfOffset,6);assert.equal(c.courseFor('supremum').pdfOffset,1);assert.equal(c.courseCoverageComplete('course'),true);assert.equal(c.courseCoverageComplete('mth107'),true);assert.equal(deepLessons.filter(l=>c.courseFor(l.id).code==='MTH117').length,176);assert.equal(deepLessons.filter(l=>l.id.startsWith('la-')).length,99);assert(c.sourceLabel(c.findKnowledge('la-basis')).includes('PDF 54–56'));assert.equal(c.materialLabel(c.findKnowledge('la-quotient')),'额外拓展');assert.equal(c.materialLabel(c.findKnowledge('la-kernel')),'课程内知识');for(const tex of Object.values(linearVisualMath))katex.renderToString(tex,{throwOnError:true,strict:'error',trust:false});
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
const foundationChapters={'la-foundations':12,'la-vector-spaces':24};
const chapterCounts={...foundationChapters,'la-linear-maps':21,'la-inner-products':20,'la-eigen-theory':22};
for(const [id,total] of Object.entries(chapterCounts))assert.deepEqual(c.readingCoverage(id),{total,complete:total},'chapter coverage '+id);
assert.deepEqual(c.readingCoverage('mth107'),{total:99,complete:99});
assert.deepEqual(c.readingCoverage('course'),{total:176,complete:176});
assert.deepEqual(c.readingCoverage('la-linear-map'),{total:1,complete:1});
const batch=deepLessons.filter(l=>Object.hasOwn(foundationChapters,c.findKnowledge(l.id).chapter)&&l.id!=='la-basis');
assert.equal(batch.length,35);
for(const lesson of batch){
 const blocks=lesson.sections.flatMap(s=>s.blocks);
 assert(blocks.some(b=>b.type==='callout'),'formal core '+lesson.id);
 assert(lesson.takeaways.length>=2,'takeaways '+lesson.id);
 if(c.findKnowledge(lesson.id).kind==='theorem')assert(blocks.some(b=>b.type==='proof'),'theorem proof '+lesson.id);
}
const mapsBatch=deepLessons.filter(l=>c.findKnowledge(l.id).chapter==='la-linear-maps'&&l.id!=='la-kernel');
assert.equal(mapsBatch.length,20);
assert.deepEqual(c.readingCoverage('la-dot-product'),{total:1,complete:1});
const metricBatch=deepLessons.filter(l=>c.findKnowledge(l.id).chapter==='la-inner-products'&&l.id!=='la-orthogonal-projection');
assert.equal(metricBatch.length,19);
const eigenBatch=deepLessons.filter(l=>c.findKnowledge(l.id).chapter==='la-eigen-theory'&&l.id!=='la-eigenvalue');
assert.equal(eigenBatch.length,21);
for(const lesson of [...mapsBatch,...metricBatch,...eigenBatch]){
 assert(lesson.sections.length>=6,'developed sections '+lesson.id);
 const strings=[lesson.lead,...lesson.sections.map(s=>s.summary)];
 const blocks=lesson.sections.flatMap(s=>s.blocks);
 assert(blocks.some(b=>b.type==='callout'),'formal core '+lesson.id);
 assert(lesson.takeaways.length>=3,'takeaways '+lesson.id);
 if(c.findKnowledge(lesson.id).kind==='theorem')assert(blocks.some(b=>b.type==='proof'),'theorem proof '+lesson.id);
 for(const b of blocks){
  if(b.type==='p'||b.type==='callout')strings.push(b.text);
  if(b.type==='math'&&b.label)strings.push(b.label);
  if(b.type==='table')strings.push(...b.headers,...b.rows.flat());
  if(b.type==='proof')strings.push(b.given,b.goal,b.conclusion,...b.steps.flatMap(s=>[s.body,s.why]));
 }
 for(const value of strings)for(const [i,part] of value.split(/\$([^$]+)\$/g).entries())if(i%2===0)assert(!/\\[a-zA-Z]/.test(part),'unrendered TeX '+lesson.id+': '+part);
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
// Cross-check the new matrix examples by multiplication and independent rank calculation.
const mm=(A,B)=>{assert.equal(A[0].length,B.length);return A.map(row=>B[0].map((_,j)=>row.reduce((n,a,k)=>n+a*B[k][j],0)));};
const mv=(A,v)=>mm(A,v.map(x=>[x])).map(row=>row[0]);
const ve=(a,b)=>{assert.equal(a.length,b.length);a.forEach((x,i)=>near(x,b[i]));};
const me=(A,B)=>{assert.equal(A.length,B.length);A.forEach((row,i)=>ve(row,B[i]));};
const I=[[1,0],[0,1]],shear=[[1,1],[0,1]],undo=[[1,-1],[0,1]],stretch=[[2,0],[0,1]];
me(mm(shear,undo),I);me(mm(undo,shear),I);
me(mm(stretch,shear),[[2,2],[0,1]]);me(mm(shear,stretch),[[2,1],[0,1]]);
const P=[[1,1],[1,-1]],Pinv=[[.5,.5],[.5,-.5]],A=[[3,1],[1,3]];
me(mm(Pinv,P),I);me(mm(mm(Pinv,A),P),[[4,0],[0,2]]);
ve(mv([[0,1,0],[0,0,2]],[3,-1,2]),[-1,4]);
const mapBasis=[[.5,.5],[.5,-.5],[1,0]];
ve(mv(mapBasis,[1,1]),[1,0,1]);ve(mv(mapBasis,[1,-1]),[0,1,1]);ve(mv(mapBasis,[3,2]),[2.5,.5,3]);
const T=[[1,1,0],[0,1,1]],K=[-1,1,-1];assert.equal(rank(T),2);ve(mv(T,K),[0,0]);
assert.equal(rank([[1,1,0],[2,2,0]]),1);
assert.equal(rank([[0,0],[0,0]]),0);assert.equal(rank([[0,1],[0,0]]),1);
const encode=[[1],[1]],average=[[.5,.5]],first=[[1,0]],project=mm(encode,average),oblique=mm(encode,first);
me(mm(average,encode),[[1]]);me(mm(first,encode),[[1]]);me(mm(project,project),project);me(mm(oblique,oblique),oblique);
ve(mv(project,[2,6]),[4,4]);ve(mv(oblique,[2,6]),[2,2]);
let mapStates=0;
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
 const u=[x,y,z],v=[z,x,y],Tu=mv(T,u),Tv=mv(T,v);
 for(let a=-2;a<=2;a++){
  ve(mv(T,u.map((q,i)=>a*q+3*v[i])),Tu.map((q,i)=>a*q+3*Tv[i]));
  ve(mv(T,[2-a,a,5-a]),[2,5]);mapStates++;
 }
 const coordinates=mv(Pinv,[x,y]);ve(mv(P,coordinates),[x,y]);
 ve(mv(A,[x,y]),mv(P,mv([[4,0],[0,2]],coordinates)));
}
// Independently check the numerical geometry examples, including complex conventions.
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0),norm2=a=>dot(a,a),tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
near(dot([2,1],[2,-1]),3);near(2*2+4*1*(-1),0);near(norm2([3,4]),25);
const GQ=[[1/Math.sqrt(2),1/Math.sqrt(6)],[1/Math.sqrt(2),-1/Math.sqrt(6)],[0,2/Math.sqrt(6)]];
const GR=[[Math.sqrt(2),1/Math.sqrt(2)],[0,Math.sqrt(3/2)]];
me(mm(tr(GQ),GQ),I);me(mm(GQ,GR),[[1,1],[1,0],[0,1]]);
const fitA=[[1,0],[1,1],[1,2]],fitB=[20,24,22],fitX=[21,1];
const fitQ=[[1/Math.sqrt(3),-1/Math.sqrt(2)],[1/Math.sqrt(3),0],[1/Math.sqrt(3),1/Math.sqrt(2)]];
const fitR=[[Math.sqrt(3),Math.sqrt(3)],[0,Math.sqrt(2)]];
me(mm(tr(fitQ),fitQ),I);me(mm(fitQ,fitR),fitA);
me(mm(tr(fitA),fitA),[[3,3],[3,5]]);ve(mv(tr(fitA),fitB),[66,68]);
ve(mv(fitR,fitX),mv(tr(fitQ),fitB));ve(mv(fitA,fitX),[21,22,23]);
const fitP=mm(fitQ,tr(fitQ));me(mm(fitP,fitP),fitP);me(tr(fitP),fitP);ve(mv(fitP,fitB),[21,22,23]);
const ca=(a,b)=>[a[0]+b[0],a[1]+b[1]],cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cc=a=>[a[0],-a[1]];
const ci=(u,v)=>u.reduce((sum,z,i)=>ca(sum,cm(z,cc(v[i]))),[0,0]);
ve(ci([[1,0],[0,1]],[[1,0],[1,0]]),[1,1]);ve(ci([[1,0],[1,0]],[[1,0],[0,1]]),[1,-1]);
ve(ci([[0,1]],[[1,0]]),[0,1]);ve(ci([[1,0]],[[0,1]]),[0,-1]);
let metricStates=0;
for(let a=18;a<=24;a++)for(let b=-2;b<=4;b++){
 const predicted=mv(fitA,[a,b]),residual=fitB.map((x,i)=>x-predicted[i]);
 near(norm2(residual),6+norm2(predicted.map((x,i)=>x-[21,22,23][i])));metricStates++;
}
for(let n=1;n<=20;n++){
 const u=Array(n).fill(-1/n);u[0]+=1;near(u.reduce((a,b)=>a+b,0),0);
 const residual=u.map((x,i)=>(i===0?1:0)-x);near(norm2(residual),1/n);metricStates++;
}
// Eigen-theory examples: independently verify powers, shifted kernels, filters and chain bases.
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const scale=(A,c)=>A.map(r=>r.map(x=>c*x));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const power=(A,k)=>{let R=eye(A.length);for(let i=0;i<k;i++)R=mm(R,A);return R;};
const shift=(A,l)=>add(A,scale(eye(A.length),-l));
const zero=n=>scale(eye(n),0);
const mix=[[.75,.25],[.25,.75]],mixP=[[1,1],[1,-1]],mixD=[[1,0],[0,.5]];
me(mm(mix,mixP),mm(mixP,mixD));
let eigenStates=0;
for(let k=0;k<=12;k++)for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++){
 const common=(x+y)/2,difference=2**(-k)*(x-y)/2;
 ve(mv(power(mix,k),[x,y]),[common+difference,common-difference]);eigenStates++;
}
const D3=[[0,1,0],[0,0,2],[0,0,0]];me(power(D3,3),zero(3));assert.notDeepEqual(power(D3,2),zero(3));
const J2=[[2,1],[0,2]],N2=shift(J2,2);
me(add(add(power(J2,2),scale(J2,-3)),scale(I,2)),N2);me(power(N2,2),zero(2));
for(let k=1;k<=10;k++){me(power(J2,k),[[2**k,k*2**(k-1)],[0,2**k]]);eigenStates++;}
const CH=[[2,1],[0,3]];me(add(add(power(CH,2),scale(CH,-5)),scale(I,6)),zero(2));
const select2=add(scale(I,3),scale(CH,-1)),select3=shift(CH,2);
me(add(select2,select3),I);me(mm(select2,select2),select2);me(mm(select3,select3),select3);me(mm(select2,select3),zero(2));
me(mm(shift(CH,2),select2),zero(2));me(mm(shift(CH,3),select3),zero(2));
const JA=[[2,1,1,0],[0,2,0,0],[0,0,2,0],[0,0,0,3]];
const JP=[[1,0,0,0],[0,1,-1,0],[0,0,1,0],[0,0,0,1]],JJ=[[2,1,0,0],[0,2,0,0],[0,0,2,0],[0,0,0,3]];
assert.equal(rank(JP),4);me(mm(JA,JP),mm(JP,JJ));
assert.deepEqual([1,2,3].map(k=>4-rank(power(shift(JA,2),k))),[2,3,3]);
assert.deepEqual([1,2,3].map(k=>4-rank(power(shift(JA,3),k))),[1,1,1]);
me(mm(power(shift(JA,2),2),shift(JA,3)),zero(4));assert.notDeepEqual(mm(shift(JA,2),shift(JA,3)),zero(4));
// Test the existence proof's commuting projection in non-chain coordinates.
const Q4=[[1,1,0,0],[0,1,1,0],[0,0,1,1],[0,0,0,1]],U4=shift(Q4,1);
const Qi4=add(add(add(eye(4),scale(U4,-1)),power(U4,2)),scale(power(U4,3),-1));
me(mm(Q4,Qi4),eye(4));
const Nb4=[[0,1,0,0],[0,0,1,0],[0,0,0,0],[0,0,0,0]],N4=mm(mm(Q4,Nb4),Qi4);
const f=Qi4[0];let CP=zero(4);
for(let i=0;i<3;i++){
 const read=mm([f],power(N4,i))[0],b=Q4.map(r=>r[i]);
 CP=add(CP,b.map(x=>read.map(y=>x*y)));
}
me(mm(CP,CP),CP);me(mm(CP,N4),mm(N4,CP));
me(CP,mm(mm(Q4,[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,0]]),Qi4));
// Block counts inferred from nullities, not eigenvalue labels alone.
for(const sizes of [[3,1],[2,2],[3,2,1],[4],[1,1,1]]){
 const d=k=>sizes.reduce((sum,s)=>sum+Math.min(k,s),0);
 for(let k=1;k<=Math.max(...sizes)+1;k++){
  assert.equal(d(k)-d(k-1),sizes.filter(s=>s>=k).length);
  assert.equal(2*d(k)-d(k-1)-d(k+1),sizes.filter(s=>s===k).length);eigenStates++;
 }
}
const changed=execFileSync('git',['diff','--name-only'],{encoding:'utf8'}).trim().split('\n');for(const f of changed.filter(f=>/^lib\/ink\/lessons-.+\.ts$/.test(f)))assert(/^lib\/ink\/lessons-mth107(?:-.+)?\.ts$/.test(f)||['lib/ink/lessons-bounds.ts','lib/ink/lessons-completeness.ts','lib/ink/lessons-subsequences.ts','lib/ink/lessons-cauchy.ts','lib/ink/lessons-series-foundations.ts','lib/ink/lessons-topology-points.ts'].includes(f),'unreviewed lesson file changed: '+f);
// Reading navigation must continue across groups and chapters, within its course.
let readingLinks=0,groupTransitions=0,chapterTransitions=0;
for(const root of c.courseOptions){
 const route=c.readingRouteOf(root.id);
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
const coreRoute=c.readingRouteOf('mth107'),corePositions=new Map(coreRoute.map((n,i)=>[n.id,i]));
assert.equal(coreRoute.length,94);
for(const n of coreRoute){
 assert(!linearExtensions.has(n.id));
 for(const prerequisite of n.prerequisites)if(corePositions.has(prerequisite))assert(corePositions.get(prerequisite)<corePositions.get(n.id),'reading prerequisite '+n.id+' <- '+prerequisite);
}
for(const id of linearExtensions){assert(c.readingNeighboursOf(id).optional);assert.equal(c.readingNeighboursOf(id).next,undefined);assert(deepLessons.some(l=>l.id===id));}
assert.equal(c.readingNeighboursOf('la-direct-dimension').next.id,'la-linear-map');
assert.equal(c.readingNeighboursOf('la-inverse-projections').next.id,'la-dot-product');
assert.equal(c.readingNeighboursOf('la-normal-equations').next.id,'la-endomorphism');
assert.equal(c.readingNeighboursOf('la-jordan-computation').next,undefined);
assert.deepEqual(c.readingRouteOf('course').map(n=>n.id),c.courseKnowledge('course').filter(n=>['concept','theorem','method'].includes(n.kind)).map(n=>n.id));
const pauseIds=['vector-space','independence','matrix-representation','change-basis','cauchy-schwarz','gram-schmidt','generalised-eigenvector','jordan-chain'];
for(const id of pauseIds){const lesson=deepLessons.find(l=>l.id==='la-'+id),blocks=lesson.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.type==='pause').length,1,id+' pause');assert(blocks.some(b=>b.type==='callout'&&b.title==='回到开头'));}
for(const id of ['primary-decomposition','cayley-hamilton','diagonal-criterion','jordan-existence']){const lesson=deepLessons.find(l=>l.id==='la-'+id);assert(lesson.sections.flatMap(s=>s.blocks).filter(b=>b.type==='proof').every(b=>b.collapsed));assert(lesson.sections[0].blocks.some(b=>b.type==='callout'&&b.title==='先抓住证明的主意'));}
assert(deepLessons.filter(l=>c.courseFor(l.id).code==='MTH117').every(l=>l.sections.flatMap(s=>s.blocks).filter(b=>b.type==='proof').every(b=>!b.collapsed)));
assert(!JSON.stringify(deepLessons).includes('零空间必须含有零向量，因此是一个单元素集合'));
assert(!JSON.stringify(deepLessons).includes('列空间与原像空间可能是不同类型对象'));

console.log(JSON.stringify({readingLinks,groupTransitions,chapterTransitions,courseBoundaries:'isolated',openingStates,linearStates,mapStates,metricStates,eigenStates,completedChapters:chapterCounts,foundationArticles:batch.length,mapArticles:mapsBatch.length,metricArticles:metricBatch.length,eigenArticles:eigenBatch.length}));
console.log(JSON.stringify({chapters:5,groups:linearKnowledge.filter(n=>n.kind==='group').length,concepts:linearKnowledge.filter(n=>['concept','theorem','method'].includes(n.kind)).length,extensions:linearExtensions.size,samples:4,completedArticles:deepLessons.filter(l=>l.id.startsWith('la-')).length,modelStates:states,prerequisiteNodes:done.size,preservedMTH117Lessons:176,issues:[]},null,2));
