import {runScienceState} from './science-state.mjs';

// Reference samples are supplied by the evaluator, independently of generation.
export function checkIndependentReference(model, reference) {
  if (reference == null) return {status:'cannot_verify',reason:'missing_independent_reference'};
  const protocolErrors = [];
  if (typeof reference.source !== 'string' || !reference.source.trim()) protocolErrors.push('missing_reference_source');
  if (!Array.isArray(reference.samples) || reference.samples.length === 0) protocolErrors.push('empty_reference_samples');
  if (!model || !Array.isArray(model.controls) || !Array.isArray(model.quantities))
    return {status:'science_failed',reason:'invalid_candidate_model'};
  if (protocolErrors.length) return {status:'reference_protocol_error',errors:protocolErrors};
  const controls = new Map(model.controls.map(item=>[item.id,item]));
  const quantities = new Map(model.quantities.map(item=>[item.id,item]));
  for (const [index,sample] of reference.samples.entries()) {
    if (!sample || !sample.controls || typeof sample.controls !== 'object' || Array.isArray(sample.controls)) {
      protocolErrors.push('invalid_controls:'+index); continue;
    }
    const provided = Object.keys(sample.controls).sort();
    const expected = [...controls.keys()].sort();
    if (provided.length !== expected.length || provided.some((id,i)=>id !== expected[i]))
      protocolErrors.push('control_identity_mismatch:'+index);
    if (provided.some(id=>!controls.has(id))) protocolErrors.push('unknown_control:'+index);
    for (const [id,value] of Object.entries(sample.controls)) {
      const control=controls.get(id);
      if (!control || !Number.isFinite(value) || value<control.min || value>control.max)
        protocolErrors.push('invalid_control_value:'+index+':'+id);
    }
    if (!sample.quantities || typeof sample.quantities !== 'object' ||
        Array.isArray(sample.quantities) || !Object.keys(sample.quantities).length) {
      protocolErrors.push('empty_reference_quantities:'+index); continue;
    }
    for (const [id,expectedValue] of Object.entries(sample.quantities)) {
      if (!quantities.has(id)) protocolErrors.push('unknown_reference_quantity:'+index+':'+id);
      if (!expectedValue || !Number.isFinite(expectedValue.value) ||
          typeof expectedValue.unit !== 'string' ||
          !Number.isFinite(expectedValue.tolerance ?? 1e-8) ||
          (expectedValue.tolerance ?? 1e-8)<0)
        protocolErrors.push('invalid_reference_value:'+index+':'+id);
    }
  }
  if (protocolErrors.length) return {status:'reference_protocol_error',source:reference.source,errors:protocolErrors};
  const failures = [];
  for (const sample of reference.samples) {
    try {
      const {quantities} = runScienceState(model, sample.controls);
      for (const [id, expected] of Object.entries(sample.quantities)) {
        const actual = quantities[id];
        if (!actual || actual.unit !== expected.unit ||
            Math.abs(actual.value - expected.value) > (expected.tolerance ?? 1e-8)) {
          failures.push({id, controls:sample.controls, expected, actual:actual ?? null});
        }
      }
    } catch (error) {
      return {status:'science_failed',source:reference.source,reason:error.message,failures};
    }
  }
  return {status:failures.length?'science_failed':'passed', source:reference.source,
    samples:reference.samples.length, failures};
}
