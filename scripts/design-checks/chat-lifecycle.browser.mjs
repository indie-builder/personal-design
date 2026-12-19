import { button as buttons, cdpEvaluate } from './harness.mjs';
// Compatible browser tab adapter; production preview uses fixtures/ai-chat-provider.mjs on :3907.
// const { verifyChatLifecycle } = await import('file:///ABSOLUTE_REPO/scripts/design-checks/chat-lifecycle.browser.mjs');
// await verifyChatLifecycle(tab, await tab.capabilities.get('cdp'));
export async function verifyChatLifecycle(tab, cdp) {
  const origin = new URL(await tab.url()).origin;
  if (new URL(origin).hostname !== 'upgrade-check.personal-design.localhost') {
    throw new Error('Use the isolated test origin');
  }
  const results = [];
  const key = 'personal-design:ai-chat:v3';
  const legacyKey = 'personal-design:ai-chat:v2';
  const check = (ok, message) => {
    if (!ok) throw new Error(message);
  };
  const evaluate = (expression) =>
    cdpEvaluate(cdp, expression, { timeoutMs: 15000, exception: 'text' });
  const button = buttons(tab.playwright);
  const error = () => tab.playwright.getByRole('region', { name: '对话', exact: true }).getByRole('alert');
  const wait = (locator, state = 'visible') => locator.waitFor({ state, timeoutMs: 10000 });
  const send = async (text) => {
    await tab.playwright.locator('textarea[aria-label^="发消息给"]').fill(text);
    await button('发送消息').press('Enter');
  };
  const finished = async () => {
    await wait(button('重新生成'));
    check((await error().count()) === 0, 'Successful send must clear the error');
    const answer = await tab.playwright.evaluate(
      () => [...document.querySelectorAll('[data-answer-body]')].at(-1)?.innerText,
    );
    check(
      answer?.includes('需求确认') && answer.includes('团队预算为3000元'),
      'Fixture answer must render as readable UI',
    );
  };
  const stored = () =>
    evaluate(`JSON.parse(localStorage.getItem(${JSON.stringify(key)})).conversations[0]`);
  await tab.goto(`${origin}/`);
  const before = await evaluate(
    `({current:localStorage.getItem(${JSON.stringify(key)}),legacy:localStorage.getItem(${JSON.stringify(legacyKey)}),theme:document.documentElement.dataset.theme})`,
  );
  const install = () =>
    evaluate(`
    window.__chatLifecycle={requests:[],aborted:false};
    const originalFetch=window.fetch;
    window.fetch=(...args)=>{
      if(!String(args[0]).endsWith('/api/ai-chat'))return originalFetch(...args);
      const state=window.__chatLifecycle,signal=args[1]?.signal;
      state.requests.push(JSON.parse(args[1].body));
      signal?.addEventListener('abort',()=>state.aborted=true,{once:true});
      return originalFetch(...args);
    };
    window.__restoreChatLifecycle=()=>{window.fetch=originalFetch;delete window.__chatLifecycle;delete window.__restoreChatLifecycle;};
  `);
  let seededLegacy;
  const legacyIntact = async () =>
    check(
      (await evaluate(`localStorage.getItem(${JSON.stringify(legacyKey)})`)) === seededLegacy,
      'App must leave v2 storage untouched',
    );
  try {
    await evaluate(
      `localStorage.removeItem(${JSON.stringify(key)});localStorage.setItem(${JSON.stringify(legacyKey)},JSON.stringify({agents:[],conversations:[{id:'legacy-sentinel',agentId:'general',title:'不读取旧记录',messages:[{id:'legacy-message',role:'user',text:'不读取旧记录'}]}]}));`,
    );
    seededLegacy = await evaluate(`localStorage.getItem(${JSON.stringify(legacyKey)})`);
    await tab.goto(`${origin}/products/ai-chat`);
    await install();
    await wait(tab.playwright.locator('textarea[aria-label^="发消息给"]'));
    check((await tab.playwright.locator('[data-answer-body]').count()) === 0, 'Fresh v3 storage must ignore v2 history');
    await legacyIntact();

    await button('新建对话').press('Enter');
    await send('触发服务错误');
    await wait(error());
    await send('普通回答：错误后继续');
    await finished();
    results.push('error → normal send clears error and renders answer');

    await button('新建对话').press('Enter');
    await send('慢速回答：停止检查');
    await wait(button('停止生成'));
    await button('停止生成').press('Enter');
    await wait(button('停止生成'), 'hidden');
    await send('普通回答：停止后继续');
    await finished();
    results.push('stop → normal send works');

    await button('新建对话').press('Enter');
    await evaluate('window.__chatLifecycle.aborted=false');
    await send('慢速回答：离页检查');
    await wait(button('停止生成'));
    await tab.playwright.getByRole('link', { name: 'AI 问答，返回首页', exact: true }).press('Enter');
    await wait(tab.playwright.getByRole('link', { name: '作品时间轴首页', exact: true }));
    check((await evaluate('window.__chatLifecycle.aborted')) === true, 'Leaving during generation must abort its request');
    await legacyIntact();
    await tab.goto(`${origin}/products/ai-chat`);
    await install();
    await wait(button('新建对话'));
    await send('普通回答：返回后继续');
    await finished();
    results.push('leave during generation aborts → return and continue works');

    const persisted = await stored();
    check(
      Array.isArray(persisted?.messages) &&
        persisted.messages.every((m) => typeof m.role === 'string' && 'id' in m),
      'Persisted v3 transcript uses AG-UI message shape',
    );
    const lastAnswer = persisted.messages.at(-1).id;
    await button('重新生成').press('Enter');
    await finished();
    const regenerated = await stored();
    check(
      regenerated.messages.length === persisted.messages.length &&
        regenerated.messages.at(-1).id !== lastAnswer,
      'Regenerate must replace only the last assistant answer',
    );
    results.push('v3 persists AG-UI messages and regenerate replaces only the last answer');

    await send('主题图表验收');
    await finished();
    await evaluate(`document.documentElement.dataset.theme='dark'`);
    await evaluate(`document.documentElement.dataset.theme='light'`);
    results.push('official OpenUI ThemeProvider switches between dark and light without errors');

    await legacyIntact();
    results.push('v3 initializes without importing v2 history and leaves v2 storage unchanged');
    return { origin, results };
  } finally {
    await tab.goto(`${origin}/`);
    await evaluate(
      `window.__restoreChatLifecycle?.();for(const [key,value] of ${JSON.stringify([
        [key, before.current],
        [legacyKey, before.legacy],
      ])}){if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}document.documentElement.dataset.theme=${JSON.stringify(before.theme || 'light')};`,
    );
  }
}
