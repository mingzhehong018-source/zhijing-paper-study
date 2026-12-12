import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createZslie} from './index.mjs';

const [inputFile, directory, mode='enhanced']=process.argv.slice(2);
if(inputFile==='--probe') {
  console.log(JSON.stringify(await createZslie().probe({image:true,tools:true}),null,2));
} else {
  if(!inputFile || !directory) throw Error('Usage: node engine/cli.mjs INPUT OUT [baseline|enhanced], or --probe');
  const engine=createZslie({mode});
  const draft=await engine.generate(JSON.parse(await readFile(inputFile,'utf8')));
  await mkdir(directory,{recursive:true});
  await writeFile(join(directory,'result.json'),JSON.stringify(draft,null,2),{flag:'wx'});
  if(draft.content) await writeFile(join(directory,'course.html'),engine.preview(draft),{flag:'wx'});
  else process.exitCode=1;
}

