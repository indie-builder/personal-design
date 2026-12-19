// Requires fixture provider :3907 and an isolated preview with test-only credentials.
import assert from 'node:assert/strict';
import {
  buildMessage,
  createParser,
} from '../../apps/web/node_modules/@openuidev/lang-core/dist/index.mjs';
import {
  chatClient,
  message,
  output,
  readUiStream,
  reset,
  requests as fixtureRequests,
} from './chat-client.mjs';
import { writeEvidence } from './harness.mjs';

const agent = { id: 'test', name: '测试助手', prompt: '你是一个团队协作顾问。' };
const { base, schema, rootName, post } = await chatClient(agent);
const parser = createParser(schema, rootName);
const checks = [];

await reset();
let text = await output(await post([message('团队预算3000元')]));
assert(parser.parse(text).root, 'basic answer parses with official openuiLibrary schema');
checks.push('AI SDK UIMessageStream renders with the official OpenUI schema');

await output(await post([message('团队预算3000元'), message(text, 1), message('请继续', 2)]));
let requests = await fixtureRequests();
assert(requests.at(-1).messages.some((m) => m.content.includes('团队预算3000元')));
assert(!requests.at(-1).tools?.length);
checks.push('multi-turn history preserved via convertToModelMessages with zero host tools');

const formState = {
  预算: { value: 3000, componentType: 'Input' },
  数量: { value: 0, componentType: 'Input' },
  启用: { value: false, componentType: 'SwitchGroup' },
  记录: { value: [{ id: 'r1', values: ['示例', 0, false] }], componentType: 'EditableTable' },
};
const submitted = message(buildMessage({ content: '提交表单', context: formState }));
await output(await post([submitted]));
requests = await fixtureRequests();
assert(
  requests.at(-1).messages.at(-1).content.includes('3000') &&
    requests.at(-1).messages.at(-1).content.includes('false'),
  'official buildMessage envelope reaches the model intact',
);
await output(await post([submitted, message(text, 1), message('继续', 2)]));
requests = await fixtureRequests();
assert(requests.at(-1).messages.some((m) => m.role === 'user' && m.content.includes('3000')));
checks.push('official OpenUI buildMessage context survives across turns');

const errored = await readUiStream(await post([message('触发服务错误')]));
assert(errored.errors.length > 0, 'provider failure emits AI SDK error chunk');
checks.push('provider failure emits an error chunk instead of succeeding');

const controller = new AbortController();
const slow = await fetch(base + '/api/ai-chat', {
  method: 'POST',
  signal: controller.signal,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ agent, messages: [message('慢速回答')] }),
});
controller.abort();
await slow.body?.cancel().catch(() => {});
await output(await post([message('停止后继续')]));
checks.push('abort and subsequent request succeed cleanly');

assert.equal((await fetch(base + '/api/ai-chat', { method: 'POST', body: '{}' })).status, 400);
assert.equal(
  (
    await fetch(base + '/api/ai-chat', {
      method: 'POST',
      headers: { origin: 'https://other.example' },
      body: '{}',
    })
  ).status,
  403,
);
assert.equal(
  (await fetch(base + '/api/ai-chat', { method: 'POST', body: 'x'.repeat(512001) })).status,
  413,
);
assert.equal((await post([{ id: 'legacy', role: 'user', text: '旧格式必须拒绝' }])).status, 400);
assert.equal((await post([{ id: 'missing', role: 'user' }])).status, 400);
checks.push('body size, origin, and AI SDK UIMessage validation reject invalid requests');

const dir = new URL('../../docs/design/execution/evidence/ai-chat/', import.meta.url);
await writeEvidence(new URL('api-result.json', dir), { passed: true, checks });
console.log(checks);
