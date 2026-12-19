import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// 与 runner.mjs 的 designOrigin 默认一致，避免回退到硬编码 localhost:3000（该端口常被 Docker 占用）。
export const baseUrl = (fallback = 'https://personal-design.localhost') =>
  (process.env.DESIGN_BASE_URL ?? fallback).replace(/\/+$/, '');

export const capturePageErrors = (page, errors) =>
  page.on('pageerror', (error) => errors.push(error.message));

export const withBrowser = async (fn, { evidence, pageOptions = {}, contextOptions } = {}) => {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch({ headless: true });
  try {
    const context = contextOptions && (await browser.newContext(contextOptions));
    const page = context ? await context.newPage() : await browser.newPage(pageOptions);
    const errors = evidence?.pageErrors ?? [];
    capturePageErrors(page, errors);
    return await fn({ browser, context: context ?? page.context(), page, errors });
  } finally {
    await browser.close();
  }
};

export const writeEvidence = async (file, data, echo = false) => {
  const serialized = JSON.stringify(data, null, 2);
  await mkdir(dirname(file instanceof URL ? fileURLToPath(file) : file), { recursive: true });
  await writeFile(file, serialized + '\n');
  if (echo) console.log(serialized);
};

export const cdpEvaluate = async (
  cdp,
  expression,
  {
    timeoutMs,
    exception = 'json',
    raw = false,
    parameters = { returnByValue: true, awaitPromise: true },
  } = {},
) => {
  const params = { expression, ...parameters };
  const reply =
    timeoutMs === undefined
      ? await cdp.send('Runtime.evaluate', params)
      : await cdp.send('Runtime.evaluate', params, { timeoutMs });
  if (reply.exceptionDetails && exception !== 'ignore')
    throw new Error(
      exception === 'text'
        ? reply.exceptionDetails.text || 'Browser evaluation failed'
        : JSON.stringify(reply.exceptionDetails),
    );
  return raw ? reply : reply.result?.value;
};

export const button = (ui) => (name) => ui.getByRole('button', { name, exact: true });
export const settle = (page) => page.waitForTimeout(900);
export const readingStatus = (page) =>
  page.locator('[aria-label$="画册"] p[role="status"]').getAttribute('aria-label');
export const waitForStatus = (page, previous) =>
  page.waitForFunction(
    (prev) =>
      document.querySelector('[aria-label$="画册"] p[role="status"]')?.getAttribute('aria-label') !==
      prev,
    previous,
    { timeout: 5000 },
  );
export const waitForReadingStatus = (ui, label) =>
  ui.locator(`[role="status"][aria-label="${label}"]`).waitFor({ state: 'visible', timeoutMs: 8000 });
export const go = async (page, base, path, delay) => {
  await page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(delay);
};
