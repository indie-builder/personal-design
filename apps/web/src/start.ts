import { createMiddleware, createStart } from '@tanstack/react-start';

// 媒体版本化缓存：?v=<sha40> 的 /inspora|layout-compositions|personal-sites 响应发 immutable。
// 注意 requestMiddleware 只覆盖经过 TanStack handler 的请求（SSR/server routes/server fns）；
// 生产里这些路径是 Nitro 静态文件，不经过本中间件，同一规则在 vite.config.ts 的
// serverDataHeaders Nitro 插件里对静态响应生效（两处判断保持一致）。
const MEDIA_IMMUTABLE_PATH = /^\/(inspora|layout-compositions|personal-sites)(\/|$)/;
const MEDIA_VERSION = /^[a-f0-9]{40}$/;
const EDGE_CACHE = 'public, s-maxage=31536000, stale-while-revalidate=86400';

const mediaVersionCache = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  if (
    MEDIA_IMMUTABLE_PATH.test(url.pathname) &&
    MEDIA_VERSION.test(url.searchParams.get('v') ?? '')
  ) {
    const result = await next();
    // 不可变 header 直接写回响应；Cache-Control 不在浏览器禁改列表内
    result.response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    return result;
  }
  const result = await next();
  if (
    (request.method === 'GET' || request.method === 'HEAD') &&
    result.response.status === 200 &&
    url.pathname !== '/api/ai-chat' &&
    !url.pathname.startsWith('/api/ai-chat/') &&
    !MEDIA_IMMUTABLE_PATH.test(url.pathname)
  ) {
    const cc = result.response.headers.get('Cache-Control') ?? '';
    if (!/(?:no-store|no-cache|private)/i.test(cc)) {
      if (!result.response.headers.has('Vercel-CDN-Cache-Control'))
        result.response.headers.set('Vercel-CDN-Cache-Control', EDGE_CACHE);
      if (!result.response.headers.has('CDN-Cache-Control'))
        result.response.headers.set('CDN-Cache-Control', EDGE_CACHE);
      if (!cc) {
        result.response.headers.set(
          'Cache-Control',
          url.pathname.startsWith('/_serverFn/')
            ? 'public, max-age=60, stale-while-revalidate=300'
            : 'public, max-age=0, must-revalidate',
        );
      }
    }
  }
  return result;
});

export const startInstance = createStart(() => ({
  requestMiddleware: [mediaVersionCache],
}));
