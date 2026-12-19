import assert from 'node:assert/strict';
import { openuiLibrary } from '../../apps/web/node_modules/@openuidev/react-ui/dist/genui-lib/index.mjs';
import { baseUrl } from './harness.mjs';

export const message = (text, index = 0) => ({
  id: 'm' + index,
  role: index % 2 ? 'assistant' : 'user',
  parts: [{ type: 'text', text }],
});

export const reset = () => fetch('http://127.0.0.1:3907/reset');
export const requests = async () => (await fetch('http://127.0.0.1:3907/requests')).json();

export async function chatClient(agent) {
  const base = baseUrl('https://upgrade-check.personal-design.localhost');
  const origin = new URL(base);
  assert(
    origin.protocol === 'https:' &&
      origin.hostname === 'upgrade-check.personal-design.localhost' &&
      origin.pathname === '/' &&
      !origin.search &&
      !origin.hash &&
      !origin.username &&
      !origin.password,
    'Use the isolated Portless test origin',
  );
  const schema = openuiLibrary.toJSONSchema();
  const rootName = openuiLibrary.root;
  const post = (messages, extra = {}) =>
    fetch(base + '/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agent, messages, ...extra }),
    });
  return { base, schema, rootName, post };
}

export async function readUiStream(response) {
  assert.equal(response.status, 200);
  const raw = await response.text();
  const events = [];
  for (const line of raw.split('\n')) {
    if (!line.startsWith('data: ')) continue;
    const payload = line.slice('data: '.length).trim();
    if (!payload || payload === '[DONE]') continue;
    events.push(JSON.parse(payload));
  }
  const text = events
    .filter((event) => event.type === 'text-delta' && typeof event.delta === 'string')
    .map((event) => event.delta)
    .join('');
  const errors = events.filter((event) => event.type === 'error');
  const toolCalls = events.filter((event) => event.type === 'tool-input-available');
  const toolResults = events.filter(
    (event) => event.type === 'tool-output-available' || event.type === 'tool-output-error',
  );
  const finish = events.findLast((event) => event.type === 'finish');
  return { events, text, errors, toolCalls, toolResults, finish };
}

export async function output(response) {
  const parsed = await readUiStream(response);
  assert.equal(parsed.errors.length, 0, `unexpected stream errors: ${JSON.stringify(parsed.errors)}`);
  assert(parsed.finish, 'stream emits finish event');
  return parsed.text;
}
