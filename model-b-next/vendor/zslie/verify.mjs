import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {Script} from 'node:vm';
import {createZslie} from './index.mjs';
import {buildActivityPage} from './activity.mjs';
import {createCompletion} from './model-client.mjs';

const specimens=[
  {level:'高中物理',title:'固定压力差下的液体柱',text:'同一种静止液体中，两点间压差等于密度乘重力加速度再乘深度差。先固定两点的深度差，再让两点一起下移。两处压强都增加，但差值不变。以一个深度单位对应一个归一化表压单位，取两点的深度差为 2 个单位。比较时忽略液体压缩。',goal:'区分局部压强和压差',
    explanation:'把两个测点同时下移相同距离。两处表压各增加同一个量，因此相减后压差保持不变。图中两根条共用同一刻度，比较两条的上端间距。',
    evidence:'在以 1 为距离单位的归一化示例中，两个测点的深度差固定为 2，两根压强条同步增高，上端差值恒为 2',issue:'scientific'},
  {level:'高中化学',title:'动态平衡与同位素示踪',text:'在封闭容器中，理想化的 A 与 B 可以互相转化。达到平衡时两个方向每秒交换的平均数量相等，宏观组成恒定。用一份示踪标记区分属于 A 或 B 的粒子，标记随粒子转移。',goal:'解释组成恒定与持续交换如何同时出现',
    explanation:'在对称的离散示意中，每一步从 A 和 B 各交换一个粒子。两边数量保持相等，带标记的粒子仍可能换边。这里的单步对应配对交换的示意。',
    evidence:'总数保持不变，标记随粒子交换位置',issue:'visual'},
  {level:'大学计算机',title:'用栈检查括号的嵌套',text:'由左向右读括号串。遇到左括号压栈，遇到右括号只可与栈顶左括号配对。结束时栈须为空。字符总数相等无法保证合法嵌套，例如 ([)]。',goal:'解释为什么必须用栈顶而非只计数',
    explanation:'逐字符处理时，栈顶代表尚未闭合的最内层括号。输入 ([)] 时，读到 ) 的瞬间栈顶为 [，因此应拒绝。比较合法串 ([]) 的同一位置。',
    evidence:'同一步同时显示当前字符、栈顶和匹配结果',issue:'education'},
  {level:'大学统计',title:'混合组均值与组大小',text:'两个组的总体样本均值等于各组均值按组样本数量加权。两组均值相同或者样本数量相同是简单均值恰好成立的情形。',goal:'解释改变组大小如何拉动总体均值',
    explanation:'用组总和相加再除以总人数。取一个值为 2 的样本和三个均值为 6 的样本，合并均值为 (2+18)/4=5。人数相等时才可把组均值各赋一半权重，或两组均值本身相等。',
    evidence:'人数 1 和 3 时合并均值为 5',issue:null}
];

function artifact(item, repaired) {
  const body=item.issue==='scientific'
    ? `<label>共同深度偏移 <input id="offset" type="range" min="0" max="10" value="0"></label><meter id="p" max="14"></meter><meter id="q" max="14"></meter><output id="read"></output><script>
const offset=document.getElementById('offset');
function draw(){const a=+offset.value+1,b=a+${repaired?2:3};document.getElementById('p').value=a;document.getElementById('q').value=b;document.getElementById('read').textContent='浅点 '+a+'，深点 '+b+'，差 '+(b-a)+'（归一化单位）';}
offset.oninput=draw;draw();</script>`
    : item.issue==='visual'
    ? `<button id="step">交换一对粒子</button><svg viewBox="0 0 240 72" role="img" aria-label="左右区室各两粒子"><path d="M0 0H240V72H0ZM120 0V72" fill="none" stroke="#475569"/><circle id="tag" cy="37" r="10" fill="#b45309"/><circle id="peer" cy="37" r="10" fill="#0f766e"/><circle cx="35" cy="37" r="10" fill="#0f766e"/><circle cx="204" cy="37" r="10" fill="#0f766e"/></svg><output id="state"></output><script>
let phase=0;const get=id=>document.getElementById(id);function draw(){get('tag').setAttribute('cx',phase?165:75);get('peer').setAttribute('cx',phase?${repaired?75:165}:165);get('state').textContent='A 区 2，B 区 2。带标记粒子位于 '+(phase?'B':'A')+' 区。';}
get('step').onclick=()=>{phase=1-phase;draw()};draw();</script>`
    : `<label>括号串 <select id="seq"><option>([])</option><option>([)]</option></select></label><button id="next">处理下一个字符</button><output id="info"></output><script>
const get=id=>document.getElementById(id);let i=0,stack=[],failed=false,finished=false;
get('seq').onchange=()=>{i=0;stack=[];failed=false;finished=false;get('next').disabled=false;get('info').textContent='起始栈为空'};
get('next').onclick=()=>{if(failed||finished)return;const s=get('seq').value,c=s[i++],top=stack.at(-1);if(c==='('||c==='[')stack.push(c);else if((c===')'?'(':'[')===top)stack.pop();else failed=true;
finished=i===s.length;get('next').disabled=failed||finished;get('info').textContent=${repaired?"'当前 '+c+'，处理前栈顶 '+(top??'空')+'，处理后栈 '+(stack.join('')||'空')+'。'+":"''+"}(failed?'失配':finished?(stack.length?'仍未闭合':'匹配结束'):'继续');};get('seq').onchange();</script>`;
  return {anchor:{nodeId:'source-1',quote:item.text.split('。')[0]},bottleneck:item.goal,
    evidence:[item.evidence],explanation:item.explanation,assumptions:['使用原材料定义的理想模型。'],
    mode:item.issue?'interactive':'prose',html:item.issue?`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${item.title}</title><style>body{font:18px/1.6 system-ui;color:#173536;padding:20px}output,svg,meter{display:block;margin:12px 0}svg{max-width:440px}</style></head><body><main><h1>${item.title}</h1>${body}</main></body></html>`:null,
    scienceModel:item.issue==='scientific'?{kind:'quantitative',boundary:'受控验证夹具：固定深度差下的归一化压差，offset仅为共同深度平移。',controls:[{id:'offset',label:'共同深度偏移',min:0,max:10,initial:0}],quantities:[{id:'pressure_difference',label:'压差',unit:'normalized pressure',expression:repaired?2:3}]}:null};
}

const out=process.argv[2];
if(out) {
  const exists=await (await import('node:fs/promises')).stat(out).then(()=>true,error=>{
    if(error.code==='ENOENT') return false;
    throw error;
  });
  if(exists) throw Error('Verification output already exists. Choose a new output directory to preserve prior evidence.');
}
const requests=[];
const mockCompletion=createCompletion({apiKey:'test-secret',provider:'mock-provider',
  model:'approved-model-id',protocol:'responses-v1',
  baseUrl:'https://mock-provider.example/v1',fetchImpl:async(url,init)=>{
    requests.push({url:String(url),body:JSON.parse(init.body),redirect:init.redirect});
    const tool=requests.at(-1).body.tools;
    return Response.json({status:'completed',model:'approved-model-id',id:'mock-response',
      usage:{input_tokens:7,output_tokens:2},output:tool?[{type:'function_call',name:'acknowledge',arguments:'{}'}]:
        [{type:'message',content:[{type:'output_text',text:'{}'}]}]});
  }});
await mockCompletion({instructions:'synthetic',input:[{role:'user',content:[{type:'input_text',text:'test'},
  {type:'input_image',image_url:'data:image/png;base64,AAAA'}]}]});
await mockCompletion({instructions:'synthetic tool check',input:'test',probe:'tools'});
assert.throws(()=>createCompletion({apiKey:'test-secret',model:'approved-model-id',fetchImpl:()=>{
  throw Error('A provider must be explicit before any request.');
}}),/ZSLIE_PROVIDER/u);
for(const baseUrl of [
  'http://mock-provider.example/v1',
  'https://user:pass@mock-provider.example/v1',
  'https://mock-provider.example/v1?route=elsewhere',
  'https://mock-provider.example/v1#fragment',
  'https://mock-provider.example/api/../v1',
  'https://mock-provider.example/v1%2f..%2fprivate',
  'https://mock-provider.example/v1/responses',
  'https://mock-provider.example/api'
]) assert.throws(()=>createCompletion({apiKey:'test-secret',model:'approved-model-id',
  provider:'mock-provider',protocol:'responses-v1',baseUrl}),/ZSLIE_API_BASE_URL/u);
const originalModel=process.env.ZSLIE_MODEL;
const originalZhijingModel=process.env.ZHIJING_MODEL;
const originalAiNativeModel=process.env.AI_NATIVE_MODEL;
try {
  delete process.env.ZSLIE_MODEL;
  process.env.ZHIJING_MODEL='legacy-model-must-not-be-used';
  process.env.AI_NATIVE_MODEL='legacy-model-must-not-be-used';
  assert.equal((await createZslie().probe()).modelConfigured,false);
} finally {
  if(originalModel===undefined) delete process.env.ZSLIE_MODEL;
  else process.env.ZSLIE_MODEL=originalModel;
  if(originalZhijingModel===undefined) delete process.env.ZHIJING_MODEL;
  else process.env.ZHIJING_MODEL=originalZhijingModel;
  if(originalAiNativeModel===undefined) delete process.env.AI_NATIVE_MODEL;
  else process.env.AI_NATIVE_MODEL=originalAiNativeModel;
}
assert.equal(requests[0].url,'https://mock-provider.example/v1/responses');
assert.equal(requests[0].redirect,'error');
assert.equal(requests[0].body.input[0].content[1].type,'input_image');
assert.equal(requests[1].body.tools[0].name,'acknowledge');
const configurationProbe=await createZslie().probe();
assert.equal(configurationProbe.status,'missing_configuration');
assert.equal(configurationProbe.credentialConfigured,Boolean(process.env.ZSLIE_API_KEY));
let cases=0;
for(const item of specimens) {
  const input={goal:item.goal,learnerBackground:item.level,materials:[{title:item.title,text:item.text}]};
  let repaired=false;
  const completeModel=async ({stage})=>{
    if(stage==='repair') repaired=true;
    const metadata={provider:'Codex-controlled-test',model:'controlled-fixture',
      usage:{input_tokens:11,output_tokens:7},cost:{amount:0,currency:'USD',source:'controlled-fixture'},
      responseId:'controlled-'+stage,elapsedMs:1};
    if(stage!=='review') return {text:JSON.stringify(artifact(item,repaired)),...metadata};
    const findings=!repaired&&item.issue?[{category:item.issue,location:'activity update',
      claim:{scientific:'深度差设成 3 而非解释所需的 2',visual:'交换后两个圆重叠',education:'缺少操作前的栈顶与当前字符'}[item.issue],
      evidence:item.evidence,confirmed:true,blocking:true}]:[];
    return {text:JSON.stringify({verdict:findings.length?'revise':'keep',findings,protectedContent:[item.explanation]}),...metadata};
  };
  const options={engine:'zslie',completeModel};
  if(item.issue==='scientific') options.getReference=async()=>({
    source:'Hydrostatic pressure law with independently specified two-unit depth separation',
    samples:[{controls:{offset:0},quantities:{pressure_difference:{value:2,unit:'normalized pressure',tolerance:0}}}]
  });
  const endpoint = process.argv.includes('--platform')
    ? (await import('../platform/science-generation.mjs')).createScienceCourseEndpoint(options)
    : createZslie(options);
  const draft=process.argv.includes('--platform')
    ? await (await endpoint.generate(new Request('http://localhost/generate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(input)}))).json()
    : await endpoint.generate(input);
  assert.equal(draft.status,'draft');
  assert.equal(draft.failure,null);
  assert.ok(draft.trace.every(call=>call.provider==='Codex-controlled-test'&&call.usage?.input_tokens===11&&
    call.cost?.source==='controlled-fixture'&&call.responseId?.startsWith('controlled-')));
  assert.equal(draft.versions.length,item.issue?2:1);
  assert.equal(draft.quality.reference.status,item.issue==='scientific'?'passed':'cannot_verify');
  if(item.issue==='scientific') assert.equal(draft.versions[0].reference.status,'science_failed');
  if(item.issue==='scientific') {
    assert.equal(draft.versions[0].migration.status,'science_failed');
    assert.equal(draft.versions[1].migration.status,'sample_scope_passed');
    assert.ok(draft.versions[1].migration.scope.includes('unsampled inputs'));
  } else {
    assert.equal(draft.quality.migration.status,item.issue?'not_migrated':'not_applicable');
  }
  assert.equal(draft.quality.browser.status,item.issue?'not_run':'not_applicable');
  assert.equal(draft.quality.review.verdict,'keep');
  const preview=endpoint.preview(draft);
  assert.ok(preview.includes('<mark>'));
  assert.ok(!preview.includes('<iframe'));
  await assert.rejects(endpoint.publish(draft),/independent_acceptance/);
  const publisher=createZslie({completeModel,loadDraft:async()=>draft,accept:async({digest})=>({
    digest,science:'approved',education:'approved',reference:'independently_verified',blocking:false
  })});
  if(item.issue) await assert.rejects(publisher.publish(draft),/draft_quality_gate_failed/);
  else assert.equal((await publisher.publish(draft)).status,'published'); // Simulated trusted acceptance
  if(item.issue) {
    assert.notEqual(draft.versions[0].content.html,draft.content.html);
    const code=draft.content.html.split('<script>')[1].split('</script>')[0];
    new Script(code);
    const host=buildActivityPage(draft.content);
    assert.ok(host.includes('sandbox="allow-scripts"'));
    assert.ok(!host.includes('zhijing-audit'));
  }
  if(out) {
    const folder=join(out,'case-'+(++cases));
    await mkdir(folder,{recursive:true});
    await writeFile(join(folder,'input.json'),JSON.stringify(input,null,2),{flag:'wx'});
    await writeFile(join(folder,'result.json'),JSON.stringify(draft,null,2),{flag:'wx'});
    await writeFile(join(folder,'course.html'),preview,{flag:'wx'});
    for(const v of draft.versions) if(v.content.html) await writeFile(join(folder,'activity-'+v.revision+'.html.txt'),v.content.html,{flag:'wx'});
  }
}
console.log('PASS four controlled material-to-course cases, three actual source repairs, one keep, and publication gates');

