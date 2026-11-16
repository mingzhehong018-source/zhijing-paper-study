import fs from 'node:fs';import assert from 'node:assert/strict';import ts from 'typescript';
const m={exports:{}};new Function('module','exports',ts.transpileModule(fs.readFileSync('lib/ink/sign-window.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(m,m.exports);
let states=0;for(const L of [2,-2,0])for(let ticks=5;ticks<=80;ticks++){
 const s=m.exports.signWindow(L,ticks);assert.equal(s.valid,L!==0&&ticks<=50);
 if(L!==0&&!s.valid){assert.ok(Math.abs(s.witness)<s.radius);assert.ok(L*(L+4*s.witness)<0);}
 if(L===0){assert.ok(s.witness>0&&s.witness<s.radius);assert.ok(4*s.witness>0&&4*(-s.witness)<0);}
 if(s.valid){for(const q of [-.99,-.5,.5,.99])assert.ok(L*(L+4*s.radius*q)>0);}states++;
}
assert.equal(m.exports.signWindow(2,50).valid,true);assert.equal(m.exports.signWindow(2,51).valid,false);
console.log(JSON.stringify({signWindowStates:states,strictRadiusBoundary:'passed',issues:[]}));
