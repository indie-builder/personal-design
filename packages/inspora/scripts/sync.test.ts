import assert from 'node:assert/strict';
import { test } from 'bun:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const scripts = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scripts, '../../..');
const effect = import.meta.resolve('effect');

test('同步入口保留 0/1/2 退出码、单源隔离与 DB 释放', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'inspora-cli-test-'));
  try {
    for (const mode of ['success', 'failure', 'invalid']) {
      const sources = `import {Data,Effect} from ${JSON.stringify(effect)};
class SourceError extends Data.TaggedError('ProbeSource') {}
export const syncBestx = ({source = 'bestx'}) => ${JSON.stringify(mode)} === 'failure' && source === 'bestx' ? Effect.fail(new SourceError({message:'fixture failure'})) : Effect.succeed({discovered:0,inserted:0});
export const syncInspora = () => Effect.succeed({newPosts:0});
export const tweetIdOf = (url) => /\\/status\\/(\\d+)/.exec(url ?? '')?.[1] ?? null;`;
      const bootstrap = `import {readFileSync} from 'node:fs';
import {plugin} from 'bun';
const dbFile = ${JSON.stringify(path.join(scripts, 'db.ts'))};
const bestxFile = ${JSON.stringify(path.join(scripts, 'source-bestx.ts'))};
const insporaFile = ${JSON.stringify(path.join(scripts, 'source-inspora.ts'))};
plugin({
  name: 'inspora-sync-cli-isolation',
  setup(build) {
    build.onLoad({ filter: /packages\\/inspora\\/scripts\\/(db|source-bestx|source-inspora)\\.ts$/ }, ({ path }) => {
      if (path === dbFile) {
        const source = readFileSync(path, 'utf8');
        if (!source.includes('const db = new Database(dbPath, { strict: true });')) throw Error('DB isolation hook no longer matches');
        return {
          loader: 'ts',
          contents: source.replace('const db = new Database(dbPath, { strict: true });', "console.log('DB_OPEN'); const db = new Database(':memory:', { strict: true }); const close = db.close.bind(db); db.close = () => { console.log('DB_CLOSE'); close(); };"),
        };
      }
      if (path === bestxFile || path === insporaFile) {
        return { loader: 'ts', contents: ${JSON.stringify(sources)} };
      }
      return undefined;
    });
  },
});`;
      const preload = path.join(dir, `cli-${mode}.mjs`);
      await writeFile(preload, bootstrap);
      const result = spawnSync(
        process.execPath,
        [
          '--preload',
          preload,
          path.join(scripts, 'sync.ts'),
          ...(mode === 'invalid' ? ['--source=invalid'] : []),
        ],
        {
          cwd: root,
          encoding: 'utf8',
          timeout: 10000,
          env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' },
        },
      );
      assert.equal(
        result.status,
        mode === 'invalid' ? 2 : mode === 'failure' ? 1 : 0,
        result.stdout + result.stderr,
      );
      assert.equal((result.stdout.match(/DB_OPEN/g) ?? []).length, mode === 'invalid' ? 0 : 1);
      assert.equal((result.stdout.match(/DB_CLOSE/g) ?? []).length, mode === 'invalid' ? 0 : 1);
      if (mode === 'failure') {
        assert.ok(result.stderr.includes('bestx 失败: fixture failure'), result.stderr);
        assert.ok(
          result.stdout.includes('collectui 完成:') && result.stdout.includes('inspora 完成:'),
          result.stdout,
        );
        assert.ok(
          result.stderr.includes('以下来源未同步成功，下次运行会继续: bestx'),
          result.stderr,
        );
      }
      if (mode === 'invalid')
        assert.equal(result.stderr.trim(), '未知来源: invalid（可选 inspora | bestx | collectui）');
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
