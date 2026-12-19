import { copyFileSync, existsSync, mkdirSync, rmSync, symlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { nitro } from 'nitro/vite';
import { defineConfig, type Plugin } from 'vite';

// Next.js 会把 NEXT_PUBLIC_* 在构建期内联进客户端代码；Vite 用 define 达成同一语义，
// 让 @personal-design/personal-sites、@personal-design/inspora、lib/site-url.ts 的
// 模块级 process.env.NEXT_PUBLIC_* 读取在客户端 bundle 里安全求值。
const publicEnvKeys = [
  'NEXT_PUBLIC_SITE_URL',
  'NEXT_PUBLIC_MEDIA_BASE_URL',
  'NEXT_PUBLIC_MEDIA_VERSION',
] as const;
const define = Object.fromEntries(
  publicEnvKeys.map((key) => [
    `process.env.${key}`,
    JSON.stringify(
      process.env[key] ??
        // next.config 时代 MEDIA_VERSION 的回退链：Vercel 构建注入 commit sha，媒体 URL 随部署版本化
        (key === 'NEXT_PUBLIC_MEDIA_VERSION'
          ? (process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.MEDIA_VERSION ?? '')
          : ''),
    ),
  ]),
);

/**
 * 打包后 inspora / layout-compositions 以 .output/server/_ssr 内的 chunk 为基准解析
 * inspora.db 与 public 媒体目录（源码里是 import.meta.url 相对定位）， Nitro 的依赖追踪
 * 覆盖不到这类动态拼接路径。构建后按同一相对布局补齐产物，保证「本地媒体优先」语义
 * 不回退成上游热链（对应迁移报告 R4 的构建期拷贝方案）。
 */
function serverDataAssets(): Plugin {
  return {
    name: 'personal-design:server-data-assets',
    apply: 'build',
    closeBundle() {
      const dbSource = resolve(import.meta.dirname, '../../packages/inspora/inspora.db');
      // Node 预设（.output，pnpm start）：DB 按 _ssr/../inspora.db 相对布局落位
      const ssrDir = resolve(import.meta.dirname, '.output/server/_ssr');
      if (existsSync(ssrDir)) {
        if (existsSync(dbSource)) {
          copyFileSync(dbSource, resolve(ssrDir, '../inspora.db'));
        }
        // nf3 追踪的 sharp 副本缺 dist 入口，会遮蔽 apps/web 内的完整安装；SSR chunk 对
        // sharp 是外部导入，删掉副本后 Node 沿 .output → apps/web/node_modules 找到真身
        rmSync(resolve(import.meta.dirname, '.output/server/node_modules/sharp'), {
          recursive: true,
          force: true,
        });
        // chunk 深度比源码包深一层：PUBLIC_DIR 解析到 apps/web/apps/web/public，补软链指回
        // 真实 public（apps/web/apps/ 已加入 .gitignore）
        const fakePublicDir = resolve(import.meta.dirname, 'apps/web');
        mkdirSync(fakePublicDir, { recursive: true });
        const link = resolve(fakePublicDir, 'public');
        rmSync(link, { force: true });
        symlinkSync('../../public', link, 'dir');
      }
      // Vercel 预设（.vercel/output，Build Output API）：函数根即运行时 /var/task，
      // 同一相对布局（_ssr/../inspora.db → 函数根）。sharp 平台二进制由 Vercel 构建机
      // 自身安装后追踪（linux），无需本地补齐；public 媒体在静态产物走 CDN，
      // 函数内的存在性检查与本地读取见 inspora 包与 /_image 路由的 VERCEL 分支
      const vercelFuncDir = resolve(import.meta.dirname, '.vercel/output/functions/__server.func');
      if (existsSync(vercelFuncDir) && existsSync(dbSource)) {
        copyFileSync(dbSource, resolve(vercelFuncDir, 'inspora.db'));
      }
    },
  };
}

export default defineConfig({
  plugins: [
    // tanstackStart 必须在 viteReact 之前（官方要求）
    tanstackStart(),
    // 本版 Start 已把部署目标从核心拆出：Node 输出（.output/server/index.mjs）按官方
    // hosting 文档经 nitro/vite 插件接入，pnpm start 依赖该产物
    nitro({
      // nitro 环境构建（server routes/services）会用自身 aliases 覆盖 vite 的 resolve.alias，
      // 这里同步声明 '@' 才能在 server route 里继续用与页面一致的导入写法。
      // O2 的 react-syntax-highlighter 替身不进 nitro alias：其对象键是前缀匹配，
      // 会把替身自身的深路径导入一并改写到文件路径下而构建失败；SSR 侧对话内容
      // 只来自客户端存储（新对话为空），代码块不会出现在服务端 HTML，维持原包即可。
      alias: { '@': resolve(import.meta.dirname) },
      vercel: {
        functions: {
          regions: ['sin1'],
        },
        config: {
          version: 3,
          routes: [
            // Match local Nitro media-version-headers.ts contract directly at Vercel Edge CDN
            // (static files bypass __server.func on Vercel). Unversioned URLs remain untouched.
            // Nitro's VercelBuildConfigV3 omits `has`, though Build Output API v3 supports it.
            {
              src: '^/(inspora|layout-compositions|personal-sites)/.+',
              has: [{ type: 'query', key: 'v', value: '^[a-f0-9]{40}$' }],
              headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
              continue: true,
            } as { src: string; headers: Record<string, string>; continue: boolean },
            // Content-hashed Builder Passport sub-app chunks
            {
              src: '^/builder-passport/chunk-[a-z0-9]+\\.(js|css)$',
              headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
              continue: true,
            },
          ],
        },
      },
      // 路径型响应头（对静态文件与动态渲染同等生效）；query 条件的媒体 immutable
      // 规则表达不了，由下方 modules 注册的运行时插件处理
      routeRules: {
        // 全站安全基线；值与原 next.config.ts 逐字节一致
        '/**': {
          headers: {
            'X-Content-Type-Options': 'nosniff',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            'X-Frame-Options': 'DENY',
            'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
            'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
          },
        },
        // AI Coding 词典的静态运行资源允许被站点自身 iframe 引用
        '/ai-coding-atlas/**': {
          headers: {
            'X-Frame-Options': 'SAMEORIGIN',
            'Content-Security-Policy': "frame-ancestors 'self'",
          },
        },
        // 工程护照的静态运行资源允许被站点自身 iframe 引用
        '/builder-passport/**': {
          headers: {
            'X-Frame-Options': 'SAMEORIGIN',
            'Content-Security-Policy': "frame-ancestors 'self'",
          },
        },
        '/fonts/**': {
          headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
        },
        '/builder-passport/fonts/**': {
          headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
        },
        '/ai-coding-atlas/fonts/**': {
          headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
        },
        '/ai-coding-atlas/vendor/**': {
          headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
        },
        '/design-engineer-tools/**': {
          headers: {
            'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
            'Vercel-CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
          },
        },
        '/ai-chat/**': {
          headers: {
            'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
            'Vercel-CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
          },
        },
        '/icon.png': {
          headers: {
            'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
            'Vercel-CDN-Cache-Control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
          },
        },
      },
      // pi-coding-agent 运行时会 createRequire 解析 quickjs-wasm 等资产且自带依赖树，
      // 保持 server 外置（对应 next.config 的 serverExternalPackages），由 nf3 追踪进产物。
      // sharp 保持默认外置导入；其 nf3 追踪副本不完整（缺 dist 入口），由
      // serverDataAssets 在构建后删除该副本，运行时沿目录树解析 apps/web 内的完整安装
      traceDeps: ['@earendil-works/pi-coding-agent', '@earendil-works/pi-ai'],
      modules: [
        {
          name: 'personal-design:media-version-headers',
          setup(nitro) {
            // 运行时插件负责静态媒体响应的 ?v= 缓存头（见 nitro/plugins/）
            nitro.options.plugins.unshift(
              resolve(import.meta.dirname, 'nitro/plugins/media-version-headers'),
            );
          },
        },
      ],
    }),
    // React Compiler 对应 next.config 的 reactCompiler: true；
    // plugin-react 6 已移除 babel 选项，改用内置 compiler 开关（oxc 实现）
    viteReact({ compiler: true }),
    tailwindcss(),
    serverDataAssets(),
  ],
  resolve: {
    // tsconfig paths 的 '@/*' 映射（本版 TanStack 插件无 tsconfigPaths 选项，用 alias 等价实现）
    // O2：react-syntax-highlighter 被 @openuidev/react-ui 以三种形式导入（根入口 +
    // dist/cjs/styles/prism 的两种写法），regex 精确匹配后指到轻量替身，替换全语言
    // Prism 构建与全量样式 barrel；字符串键是前缀匹配（会连带改写替身自身的深路径
    // 导入），必须用 regex。未注册语言按纯文本渲染，见替身内注释。
    alias: [
      { find: '@', replacement: resolve(import.meta.dirname) },
      {
        find: /^react-syntax-highlighter$/,
        replacement: resolve(import.meta.dirname, 'lib/syntax-highlighter.light.ts'),
      },
      {
        find: /^react-syntax-highlighter\/dist\/cjs\/styles\/prism(\/index\.js)?$/,
        replacement: resolve(import.meta.dirname, 'lib/syntax-highlighter.styles.ts'),
      },
    ],
  },
  define,
  server: {
    // portless 通过 PORT 透传实际端口；host 开放给 .localhost 域名代理
    host: true,
    port: process.env.PORT ? Number(process.env.PORT) : 3000,
    allowedHosts: ['personal-design.localhost', '.personal-design.localhost'],
  },
});
