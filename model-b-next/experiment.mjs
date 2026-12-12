import { createZslie } from './vendor/zslie/index.mjs';
import { runScienceState, validateScienceModel } from './vendor/zslie/science-state.mjs';
import { parseObject } from './gateway.mjs';
import { compileFormula } from './formula.mjs';
import { ensure, filled, quoteIn } from './contracts.mjs';
import { digest, errorCode } from './store.mjs';

const labInstructions = `
Write all user-facing fields in the requested language. Return html:null. Select interactive when a compact scienceModel can make the prediction observable. Use a few controls and labelled quantities with explicit units. Each expression is a JSON number or a short formula string, such as "10/(count+1)" or "8/3+(16/3)*exp(-1.5*time)". Use ASCII, + - * / ^, exp(x), min(x,y), max(x,y), sqrt(x), and declared control or earlier quantity IDs. Write fixed constants as numbers. If context supplies equations or ranges, use them as the scientific reference for this activity. State a concrete prediction and how to use a slider to check it. Check every numerical or directional statement in the explanation against the formulas, including limiting values. Copy anchor.quote from context.allowedAnchorQuotes verbatim. Select prose only if no scalar activity helps. The host renders sliders, numeric readouts and bars. A control named time can enable playback.
`;

export function inspectModel(model) {
  if (!model?.controls?.length || !model?.quantities?.length) return { status: 'cannot_verify' };
  const initial = runScienceState(model);
  const observations = model.controls.flatMap(control => [control.min,control.max].map(value =>
    ({ probe: { [control.id]:value }, state: runScienceState(model, { [control.id]:value }) })));
  const corners = 2 ** model.controls.length;
  for (let corner = 0; corner < corners; corner++) {
    const ranges = Object.fromEntries(model.controls.map((control, index) =>
      [control.id, corner & (1 << index) ? control.max : control.min]));
    runScienceState(model, ranges);
  }
  const changes = observations.some(item => digest(item.state.quantities) !== digest(initial.quantities));
  return {status: changes ? 'changes_observed' : 'no_change', initial, observations, corners};
}

export async function developExperiment({article, research, input, complete, source, checkReference, recordCandidate}) {
  const section = article.sections.find(s => s.id === article.experimentSectionId);
  if (!section || !research.experiment) return { status: 'not_requested' };
  const text = section.blocks.filter(b => b.type === 'p').map(b => b.text).join('\n\n');
  if (!text) return {status:'fallback', reason:'no_readable_anchor'};
  const allowedAnchorQuotes = [...new Set(text.split(/[。！？\n]+/u).map(value=>value.trim().slice(0,100))
    .filter(value=>value.length>=8 && text.indexOf(value)===text.lastIndexOf(value)))].slice(0,8);
  let reference;
  const engine = createZslie({
    completeModel: async request => {
      const reviewing = request.stage === 'review';
      const data = parseObject(request.input);
      if (data.content?.scienceModel) {
        data.hostReadouts = inspectModel(data.content.scienceModel);
        if (reference) data.independentReference = reference;
      }
      const options={
        ...request, input:JSON.stringify(data), stage: 'zslie.' + request.stage,
        instructions: request.instructions + (reviewing
          ? ' The host renders one slider per control and a live readout per quantity. Compare every claim in the explanation and evidence with hostReadouts, units, boundary, and independentReference if present. A statement about initial, limiting or comparative values must agree with the model. Flag an explicit mismatch even if reference samples pass. Keep findings concise and every location, claim and evidence nonempty.'
          : labInstructions),
        maxTokens: reviewing ? 1700 : 2700
      };
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const result = await complete(options);
          const candidate = parseObject(result.text);
          await recordCandidate?.(request.stage + (attempt ? '-retry' : ''),candidate);
          if (reviewing) {
            ensure(Array.isArray(candidate.findings) && candidate.findings.every(finding =>
              filled(finding?.location) && filled(finding?.claim) && filled(finding?.evidence)) &&
              Array.isArray(candidate.protectedContent) && candidate.protectedContent.every(filled),
            'invalid_review_response');
            return result;
          }
          if (candidate.mode === 'interactive') {
            for (const quantity of candidate.scienceModel?.quantities ?? []) {
              if (typeof quantity.expression === 'string') quantity.expression = compileFormula(quantity.expression);
            }
            validateScienceModel(candidate.scienceModel);
            ensure(inspectModel(candidate.scienceModel).status === 'changes_observed', 'invalid_interactive_readout');
          }
          candidate.html = candidate.mode === 'interactive' ? '<!doctype html><html><head></head><body></body></html>' : null;
          return {...result,text:JSON.stringify(candidate)};
        } catch (error) {
          const code = errorCode(error);
          if (attempt || code.startsWith('model_http_') || request.signal.aborted) throw error;
          options.instructions += ' The previous response failed validation (' + code +
            '). Correct the named error and return a complete response.';
        }
      }
    },
    modelSource:source,
    checkReference: checkReference && (async request => {
      reference = await checkReference(request);
      return reference;
    }),
    budget: {revisions:1,calls:4,timeoutMs:600_000,maxBytes:60_000}
  });
  const raw = await engine.generate({
    goal:research.goal, learnerBackground:input.foundation, currentNodeId:input.targetNodeId,
    course:{title:article.title,nodes:[{id:input.targetNodeId,title:section.title,text,
      sourceIds: [...new Set(section.blocks.flatMap(b=>b.sourceIds))]}]},
    context:{language:input.language,experiment:research.experiment,sectionId:section.id,allowedAnchorQuotes}
  });
  const base = { sectionId:section.id, engine:'ZSLIE v0.1.2', digest:raw.digest, trace:raw.trace };
  if (raw.failure || raw.status !== 'draft' || !raw.quality?.review) {
    return {...base,status:'fallback',reason:errorCode({message:raw.failure ?? raw.status}),quality:raw.quality};
  }
  if (raw.quality.review.verdict !== 'keep' || raw.quality.review.findings.some(f=>f.blocking && f.confirmed) ||
      ['science_failed','reference_protocol_error'].includes(raw.quality.reference.status)) {
    return {...base,status:'fallback',reason:'experiment_review_failed',quality:raw.quality};
  }
  const { mode,anchor,scienceModel,bottleneck,evidence,explanation,assumptions } = raw.content;
  const binding = { nodeId:input.targetNodeId, quote:text.slice(anchor.start,anchor.end), passageDigest:anchor.passageDigest };
  const details = { ...base, mode, binding, bottleneck, evidence, explanation, assumptions, quality:raw.quality };
  if (mode === 'prose') return {...details,status:'prose'};
  try {
    const samples = inspectModel(scienceModel);
    ensure(samples.status==='changes_observed', 'invalid_interactive_readout');
    return {...details,status:'interactive_preview',scienceModel,samples};
  } catch (err) {
    return {...details,status:'fallback',reason:errorCode(err)};
  }
}

export function bindExperiment(article, experiment, integrate) {
  const { blockId, quote, before, after } = integrate;
  const section = article.sections.find(s => s.id === experiment.sectionId);
  const paragraphs = section?.blocks.filter(b=>b.type==='p') ?? [];
  const block = paragraphs.find(b => b.id === blockId);
  const engineQuote = experiment.binding?.quote;
  ensure(quoteIn(quote,block?.text) && quote.length <= 140 && filled(before) && filled(after) &&
    before.length <= 1200 && after.length <= 1200,
  'experiment_bridge_contract');
  const boundExactly = paragraphs.filter(p=>p.text.includes(engineQuote)).length === 1 &&
    block.text.includes(engineQuote);
  ensure(boundExactly && (quote.includes(engineQuote) || engineQuote.includes(quote)), 'experiment_bridge_moved');
  const occurrences = paragraphs.flatMap(b => b.text.split(quote)).length - paragraphs.length;
  ensure(occurrences === 1, 'experiment_bridge_ambiguous');
  return { sectionId:section.id, blockId, quote, before, after, blockDigest:digest(block), experimentDigest:experiment.digest };
}
