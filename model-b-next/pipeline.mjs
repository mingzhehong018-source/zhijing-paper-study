import { normalizeInput, validateResearch, validateLock, validateArticle, deepLesson, ensure } from './contracts.mjs';
import { editorial, editorialReferences, roles } from './prompts.mjs';
import { parseObject } from './gateway.mjs';
import { developExperiment, bindExperiment } from './experiment.mjs';
import { judge, readerSections } from './quality.mjs';
import { digest, errorCode, withRun } from './store.mjs';
import { searchSources } from './search.mjs';
import { stageSchema, zslieSchema } from './schemas.mjs';

const contract = 'zhijing.model-b-next.v1';
const maxTokens = { research:2400, lock:2300, write:5100, integrate:1500, fact:2800, reader:2200, grade:2000 };
const experimentDecision = 'Judge the learning gain of a small interactive experiment on this actual draft. Find a section where a change of one numeric input, with other conditions fixed, would reveal a result a student could reason about. Prefer a concrete, modest readout (not a duplicate of the lesson). Use skip if no interaction pays off. Copy sectionId verbatim. For build describe the prediction, control, readout, inference and assumptions. For skip use empty strings for unused fields.';
const probeInstruction = 'Write one independent transfer question and scoring criterion for each listed outcome. Use the outcome IDs exactly as object keys. The question should withhold the answer and change a condition when possible. Keep each criterion concise and specific enough to catch an unexplained correct guess.';

export async function runLesson(raw, {dir, gateway, search = searchSources, checkReference, referenceVersion, signal, notify=()=>{}}) {
  const normalized = normalizeInput(raw);
  const {records:supplied, graph, ...learner} = normalized;
  const configuration = {
    contract, editorial, roles, schemas:stageSchema.toString(), editorialReferences, input:normalized,
    gateway:gateway.signature, source:gateway.source, referenceVersion:referenceVersion ?? null
  };
  return withRun(dir, digest(configuration), async store => {
    async function ask(role, input, validate = value=>value, label=role, override) {
      return store.step(label, input, async () => {
        notify(label);
        let correction;
        for (let attempt=0;attempt<2;attempt++) {
          if (signal?.aborted) throw Error('run_cancelled');
          try {
            const instructions = editorial + '\n' + (override?.instructions ?? roles[role]) +
              (correction ? '\nPrevious response failed validation: ' + correction + '. Regenerate cleanly.' : '');
            const result = await gateway.complete({
              stage:role, instructions, input: JSON.stringify(input), signal, maxTokens:maxTokens[role],
              schema:override?.schema ?? stageSchema(role,input)
            });
            const { text, ...metadata } = result;
            await store.log(label,'model_response',metadata);
            const parsed = parseObject(text);
            try {
              return validate(parsed);
            } catch (error) {
              await store.save('invalid-' + label + '-' + (attempt + 1) + '.json', {metadata,response:parsed});
              throw error;
            }
          } catch (error) {
            correction = errorCode(error);
            if (attempt || /model_http_(401|403|404)|run_cancelled/u.test(correction)) throw error;
            await store.log(label,'retry',{error:correction});
          }
        }
      });
    }

    const publish = async (status, details = {}) => {
      const base = {
        contract, status, courseId:learner.courseId, targetNodeId:learner.targetNodeId,
        topic:learner.topic, modelSource:gateway.source
      };
      await store.save('preview.json', {...base,...details});
      const delivered = status === 'delivered';
      const { version, sources=[], article, bridge, experiment } = details;
      await store.save('delivery.json', {
        ...base, version, graph, sourceRefs:sources.map(({id,title,locator,url})=>({id,title,locator,url})),
        lesson: delivered ? deepLesson(article, {...learner,records:sources,graph}) : null,
        experiment: delivered && bridge ? {status:'local_preview_only',digest:experiment.digest,
          binding:bridge} : null
      });
      return {...base,...details};
    };

    let lastPreview;
    try {
      const records = supplied.length ? supplied : await store.step('retrieve', learner.topic, async () => {
        const found = await search(learner.topic);
        ensure(Array.isArray(found) && found.length, 'material_not_found');
        return normalizeInput({ topic:learner.topic, records:found }).records;
      }).catch(error => {
        if (error.message === 'material_not_found') return [];
        throw error;
      });
      if (!records.length) return publish('waiting_for_material', { reason:'material_not_found' });
      const references = editorialReferences.filter((_, index)=>learner.targetNodeId==='harmonic-series' || index!==0);
      const research = await ask('research', {...learner, allowedSourceIds:records.map(r=>r.id),
        records,editorialReferences:references}, value=>validateResearch(value,records));
      if (research.gaps.some(g => g.blocking)) {
        return publish('waiting_for_material',{reason:'research_coverage_gap',gaps:research.gaps,sources:records});
      }
      const {outcomes} = research;
      const lockInput = {learner:{topic:learner.topic,foundation:learner.foundation,
        language:learner.language,baselineCapabilities:learner.baselineCapabilities},outcomes,method:research.method,records},
      string={type:'string'};
      const object=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
      const probeSchema=object(Object.fromEntries(outcomes.map(o=>[o.id,object({question:string,criterion:string})])));
      const probes = await ask('lock',lockInput,value=>validateLock({probes:outcomes.map((o,index)=>({
        id:'probe-'+(index+1),outcomeIds:[o.id],question:value[o.id]?.question,criterion:value[o.id]?.criterion
      }))},outcomes),'lock-coverage',{instructions:probeInstruction,schema:probeSchema});
      let feedback=[];
      let previousArticle;
      const history=[];
      for (let attempt=1;attempt<=2;attempt++) {
        const article = await ask('write', {learner,records,research,feedback,
          ...(previousArticle ? {previousArticle} : {})},
        value=>validateArticle(value,records), 'write-'+attempt);
        previousArticle = article;
        lastPreview={article,version:digest({article}),sources:records,attempt};
        await publish('under_review',lastPreview);
        let experimentResearch=research;
        let experimentArticle=article;
        if (!research.experiment || !article.experimentSectionId) {
          const decision = await ask('integrate',{language:learner.language,scope:learner.scope,article},
            value=>value,'experiment-choice-'+attempt,{instructions:experimentDecision,
              schema:object({decision:{type:'string',enum:['build','skip']},
                sectionId:{type:'string',enum:article.sections.map(s=>s.id)},bottleneck:string,prediction:string,
                variable:string,observable:string,inference:string,boundary:string})})
            .catch(()=>null);
          if (decision?.decision==='build' && article.sections.some(s=>s.id===decision.sectionId)) {
            experimentResearch={...research,experiment:decision};
            experimentArticle={...article,experimentSectionId:decision.sectionId};
          }
        }
        const experiment = await store.step('experiment-'+attempt, {article:experimentArticle,research:experimentResearch,learner,adapter:6}, async () => {
          notify('experiment-'+attempt);
          return developExperiment({article:experimentArticle,research:experimentResearch,input:learner,source:gateway.source,checkReference,
            recordCandidate:(stage,candidate)=>store.save('zslie-'+attempt+'-'+stage+'.json',candidate),
            complete:async request=> {
              const result=await gateway.complete({...request, schema:zslieSchema(request.stage,request.input),
                signal:signal ? AbortSignal.any([signal,request.signal]) : request.signal});
              const {text,...metadata}=result;
              await store.log(request.stage,'model_response',metadata);
              return result;
            }});
        });
        let bridge = null;
        if (experiment.status==='interactive_preview') {
          const section=article.sections.find(s=>s.id===experiment.sectionId);
          try {
            bridge = await ask('integrate',{language:learner.language,section,experiment:{
              binding:experiment.binding,bottleneck:experiment.bottleneck,evidence:experiment.evidence,
              explanation:experiment.explanation,assumptions:experiment.assumptions,model:experiment.scienceModel,
              initial:experiment.samples.initial,observations:experiment.samples.observations
            }}, value=>value.rejection ? null : bindExperiment(article,experiment,value), 'integrate-'+attempt);
            if (!bridge) experiment.integration='rejected';
          } catch (error) { experiment.integration=errorCode(error); }
        }
        const version=digest({article,bridge,experimentDigest:bridge ? experiment.digest : null});
        const sections=readerSections(article,bridge);
        const detail={article,experiment,bridge,version,sources:records,attempt};
        lastPreview=detail;
        // Persist the candidate before review so an interrupted review leaves a readable version.
        await publish('under_review',detail);
        const [fact, reader] = await Promise.all([
          ask('fact',{version,article,sections,outcomes,records,experiment:bridge ? {
            explanation:experiment.explanation,assumptions:experiment.assumptions,model:experiment.scienceModel,
            samples:experiment.samples} : null},undefined,'fact-'+attempt),
          ask('reader',{version,foundation:learner.foundation,language:learner.language,title:article.title,lead:article.lead,
            sections,questions:probes.map(({id,question})=>({id,question}))},undefined,'reader-'+attempt)
        ]);
        const grade=await ask('grade',{version,probes,sections,reader,language:learner.language},undefined,'grade-'+attempt);
        feedback=judge({version,outcomes,probes,sections,fact,reader,grade});
        const review={version,attempt,fact,reader,grade,issues:feedback,mode:'model-simulation'};
        history.push(review);
        await store.save('review.json',{history,probes});
        if (!feedback.length) return publish('delivered',detail);
        if (attempt===2) return publish('needs_revision',{...detail,issues:feedback});
      }
    } catch (error) {
      const reason=errorCode(error);
      await store.log('pipeline','failed',{error:reason});
      return publish('failed',{...lastPreview,reason});
    }
  });
}
