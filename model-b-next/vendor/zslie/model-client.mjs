export function createCompletion({apiKey,model,provider=process.env.ZSLIE_PROVIDER,
  protocol=process.env.ZSLIE_API_PROTOCOL,baseUrl=process.env.ZSLIE_API_BASE_URL,
  fetchImpl=fetch,timeoutMs=90000}){
  if(!apiKey||!model)throw Error('Set the provider-issued API credential and exact ZSLIE_MODEL.');
  if(typeof provider!=='string'||!provider.trim()||protocol!=='responses-v1')
    throw Error('Set ZSLIE_PROVIDER and ZSLIE_API_PROTOCOL=responses-v1 explicitly.');
  if(!baseUrl)throw Error('Set ZSLIE_API_BASE_URL explicitly for the selected provider.');
  let base;
  try { base=new URL(baseUrl); }
  catch { throw Error('ZSLIE_API_BASE_URL must be a valid HTTPS API base URL.'); }
  const rawPath=String(baseUrl).match(/^https:\/\/[^/?#]+([^?#]*)/iu)?.[1]??'';
  if(base.protocol!=='https:'||base.username||base.password||base.search||base.hash||
      base.pathname!==rawPath.replace(/\/$/u,'')||!/(?:^|\/)v1$/iu.test(base.pathname)||
      /%2f|%5c|%2e/iu.test(rawPath)||/[\\\s]/u.test(rawPath)||base.pathname.includes('//'))
    throw Error('ZSLIE_API_BASE_URL must be an HTTPS Responses API base ending in a plain /v1 path.');
  const endpoint=base.origin+base.pathname+'/responses';
  return async function complete({instructions,input,signal,probe,maxOutputTokens=12000}){
    const started=performance.now();
    const timeout=AbortSignal.timeout(timeoutMs);
    const tool=probe==='tools'?{type:'function',name:'acknowledge',description:'Acknowledge the connection check',
      parameters:{type:'object',properties:{},required:[],additionalProperties:false},strict:true}:null;
    const response=await fetchImpl(endpoint,{
      method:'POST',redirect:'error',signal:signal?AbortSignal.any([signal,timeout]):timeout,
      headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},
      body:JSON.stringify({model,instructions,input,store:false,max_output_tokens:maxOutputTokens,
        ...(tool?{tools:[tool],tool_choice:{type:'function',name:tool.name}}:{})})
    });
    const body=await response.json().catch(()=>({}));
    if(!response.ok)throw Error('Responses API HTTP '+response.status);
    const parts=body.output?.flatMap(item=>item.type==='message'?item.content??[]:[])??[];
    if(body.status!=='completed'||parts.some(part=>part.type==='refusal'))throw Error('Model did not return a complete response.');
    const text=tool && body.output?.some(item=>item.type==='function_call'&&item.name===tool.name)
      ? 'OK' : parts.filter(part=>part.type==='output_text').map(part=>part.text).join('');
    if(tool && !body.output?.some(item=>item.type==='function_call'&&item.name===tool.name))throw Error('Tool call was not returned');
    if(!text)throw Error('Model response contained no text.');
    return {text,provider,model:body.model??model,usage:body.usage??null,
      elapsedMs:Math.round(performance.now()-started),responseId:body.id??null};
  };
}

export const estimatedUsd=()=>null;
