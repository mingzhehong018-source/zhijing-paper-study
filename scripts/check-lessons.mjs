import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import ts from 'typescript';import katex from 'katex';
const require=createRequire(import.meta.url),cache=new Map();function load(relative){const filename=path.resolve(relative);if(cache.has(filename))return cache.get(filename).exports;const m={exports:{}};cache.set(filename,m);const {outputText}=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});new Function('require','module','exports',outputText)(id=>id.startsWith('.')?load(path.resolve(path.dirname(filename),id+'.ts')):require(id),m,m.exports);return m.exports;}
const {deepLessons}=load('lib/ink/lessons.ts'),{deepLessonIds}=load('lib/ink/lesson-index.ts'),{knowledge,courseFor}=load('lib/ink/content.ts'),known=new Set(knowledge.map(n=>n.id)),issues=[],seen=new Set();let mathCount=0,proofCount=0,sectionCount=0;
function math(tex,where){try{katex.renderToString(tex,{throwOnError:true,strict:'error',trust:false});mathCount++;}catch(e){issues.push(where+': '+e.message)}}
function text(s,where){if(typeof s!=='string'||!s.trim()){issues.push(where+': missing text');return;}if((s.match(/\$/g)||[]).length%2)issues.push(where+': unbalanced math delimiters');const parts=s.split(/\$([^$]+)\$/g);for(let i=1;i<parts.length;i+=2)math(parts[i],where);}
for(const lesson of deepLessons){const id=lesson.id;if(seen.has(id)||!known.has(id))issues.push('Duplicate/unknown lesson '+id);seen.add(id);if(lesson.sourcePages[0]>lesson.sourcePages[1]||lesson.sourcePages[0]<courseFor(id).firstPage||lesson.sourcePages[1]>courseFor(id).lastPage)issues.push(id+': invalid source range');if(lesson.sections.length<5)issues.push(id+': incomplete section structure');const anchors=new Set();text(lesson.lead,id);
for(const section of lesson.sections){sectionCount++;const where=id+'/'+section.id;if(!section.id||anchors.has(section.id))issues.push(where+': duplicate/missing anchor');anchors.add(section.id);if(section.summary||!section.blocks.length)text(section.summary,where);for(const b of section.blocks){if(b.type==='p')text(b.text,where);if(b.type==='pause'){text(b.question,where);text(b.answer,where);}if(b.type==='math'){math(b.tex,where);if(b.label)text(b.label,where);}if(b.type==='callout')text(b.text,where);if(b.type==='table')for(const s of [...b.headers,...b.rows.flat()])text(s,where);if(b.type==='proof'){proofCount++;text(b.given,where);text(b.goal,where);text(b.conclusion,where);if(!b.steps.length)issues.push(where+': empty proof');for(const s of b.steps){text(s.body,where);text(s.why,where);if(!s.title)issues.push(where+': step missing title');}}}}
for(const c of lesson.connections)if(!known.has(c.id))issues.push(id+': broken connection '+c.id);for(const s of lesson.takeaways)text(s,id+'/takeaways');}
for(const id of deepLessonIds)if(!seen.has(id))issues.push('Published status without article: '+id);for(const id of seen)if(!deepLessonIds.includes(id))issues.push('Article absent from index: '+id);
const {statisticsLessonIds,statisticsSourceFor}=load('lib/ink/mth113-curriculum.ts');
const {learningTrailFor}=load('lib/ink/learning-trails.ts');
const {statisticsDefinitions}=load('lib/ink/statistics-definitions.ts');
for(const id of statisticsLessonIds)text(statisticsDefinitions[id.slice('stats-'.length)],id+'/definition');
const {courseCoverageComplete,readingRouteOf,findKnowledge}=load('lib/ink/content.ts');
const statsRoute=readingRouteOf('mth113'),statsPositions=new Map(statsRoute.map((n,i)=>[n.id,i]));
const statsWeeks=new Set(statsRoute.map(n=>statisticsSourceFor(n.id)?.week));
if(statsRoute.length!==statisticsLessonIds.length||!courseCoverageComplete('mth113')||statsWeeks.size!==10||statsWeeks.has(undefined))issues.push('MTH113: incomplete weekly coverage');
for(const n of statsRoute)for(const id of n.prerequisites){
 if(!statsPositions.has(id)||statsPositions.get(id)>=statsPositions.get(n.id))issues.push(n.id+': prerequisite is missing or later in the route: '+id);
}
for(const step of learningTrailFor('MTH113').steps){
 if(!statsPositions.has(step.id)||!seen.has(step.id))issues.push('MTH113: unlinked trail step '+step.id);
 text(step.idea,step.id+'/trail');
}
if(findKnowledge('la-least-squares').id!=='la-least-squares')issues.push('MTH113: least-squares cross-course target missing');
for(const [id,tex] of Object.entries(load('lib/ink/visual-math.ts').visualMath))math(tex,'visual/'+id);
console.log(JSON.stringify({lessons:deepLessons.length,sections:sectionCount,proofs:proofCount,mathExpressions:mathCount,remaining:knowledge.filter(n=>["concept","theorem","method"].includes(n.kind)&&!seen.has(n.id)).length,issues},null,2));if(issues.length)process.exit(1);
// Every published route must resolve through the lazy path, including old articles.
const {loadDeepLesson}=load('lib/ink/lesson-loader.ts');
for(const id of deepLessonIds){const lazy=await loadDeepLesson(id);if(!lazy||lazy.id!==id)throw new Error('Lazy article missing: '+id);}
if(await loadDeepLesson('not-a-course-concept'))throw new Error('Unknown ID resolved to an article');
console.log('Lazy article routing: '+deepLessonIds.length+' published IDs verified.');
