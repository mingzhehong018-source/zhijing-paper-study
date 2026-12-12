import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const words = text => new Set(String(text).toLowerCase().match(/[\p{Script=Han}]{2}|[a-z0-9_]{3,}/gu) ?? []);

export function createExperienceStore(directory) {
  return {
    async record(entry) {
      if (!/^[a-z0-9-]{1,80}$/u.test(entry.id) || entry.status!=='candidate') throw Error('invalid_experience_candidate');
      const folder=join(directory,'candidates');
      await mkdir(folder,{recursive:true});
      await writeFile(join(folder,entry.id+'.json'),JSON.stringify(entry,null,2),{flag:'wx'});
    },
    async search({query}) {
      const terms=words(query);
      const folder=join(directory,'curated');
      const files=await readdir(folder).catch(error=>{
        if(error.code==='ENOENT') return [];
        throw error;
      });
      const matches=[];
      for(const file of files.filter(file=>file.endsWith('.json')).sort()) {
        const item=JSON.parse(await readFile(join(folder,file),'utf8'));
        if(item.status!=='supported' || typeof item.basis!=='string') continue;
        const tags=words((item.tags??[]).join(' '));
        const score=[...terms].filter(term=>tags.has(term)).length;
        if(score) matches.push({score,item:{id:item.id,guidance:item.guidance,scope:item.scope,basis:item.basis}});
      }
      return matches.sort((a,b)=>b.score-a.score).slice(0,4).map(match=>match.item);
    }
  };
}

