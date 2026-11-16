import assert from 'node:assert/strict';import katex from 'katex';import fs from 'node:fs';import ts from 'typescript';
const code=ts.transpileModule(fs.readFileSync('lib/ink/learning-models.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const mod={exports:{}};new Function('module','exports',code)(mod,mod.exports);const {assessTail,sequenceValue,intervalWitness,learningMath}=mod.exports;
for(const tex of Object.values(learningMath))katex.renderToString(tex,{throwOnError:true,strict:'error'});
assert.equal(assessTail(20,6,'reciprocal').valid,true);
assert.deepEqual(assessTail(20,6,'zigzag'),{valid:false,firstBad:7,sufficientStart:11});
assert.equal(assessTail(10,10,'reciprocal').valid,false);assert.equal(assessTail(10,11,'reciprocal').valid,true);
let states=0;for(const kind of ['reciprocal','zigzag'])for(let e=5;e<=30;e++)for(let n=1;n<=60;n++){
 const s=assessTail(e,n,kind),bad=Array.from({length:300},(_,j)=>n+j).find(k=>(kind==='zigzag'&&k%2?200:100)>=e*k);
 assert.equal(s.valid,bad===undefined);assert.equal(s.firstBad,bad);
 assert.equal(assessTail(e,s.sufficientStart,kind).valid,true);
 if(s.firstBad)assert.ok(sequenceValue(s.firstBad,kind)>=e/100-1e-12);states++;
}
for(let i=-10000;i<10000;i++){const b=i/10000,w=intervalWitness(b,true);assert.ok(w.inside&&w.exceeds);}
for(const b of [-100,-3,-1])assert.equal(intervalWitness(b,false).inside,false);
assert.ok(intervalWitness(.9,false).inside);
for(let n=1;n<=30;n++){const s=1-2**(-n),prev=1-2**(-(n-1));assert.equal(s-prev,2**(-n));}
console.log(JSON.stringify({tailStates:states,correctedWitnesses:20000,geometricIncrementIdentities:30,issues:[]}));
