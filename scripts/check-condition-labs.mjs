import fs from 'node:fs';import assert from 'node:assert/strict';import ts from 'typescript';
const mod={exports:{}};new Function('module','exports',ts.transpileModule(fs.readFileSync('lib/ink/condition-labs.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(mod,mod.exports);
const {extremumScene,monotoneTerm,nestedScene}=mod.exports;let states=0;
for(const mode of ['broken','repaired','open'])for(let percent=0;percent<=100;percent++){
 const s=extremumScene(mode,percent);assert.ok(s.p>=0&&s.p<=1);assert.ok(s.value>=0&&s.value<=1);
 if(mode==='repaired'){assert.equal(s.q,1);assert.equal(s.qValue,1);assert.ok(s.value<=s.qValue);assert.equal(s.attained,true);}
 else {assert.ok(s.q>=0&&s.q<1);assert.ok(s.qValue>s.value);assert.equal(s.attained,false);if(mode==='open')assert.ok(s.p<1);}
 states++;
}
assert.equal(extremumScene('broken',100).value,0);assert.equal(extremumScene('repaired',100).value,1);assert.equal(extremumScene('open',100).percent,99);
for(const closed of [false,true])for(let n=1;n<=7;n++){
 const s=nestedScene(closed,n);assert.ok(s.changingWitness>0&&s.changingWitness<s.finiteEnd);for(let k=1;k<=n;k++)assert.ok(s.changingWitness<1/k);assert.equal(s.hasCommonPoint,closed);states++;
}
// For an arbitrary fixed positive candidate, a later open interval excludes it.
for(const x of [.001,.125,.5,1,10]){const n=Math.floor(1/x)+1;assert.ok(1/n<x);}
for(let n=1;n<=1000;n++){
 assert.ok(monotoneTerm('repaired',n)>=0&&monotoneTerm('repaired',n)<=1);
 assert.ok(monotoneTerm('repaired',n+1)>monotoneTerm('repaired',n));
 assert.equal(Math.abs(monotoneTerm('oscillating',2*n)-monotoneTerm('oscillating',2*n+1)),1);
 assert.ok(monotoneTerm('unbounded',n+1)>monotoneTerm('unbounded',n));
}
for(const M of [0,1,10,1000]){const n=Math.floor(4*M)+1;assert.ok(monotoneTerm('unbounded',n)>M);}
console.log(JSON.stringify({extremumAndNestedUIStates:states,endpointRepairs:'passed',allCandidateWitnesses:'passed',monotoneModels:'passed',issues:[]}));
