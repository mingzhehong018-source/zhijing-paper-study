import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { mkdir,readdir } from 'node:fs/promises';
import { join,resolve } from 'node:path';
import { createGateway } from './gateway.mjs';
import { normalizeInput } from './contracts.mjs';
import { runLesson } from './pipeline.mjs';
import { errorCode,readJson,writeJson } from './store.mjs';
import { renderPreview } from './preview.mjs';

const root=resolve(process.argv[2] ?? '.model-b-next');
const port=Number(process.env.MODEL_B_NEXT_PORT || 4177);
const jobs=new Map();
const jobLimit=2;
const idPattern=/^[a-f0-9-]{36}$/u;
await mkdir(root,{recursive:true});

const server=createServer(async (req,res)=>{
  const host='127.0.0.1:'+port;
  function send(status,body,type='application/json; charset=utf-8') {
    res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
      'Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});
    res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
  }
  if (req.headers.host!==host || (req.headers.origin && req.headers.origin!=='http://'+host)) {
    return send(403,{error:'local_origin_required'});
  }
  try {
    if (req.method==='POST' && req.url==='/api/runs') {
      if (!/^application\/json(?:;|$)/i.test(req.headers['content-type']??'')) return send(415,{error:'json_required'});
      if (jobs.size>=jobLimit) return send(429,{error:'local_queue_full'});
      const chunks=[];
      let size=0;
      for await (const chunk of req) {
        size+=chunk.length;
        if (size>1_000_000) {
          send(413,{error:'material_too_large'});
          return;
        }
        chunks.push(chunk);
      }
      let input;
      try {
        input=JSON.parse(Buffer.concat(chunks).toString('utf8'));
        normalizeInput(input);
      } catch (error) { return send(400,{error:errorCode(error)}); }
      let gateway;
      try { gateway=createGateway(); } catch (error) { return send(503,{error:errorCode(error)}); }
      if (jobs.size>=jobLimit) return send(429,{error:'local_queue_full'});
      const id=randomUUID();
      const dir=join(root,id);
      const job={status:'running',stage:'queued'};
      jobs.set(id,job);
      async function run() {
        try {
          await mkdir(dir);
          await writeJson(join(dir,'input.json'),input);
          await runLesson(input,{dir,gateway,notify:stage=>{job.stage=stage;}});
        } catch (error) {
          await writeJson(join(dir,'job-error.json'),{status:'failed',error:errorCode(error)});
        } finally { jobs.delete(id); }
      }
      run().catch(error=>console.error(errorCode(error)));
      return send(202,{id,status:job.status});
    }
    const [pathname]=req.url.split('?');
    if (req.method==='GET' && pathname==='/') {
      const directories=(await readdir(root,{withFileTypes:true})).filter(d=>d.isDirectory());
      const runs=(await Promise.all(directories.map(d=>readJson(join(root,d.name,'preview.json')).catch(()=>null)))).filter(Boolean);
      return send(200,renderPreview(runs,{form:true}),'text/html; charset=utf-8');
    }
    const match=pathname.match(/^\/(api\/)?runs\/([^/]+)$/);
    if (req.method==='GET' && match && idPattern.test(match[2])) {
      const [,api,id]=match;
      const job=jobs.get(id);
      if (api && job) return send(200,job);
      const dir=join(root,id);
      const preview=await readJson(join(dir,'preview.json')).catch(()=>null);
      if (!preview) {
        const failure=await readJson(join(dir,'job-error.json')).catch(()=>null);
        if (failure && api) return send(200,failure);
        return send(404,{error:'run_not_found'});
      }
      if (api) return send(200,{status:'complete',result:preview.status});
      return send(200,renderPreview([preview]),'text/html; charset=utf-8');
    }
    return send(404,{error:'not_found'});
  } catch (error) {
    console.error(errorCode(error));
    if (!res.headersSent) send(500,{error:'local_server_error'});
  }
});
server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/'));
