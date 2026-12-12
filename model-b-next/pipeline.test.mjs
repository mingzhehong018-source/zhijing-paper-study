import assert from 'node:assert/strict';
import { mkdtemp,readFile,rm } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { normalizeInput } from './contracts.mjs';
import { bindExperiment,inspectModel } from './experiment.mjs';
import { runLesson } from './pipeline.mjs';
import { judge } from './quality.mjs';
import { renderPreview } from './preview.mjs';
import { digest,readJson,withRun } from './store.mjs';
import { compileFormula } from './formula.mjs';
import { runScienceState } from './vendor/zslie/science-state.mjs';

const record={id:'source',title:'受控材料',locator:'第 1 段',excerpt:'An ideal resistor at constant temperature obeys V = IR.'};
const paragraph={id:'principle',type:'p',text:'对于理想电阻，保持电阻恒定时，把电流加倍会使电压也加倍。',sourceIds:['source']};
const article={title:'欧姆定律',lead:'同一个电阻，两种电流。',takeaways:[],
  sections:[{id:'relationship',title:'固定电阻后改变电流',blocks:[paragraph]}],experimentSectionId:'relationship'};
const outcome={id:'outcome-1',text:'在电阻固定时预言电压的变化',sourceIds:['source']};
const probe={id:'change',outcomeIds:[outcome.id],question:'只提高电流会怎样？',criterion:'用恒定电阻与乘积说明方向。'};
const answer={id:probe.id,answer:'电阻固定，电流加倍，所以电压加倍。',blockId:paragraph.id,quote:paragraph.text,blockage:''};
const check={id:outcome.id,decision:'pass',blockId:paragraph.id,quote:paragraph.text,reason:'电压与电流的比例由电阻给定。'};
const model={kind:'quantitative',boundary:'理想电阻，温度保持恒定。',controls:[
  {id:'current',label:'电流',min:1,max:4,initial:2}],quantities:[
  {id:'voltage',label:'电压',unit:'V',expression:{op:'multiply',args:[4,{op:'value',id:'current'}]}}]};

function mockGateway({badExperiment=false}={}) {
  const calls=[];
  return {
    calls,source:'controlled-test',signature:{name:'fixture-v1'},
    async complete({stage,input}) {
      const data=JSON.parse(input);
      calls.push({stage,data});
      const responses={
        research:{title:article.title,goal:outcome.text,method:'保持一个量不变，推理另一个量。',reasoning:['电阻固定'],outcomes:[{text:outcome.text,sourceIds:outcome.sourceIds}],gaps:[],
          experiment:{bottleneck:'比例',prediction:'加倍',variable:'电流',observable:'电压',inference:'正比例',boundary:'恒温'}},
        lock:{[outcome.id]:{question:probe.question,criterion:probe.criterion}},
        write:article,
        'zslie.create':{anchor:{nodeId:'ohm',quote:badExperiment ? '正文中不存在的引文' : paragraph.text},
          mode:'interactive',bottleneck:'观察比值',evidence:['显示电压'],explanation:'固定电阻改变电流。',
          assumptions:['恒温'],html:'<!doctype html><html><head></head><body></body></html>',scienceModel:model},
        'zslie.review':{findings:[],protectedContent:[],verdict:'keep'},
        integrate:{before:'把电流加倍，先预测电压。',after:'电压加倍时，比值保持四欧姆。',blockId:paragraph.id,quote:paragraph.text},
        fact:{version:data.version,issues:[],checks:[check]},
        reader:{version:data.version,answers:[{...answer,id:'probe-1'}]},
        grade:{version:data.version,checks:[{id:'probe-1',decision:'pass',reason:'完成了比值推理。'}]}
      };
      assert.ok(responses[stage]);
      return {text:JSON.stringify(responses[stage]),model:'fixture'};
    }
  };
}

async function runTest(t) {
  const dir=await mkdtemp(join(process.cwd(),'.model-b-next-test-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  return dir;
}

test('Model A evidence spans and graph identities survive normalization',()=>{
  const input=normalizeInput({direction:'欧姆定律',materialPack:{courseId:'physics',targetNodeId:'ohm',
    evidence:[{...record,excerpts:[{id:'p1',location:'第 1 页',text:record.excerpt}]}]},
    graph:{nodes:[{id:'ohm'},{id:'current'}],edges:[{source:'ohm',target:'current',reason:'物理量'}]}});
  assert.equal(input.records[0].id,'source:p1');
  assert.equal(input.records[0].locator,'第 1 页');
  assert.equal(input.graph.edges[0].target,'current');
  assert.throws(()=>normalizeInput({topic:'test',conceptId:'missing',graph:input.graph}),/input_graph_links/);
});

test('full pipeline runs the upstream engine, isolates scoring, and resumes',async t=>{
  const dir=await runTest(t);
  const gateway=mockGateway();
  const input={topic:'欧姆定律',conceptId:'ohm',records:[record]};
  const output=await runLesson(input,{dir,gateway,search:()=>assert.fail('search called for supplied input')});
  assert.equal(output.status,'delivered');
  assert.ok(output.bridge,JSON.stringify(output.experiment));
  assert.equal(output.bridge.blockDigest,digest(paragraph));
  assert.equal(output.experiment.samples.initial.quantities.voltage.value,8);
  assert.equal(output.experiment.samples.observations.at(-1).state.quantities.voltage.value,16);
  const write=gateway.calls.find(c=>c.stage==='write');
  const reader=gateway.calls.find(c=>c.stage==='reader');
  const review=gateway.calls.find(c=>c.stage==='zslie.review');
  assert.equal(review.data.hostReadouts.initial.quantities.voltage.value,8);
  assert.ok(!JSON.stringify(write).includes(probe.criterion));
  assert.ok(!JSON.stringify(reader).includes(probe.criterion));
  assert.match(renderPreview([output]),/data-experiment/);
  assert.match(renderPreview([output]),/保持电阻恒定/);
  const delivery=await readJson(join(dir,'delivery.json'));
  assert.equal(delivery.lesson.id,'ohm');
  assert.equal(delivery.graph.nodes[0].id,'ohm');
  assert.equal(await runLesson(input,{dir,gateway}).then(r=>r.version),output.version);
  assert.equal(gateway.calls.filter(c=>c.stage==='write').length,1);
  assert.match(await readFile(join(dir,'events.ndjson'),'utf8'),/"resumed"/);
});

test('invalid experiment anchor leaves a readable article and no activity mount',async t=>{
  const output=await runLesson({topic:'欧姆定律',conceptId:'ohm',records:[record]},
    {dir:await runTest(t),gateway:mockGateway({badExperiment:true})});
  assert.equal(output.status,'delivered');
  assert.equal(output.experiment.status,'fallback');
  assert.equal(output.bridge,null);
  assert.ok(!renderPreview([output]).includes('<aside class="lab" data-experiment>'));
  const changed={...article,sections:[{...article.sections[0],blocks:[{...paragraph,text:'已改写'}]}]};
  assert.throws(()=>bindExperiment(changed,{sectionId:'relationship',binding:{quote:paragraph.text}},
    {before:'提示',after:'复核',blockId:paragraph.id,quote:paragraph.text}),/experiment_bridge_contract/);
});

test('review rejects correct guesses, unrelated quote and wrong-version records',()=>{
  const version='same';
  const run={version,outcomes:[outcome],probes:[probe],sections:article.sections,
    fact:{version,issues:[],checks:[check]},reader:{version,answers:[answer]},
    grade:{version,checks:[{id:probe.id,decision:'pass',reason:'由公式得出。'}]}};
  assert.deepEqual(judge(run),[]);
  assert.equal(judge({...run,reader:{version,answers:[{...answer,blockage:'跳过固定条件'}]}}).length,1);
  assert.equal(judge({...run,grade:{...run.grade,version:'different'}}).length,1);
  assert.equal(judge({...run,fact:{...run.fact,checks:[{...check,quote:'无法定位的另一段内容'}]}}).length,1);
});

test('non-finite interaction corners and concurrent writers surface as errors',async t=>{
  const singular={...model,controls:[{...model.controls[0],min:0}],quantities:[
    {...model.quantities[0],expression:{op:'divide',args:[4,{op:'value',id:'current'}]}}]};
  assert.throws(()=>inspectModel(singular),/invalid_model_division/);
  const dir=await runTest(t);
  await withRun(dir,'same',async()=>{
    await assert.rejects(withRun(dir,'same',()=>{}),/run_locked/);
  });
  await assert.rejects(withRun(dir,'different',()=>{}),/run_fingerprint_changed/);
});

test('bounded formula input compiles without executing model text',()=>{
  const exponential={...model,quantities:[{...model.quantities[0],
    expression:compileFormula('2 + exp(-0.5*current) + 10/(1+current)^2')}]};
  const expected=2+Math.exp(-1)+10/9;
  assert.equal(runScienceState(exponential).quantities.voltage.value,expected);
  assert.throws(()=>compileFormula('process.exit(1)'),/invalid_formula/);
  assert.throws(()=>compileFormula('fetch(current)'),/invalid_formula_function/);
});
