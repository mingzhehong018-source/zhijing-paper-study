import { readJson } from './store.mjs';
import { createGateway } from './gateway.mjs';
import { runLesson } from './pipeline.mjs';

const [input, dir] = process.argv.slice(2);
if (!input || !dir) {
  console.error('Usage: node model-b-next/run.mjs INPUT.json RUN_DIRECTORY');
  process.exitCode=2;
} else {
  try {
    const result=await runLesson(await readJson(input), {dir,gateway:createGateway(),notify:stage=>console.log(stage)});
    console.log(JSON.stringify({topic:result.topic,status:result.status,reason:result.reason,
      experiment:result.experiment?.status,version:result.version}));
    if (result.status!=='delivered') process.exitCode=1;
  } catch (error) {
    console.error(error.code ?? error.message);
    process.exitCode=1;
  }
}
