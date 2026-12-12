import {readFileSync} from 'node:fs';
import {validateScienceModel} from './science-state.mjs';

const runtime = readFileSync(new URL('./science-state.mjs',import.meta.url),'utf8').replaceAll('export function ','function ');
const policy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; worker-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');

// Deliver solely through a host-approved isolated executor or activity service.
export function buildActivityPage({html, scienceModel}) {
  if(scienceModel) validateScienceModel(scienceModel);
  const bridge = scienceModel ? `<script>
    let latest=null, listener=null, controlSequence=0;
    Object.defineProperty(window,'zhijingUpdate',{get:()=>listener,set:value=>{
      listener=value;if(latest && typeof listener==='function') listener(latest.state);
    }});
    window.zhijingControl=(id,value)=>parent.postMessage({type:'control',sequence:++controlSequence,id,value},'*');
    window.zhijingReset=()=>parent.postMessage({type:'reset'},'*');
    window.addEventListener('message',event=>{
      if(event.source!==parent || event.data?.type!=='state' || (latest && event.data.sequence<=latest.sequence)) return;
      latest=event.data;if(typeof listener==='function') listener(latest.state);
    });
    parent.postMessage({type:'ready'},'*');
  </script>` : '';
  // Prepend in the head so policy and bridge precede all generated markup.
  const opening=/^\s*<!doctype html\s*>\s*<html(?:\s+[^<>]*)?>\s*(?:<head(?:\s+[^<>]*)?>)?/iu;
  if(!opening.test(html)) throw Error('invalid_activity_document');
  const inner=html.replace(opening,'<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'">'+bridge);
  const model=JSON.stringify(scienceModel??null).replaceAll('<','\\u003c');
  const host=scienceModel?`<script>(()=>{${runtime}
    const model=${model},frame=document.querySelector('iframe');
    let state=runScienceState(model),sequence=0,latestControlSequence=0;
    const send=()=>frame.contentWindow.postMessage({type:'state',sequence:++sequence,state},'*');
    frame.addEventListener('load',send);
    window.addEventListener('message',event=>{
      if(event.source!==frame.contentWindow) return;
      const message=event.data;
      if(message?.type==='ready') return send();
      if(message?.type==='reset') { state=runScienceState(model);latestControlSequence=0; }
      else if(message?.type==='control' && model.controls.some(c=>c.id===message.id)) {
        if(!Number.isSafeInteger(message.sequence)||message.sequence<=latestControlSequence||!Number.isFinite(message.value))return;
        latestControlSequence=message.sequence;
        try { state=runScienceState(model,{...state.controls,[message.id]:message.value}); }
        catch { return send(); }
      } else return;
      send();
    });
  })();</script>`:'';
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Scientific activity</title><style>body{margin:0}iframe{display:block;width:100%;height:100vh;border:0}</style></head><body><iframe title="Scientific activity" sandbox="allow-scripts" referrerpolicy="no-referrer" srcdoc="'+escape(inner)+'"></iframe>'+host+'</body></html>';
}

