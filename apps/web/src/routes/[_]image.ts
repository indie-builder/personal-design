import { createFileRoute } from '@tanstack/react-router';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * /_image 图像优化路由：
 * - Lazy-loads sharp only when a cache-miss image requires transcoding.
 * - Rejects non-image / HTML / XML fallbacks and passes SVG/GIF through untouched.
 * - Coalesces concurrent identical requests and skips re-encoding matching formats already <= target width.
 */

const WIDTHS = [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];

const UPSTREAM_HOSTS = [
  'media.inspora.design',
  'cdn.jsdelivr.net',
  'cdn.bestdesignsonx.com',
  'cdn.collectui.com',
  'pbs.twimg.com',
];

const MEDIA_BASE_HOST = import.meta.env.VITE_MEDIA_BASE_URL
  ? new URL(import.meta.env.VITE_MEDIA_BASE_URL).hostname
  : null;
const MEDIA_VERSION = import.meta.env.VITE_MEDIA_VERSION ?? '';

const SERVE_STATIC_FROM_CDN = process.env.VERCEL === '1';

const PUBLIC_DIR =
  [
    path.resolve(import.meta.dirname, '../../../public'),
    path.resolve(import.meta.dirname, '../public'),
  ].find((dir) => existsSync(path.join(dir, 'icon.png'))) ??
  path.resolve(import.meta.dirname, '../public');
const MEDIA_DIRECTORIES = ['inspora', 'layout-compositions', 'personal-sites'];

const OPTIMIZABLE = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const CONTENT_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

let sharpModule: Promise<typeof import('sharp')> | undefined;
function loadSharp() {
  sharpModule ??= import('sharp').catch((error) => {
    sharpModule = undefined;
    throw error;
  });
  return sharpModule;
}

function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  )
    return true;
  if (host === '::1' || host === '[::1]' || host === '[::]') return true;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  if (host.startsWith('fd') || host.startsWith('fe80:')) return true;
  return false;
}

function resolveSource(raw: string): { local?: string; remote?: URL } | null {
  if (raw.startsWith('/')) {
    const url = new URL(raw, 'http://local');
    for (const key of url.searchParams.keys()) {
      if (key !== 'v') return null;
    }
    if (url.searchParams.has('v')) {
      if (!MEDIA_DIRECTORIES.includes(url.pathname.split('/')[1] ?? '')) return null;
      if (MEDIA_VERSION && url.searchParams.get('v') !== MEDIA_VERSION) return null;
    }
    const filePath = path.resolve(PUBLIC_DIR, `.${url.pathname}`);
    if (!filePath.startsWith(PUBLIC_DIR + path.sep)) return null;
    return { local: filePath };
  }
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  const host = url.hostname.toLowerCase();
  const allowed =
    UPSTREAM_HOSTS.includes(host) || (MEDIA_BASE_HOST !== null && host === MEDIA_BASE_HOST);
  if (!allowed || isPrivateHost(host)) return null;
  return { remote: url };
}

async function fetchRemote(
  url: URL,
): Promise<{ ok: true; body: Buffer; contentType: string } | { ok: false }> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(15_000),
      headers: { 'user-agent': 'personal-design-image-optimizer/1.0' },
    });
    if (!response.ok) return { ok: false };
    const declared = Number(response.headers.get('content-length') ?? 0);
    if (declared > 20_000_000) return { ok: false };
    const body = Buffer.from(await response.arrayBuffer());
    if (body.byteLength > 20_000_000) return { ok: false };
    return {
      ok: true,
      body,
      contentType:
        (response.headers.get('content-type') ?? '').split(';')[0]?.trim().toLowerCase() ?? '',
    };
  } catch {
    return { ok: false };
  }
}

function extensionOf(source: string, fallbackContentType: string): string {
  const byName = path.extname(source).toLowerCase();
  if (CONTENT_TYPES[byName]) return byName;
  const byType = `.${fallbackContentType.split('/')[1] ?? ''}`;
  return CONTENT_TYPES[byType] ? byType : '';
}

function negotiateFormat(
  accept: string | null,
  sourceExt: string,
): '.avif' | '.webp' | '.jpeg' | '.png' | null {
  if (!OPTIMIZABLE.has(sourceExt)) return null;
  if (accept?.includes('image/avif')) return '.avif';
  if (accept?.includes('image/webp')) return '.webp';
  return sourceExt === '.jpg' || sourceExt === '.jpeg'
    ? '.jpeg'
    : (sourceExt as '.png' | '.webp' | '.avif');
}

function looksLikeMarkup(buffer: Buffer): boolean {
  const head = buffer.subarray(0, 64).toString('utf8').trimStart().toLowerCase();
  return (
    head.startsWith('<svg') ||
    head.startsWith('<?xml') ||
    head.startsWith('<!doctype') ||
    head.startsWith('<html')
  );
}

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
  'Vercel-CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
  'CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
  Vary: 'Accept',
};

const LRU_MAX_ENTRIES = 300;
const LRU_MAX_BYTES = 64 * 1024 * 1024;
const responseCache = new Map<string, { body: Buffer; contentType: string }>();
let responseCacheBytes = 0;

function cacheGet(key: string): { body: Buffer; contentType: string } | null {
  const hit = responseCache.get(key);
  if (!hit) return null;
  responseCache.delete(key);
  responseCache.set(key, hit);
  return hit;
}

function cacheSet(key: string, entry: { body: Buffer; contentType: string }): void {
  if (entry.body.byteLength > LRU_MAX_BYTES) return;
  const existing = responseCache.get(key);
  if (existing) {
    responseCacheBytes -= existing.body.byteLength;
    responseCache.delete(key);
  }
  responseCache.set(key, entry);
  responseCacheBytes += entry.body.byteLength;
  while (responseCache.size > LRU_MAX_ENTRIES || responseCacheBytes > LRU_MAX_BYTES) {
    const oldest = responseCache.keys().next();
    if (oldest.done) break;
    const evicted = responseCache.get(oldest.value)!;
    responseCacheBytes -= evicted.body.byteLength;
    responseCache.delete(oldest.value);
  }
}

type ImageResult =
  | { status: 200; body: Buffer; contentType: string }
  | { status: 404 | 500 | 502; message: string };

const inFlight = new Map<string, Promise<ImageResult>>();

async function processImage(
  resolved: { local?: string; remote?: URL },
  source: string,
  requestUrl: string,
  width: number,
  quality: number,
  accept: string | null,
  cacheKey: string,
): Promise<ImageResult> {
  let input: Buffer;
  let sourceExt: string;
  let upstreamType = '';

  if (resolved.local) {
    sourceExt = path.extname(resolved.local).toLowerCase();
    if (SERVE_STATIC_FROM_CDN) {
      const originUrl = new URL(source, requestUrl);
      originUrl.search = '';
      const upstream = await fetchRemote(originUrl);
      if (!upstream.ok) return { status: 404, message: 'not found' };
      upstreamType = upstream.contentType;
      if (upstreamType && !upstreamType.startsWith('image/')) {
        return { status: 404, message: 'not found' };
      }
      input = upstream.body;
    } else {
      try {
        input = await readFile(resolved.local);
      } catch {
        return { status: 404, message: 'not found' };
      }
    }
  } else {
    const upstream = await fetchRemote(resolved.remote!);
    if (!upstream.ok) return { status: 502, message: 'upstream failed' };
    upstreamType = upstream.contentType;
    if (upstreamType && !upstreamType.startsWith('image/')) {
      return { status: 502, message: 'upstream failed' };
    }
    input = upstream.body;
    sourceExt = extensionOf(new URL(source).pathname, upstreamType);
  }

  if (upstreamType === 'image/svg+xml' || upstreamType === 'image/gif') {
    return { status: 200, body: input, contentType: upstreamType };
  }

  const target = negotiateFormat(accept, sourceExt);
  if (!target) {
    return {
      status: 200,
      body: input,
      contentType: CONTENT_TYPES[sourceExt] ?? upstreamType ?? 'application/octet-stream',
    };
  }

  if (looksLikeMarkup(input)) {
    return resolved.local
      ? { status: 404, message: 'not found' }
      : { status: 502, message: 'upstream failed' };
  }

  try {
    const { default: sharp } = await loadSharp();
    const isAnimatedWebp = sourceExt === '.webp';
    const pipeline = sharp(input, { animated: isAnimatedWebp });
    if (sourceExt === target) {
      const meta = await pipeline.metadata();
      if (meta.width && meta.width <= width) {
        const contentType = CONTENT_TYPES[target] ?? 'application/octet-stream';
        cacheSet(cacheKey, { body: input, contentType });
        return { status: 200, body: input, contentType };
      }
    }

    const resized = pipeline.resize({ width, withoutEnlargement: true });
    let body: Buffer;
    switch (target) {
      case '.avif':
        body = await resized.avif({ quality, effort: 2 }).toBuffer();
        break;
      case '.webp':
        body = await resized.webp({ quality, effort: 3 }).toBuffer();
        break;
      case '.jpeg':
        body = await resized.jpeg({ quality, mozjpeg: false }).toBuffer();
        break;
      case '.png':
        body = await resized.png({ quality, compressionLevel: 6 }).toBuffer();
        break;
    }
    const contentType = CONTENT_TYPES[target] ?? 'application/octet-stream';
    cacheSet(cacheKey, { body, contentType });
    return { status: 200, body, contentType };
  } catch (error) {
    console.error('[_image] optimization failed:', error);
    return { status: 500, message: 'optimization failed' };
  }
}

export const Route = createFileRoute('/_image')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const params = new URL(request.url).searchParams;
        const source = params.get('url');
        if (!source) return new Response('missing url', { status: 400 });
        const width = Number(params.get('w'));
        if (!WIDTHS.includes(width)) return new Response('invalid width', { status: 400 });
        const quality = Number(params.get('q') ?? '75');
        if (!Number.isSafeInteger(quality) || quality < 1 || quality > 100)
          return new Response('invalid quality', { status: 400 });

        const accept = request.headers.get('accept');
        const acceptTier = accept?.includes('image/avif')
          ? 'avif'
          : accept?.includes('image/webp')
            ? 'webp'
            : 'orig';
        const cacheKey = `${source}|w=${width}|q=${quality}|fmt=${acceptTier}`;
        const cached = cacheGet(cacheKey);
        if (cached) {
          return new Response(new Uint8Array(cached.body), {
            headers: { 'Content-Type': cached.contentType, ...CACHE_HEADERS },
          });
        }

        const resolved = resolveSource(source);
        if (!resolved) return new Response('unsupported source', { status: 400 });

        let pending = inFlight.get(cacheKey);
        if (!pending) {
          pending = processImage(
            resolved,
            source,
            request.url,
            width,
            quality,
            accept,
            cacheKey,
          ).finally(() => {
            inFlight.delete(cacheKey);
          });
          inFlight.set(cacheKey, pending);
        }

        const result = await pending;
        if (result.status !== 200) {
          return new Response(result.message, { status: result.status });
        }
        return new Response(new Uint8Array(result.body), {
          headers: { 'Content-Type': result.contentType, ...CACHE_HEADERS },
        });
      },
    },
  },
});
