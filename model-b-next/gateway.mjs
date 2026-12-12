const timeoutMs = 480_000;

export function parseObject(text) {
  const clean = text?.replace(/^\s*<think>[\s\S]*?<\/think>\s*/u, '').trim();
  const fenced = clean?.match(/^```(?:json)?\s*([\s\S]+?)\s*```$/i);
  try {
    const result = JSON.parse(fenced?.[1] ?? clean);
    if (result && typeof result === 'object' && !Array.isArray(result)) return result;
  } catch { /* Malformed responses are reported without their contents. */ }
  throw Error('model_invalid_json');
}

export function createGateway(env = process.env, fetcher = fetch) {
  const main = env.MODEL_B_NEXT_MODEL || env.MODEL_B_MODEL;
  const key = env.MODEL_B_NEXT_API_KEY || env.MODEL_B_API_KEY;
  const url = new URL(env.MODEL_B_NEXT_BASE_URL || env.MODEL_B_BASE_URL || 'https://api.openai.com/v1');
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if ((!local && url.protocol !== 'https:') || url.username || url.password || url.search || url.hash) {
    throw Error('model_invalid_base_url');
  }
  if (!main || (!key && !local)) throw Error('model_configuration_missing');
  const protocol = env.MODEL_B_NEXT_PROTOCOL || 'chat';
  if (!['chat','local-deepseek-completion'].includes(protocol) ||
      (protocol !== 'chat' && !local)) throw Error('model_invalid_protocol');
  const template = protocol === 'local-deepseek-completion';
  url.pathname = url.pathname.replace(/\/+$/, '').replace(/\/(chat\/)?completions$/, '') +
    (template ? '/completions' : '/chat/completions');
  const models = {
    default: main,
    fact: env.MODEL_B_NEXT_REVIEW_MODEL || main,
    reader: env.MODEL_B_NEXT_READER_MODEL || main,
    grade: env.MODEL_B_NEXT_REVIEW_MODEL || main,
    zslie: env.MODEL_B_NEXT_EXPERIMENT_MODEL || main
  };
  const jsonMode = env.MODEL_B_NEXT_JSON_MODE !== '0';
  const noThink = env.MODEL_B_NEXT_DISABLE_THINKING === '1';
  return {
    source: local ? 'local-model-api' : 'remote-model-api',
    signature: { endpoint: url.href, models, jsonMode, noThink, protocol },
    async complete({stage, instructions, input, signal, maxTokens, schema}) {
      const start = Date.now();
      const model = (stage.startsWith('zslie.') ? models.zslie : models[stage]) || main;
      let body = {
        model, messages: [
          { role: 'system', content: instructions },
          { role: 'user', content: Array.isArray(input) ? input[0].content.map(part =>
            part.type === 'input_image' ? { type: 'image_url', image_url: {url: part.image_url} } :
              { type: 'text', text: part.text }) : (noThink ? '/no_think\n' : '') + input }
        ]
      };
      if (maxTokens) body[local ? 'max_tokens' : 'max_completion_tokens'] = maxTokens;
      if (jsonMode) body.response_format = { type: 'json_object' };
      if (template) {
        if (typeof input !== 'string') throw Error('model_image_input_unavailable');
        const end = '<｜end▁of▁sentence｜>';
        // Only the host supplies template control tokens.
        const payload = (instructions + '\n\n' + input).replaceAll('<｜','< ｜');
        body = {
          model, prompt:'<｜begin▁of▁sentence｜><｜User｜>' + payload +
            '<｜Assistant｜><think>\n\n</think>\n\n',
          max_tokens:maxTokens, temperature:0.2, stop:[end]
        };
        if (schema && jsonMode) body.response_format = { type:'json_schema',
          json_schema:{name:'zhijing_'+stage.replaceAll('.','_'),strict:true,schema} };
      }
      const deadline = AbortSignal.timeout(timeoutMs);
      let response;
      try {
        response = await fetcher(url, {
          method: 'POST', redirect: 'error', signal: signal ? AbortSignal.any([signal, deadline]) : deadline,
          headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: 'Bearer ' + key } : {}) },
          body: JSON.stringify(body)
        });
      } catch { throw Error('model_unreachable_or_timeout'); }
      if (!response.ok) throw Error('model_http_' + response.status);
      const data = await response.json().catch(() => { throw Error('model_invalid_response'); });
      const choice = data.choices?.[0];
      if (choice?.message?.refusal || choice?.finish_reason === 'content_filter') throw Error('model_refused');
      const content = template ? choice?.text : choice?.message?.content;
      if (typeof content !== 'string') throw Error('model_empty_response');
      let value;
      try { value=parseObject(content); }
      catch (error) { throw choice?.finish_reason === 'length' ? Error('model_truncated') : error; }
      return {
        text: JSON.stringify(value),
        provider: local ? 'local-openai-compatible' : url.hostname,
        model: data.model || model, responseId: data.id ?? null, usage: data.usage ?? null,
        elapsedMs: Date.now() - start
      };
    }
  };
}
