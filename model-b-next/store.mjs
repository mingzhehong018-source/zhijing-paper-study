import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile, rename, rm, appendFile, open } from 'node:fs/promises';
import { join } from 'node:path';

export const digest = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');

export async function readJson(file) {
  return JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/u, ''));
}

export async function writeJson(file, value) {
  const tmp = file + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(tmp, JSON.stringify(value, null, 2) + '\n', { flag: 'wx' });
    await rename(tmp, file);
  } finally {
    await rm(tmp, { force: true });
  }
}

export function errorCode(error) {
  const message = error?.message;
  return typeof message === 'string' && /^[a-z][a-z_0-9:.\-]{1,95}$/u.test(message)
    ? message : 'stage_failed';
}

export async function withRun(dir, runFingerprint, execute) {
  await mkdir(dir, { recursive: true });
  const lockPath = join(dir, '.lock');
  const lock = await open(lockPath, 'wx').catch(error => {
    if (error.code === 'EEXIST') throw Error('run_locked');
    throw error;
  });
  try {
    await lock.writeFile(String(process.pid));
    await mkdir(join(dir, 'stages'), { recursive: true });
    const runPath = join(dir, 'run.json');
    const old = await readJson(runPath).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (old && old.fingerprint !== runFingerprint) throw Error('run_fingerprint_changed');
    if (!old) await writeJson(runPath, { fingerprint: runFingerprint, startedAt: new Date().toISOString() });
    const log = (stage, state, metadata = {}) => appendFile(join(dir, 'events.ndjson'),
      JSON.stringify({ at: new Date().toISOString(), stage, state, ...metadata }) + '\n');
    const step = async (stage, input, work) => {
      const key = digest(input);
      const file = join(dir, 'stages', stage + '-' + key.slice(0, 24) + '.json');
      const cached = await readJson(file).catch(error => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (cached?.key === key) {
        await log(stage, 'resumed');
        return cached.data;
      }
      await log(stage, 'started');
      try {
        const data = await work();
        await writeJson(file, { key, data });
        await log(stage, 'completed');
        return data;
      } catch (error) {
        await log(stage, 'failed', { error: errorCode(error) });
        throw error;
      }
    };
    return await execute({ log, step, save: (file, value) => writeJson(join(dir, file), value) });
  } finally {
    await lock.close();
    await rm(lockPath, { force: true });
  }
}
