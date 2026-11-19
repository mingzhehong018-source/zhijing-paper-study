import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

const require=createRequire(import.meta.url),root=process.cwd(),cache=new Map();
function load(input){
 const base=path.resolve(input),file=path.extname(base)?base:[base+'.ts',base+'.tsx'].find(fs.existsSync);
 assert.ok(file,'Missing local module '+input);
 if(cache.has(file))return cache.get(file).exports;
 const module={exports:{}};cache.set(file,module);
 const {outputText}=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX}});
 new Function('require','module','exports',outputText)(id=>id.startsWith('@/')?load(path.join(root,id.slice(2))):id.startsWith('.')?load(path.resolve(path.dirname(file),id)):require(id),module,module.exports);
 return module.exports;
}
const {knowledge,childrenOf,courseFor}=load('lib/ink/content.ts');
const {scopeTransition,mapLayout}=load('components/ink/map-layout.ts');
const ScopeMotion=load('components/ink/scope-motion.tsx').default;
const scopes=knowledge.filter(n=>childrenOf(n.id).length);
assert.deepEqual(scopeTransition('course','bounds'),{kind:'in',fromPivot:'reals',toPivot:'bounds'});
assert.deepEqual(scopeTransition('bounds','course'),{kind:'out',fromPivot:'bounds',toPivot:'reals'});
assert.deepEqual(scopeTransition('bounds','logic'),{kind:'across',fromPivot:'bounds',toPivot:'logic'});
assert.equal(scopeTransition('bounds','bounds'),null);
assert.equal(scopeTransition('course','supremum'),null);
assert.equal(scopeTransition('unknown','course'),null);
let rendered=0,adjacent=0;
const kinds={in:0,out:0,across:0};
for(const from of scopes)for(const to of scopes){
 if(from.id===to.id)continue;
 const plan=scopeTransition(from.id,to.id);assert.ok(plan,from.id+' → '+to.id);kinds[plan.kind]++;
 if(from.parent===to.id||to.parent===from.id)adjacent++;
 for(const mobile of [false,true]){
  const a=mapLayout(from.id,mobile),b=mapLayout(to.id,mobile);
  assert.ok([a.root,...a.nodes].some(n=>n.id===plan.fromPivot),'Source pivot missing');
  assert.ok([b.root,...b.nodes].some(n=>n.id===plan.toPivot),'Destination pivot missing');
  const view={x:24,y:-18,zoom:1.15};
  const markup=renderToStaticMarkup(React.createElement('svg',null,React.createElement(ScopeMotion,{from:{scope:from.id,mobile,selected:a.nodes[0].id,view},to:{scope:to.id,mobile,selected:to.id,view:{x:0,y:0,zoom:1}},progress:.5})));
  assert.ok(markup.includes('data-transition="'+plan.kind+'"'));
  assert.ok(!/\b(?:NaN|Infinity)\b/.test(markup),'Non-finite motion geometry');rendered++;
 }
}
assert.equal(adjacent,scopes.filter(n=>n.parent).length*2,'Not every hierarchy edge was exercised');
const leaves=knowledge.filter(n=>['concept','theorem','method'].includes(n.kind));
for(const leaf of leaves)for(const mobile of [false,true]){
 const rootId=courseFor(leaf.id).root.id;
 const markup=renderToStaticMarkup(React.createElement('svg',null,React.createElement(ScopeMotion,{from:{scope:rootId,mobile,selected:rootId,view:{x:0,y:0,zoom:1}},to:{scope:leaf.parent,mobile,selected:leaf.id,view:{x:0,y:0,zoom:1}},progress:.5})));
 assert.ok(markup.includes('scale(1.07)'),'Selected leaf lost its elevation scale: '+leaf.id);
 assert.ok(!/\b(?:NaN|Infinity)\b/.test(markup),'Non-finite selected geometry');rendered++;
}
console.log(JSON.stringify({scopes:scopes.length,adjacentDirections:adjacent,kinds,selectedLeafTargets:leaves.length,desktopAndNarrowRenders:rendered,issues:[]},null,2));
