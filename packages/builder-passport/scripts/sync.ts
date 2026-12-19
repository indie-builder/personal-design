import { execFileSync } from 'node:child_process';
import { access, cp, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(pkgRoot, '../..');
const sourceDir = process.env.PERSONAL_SITES2_DIR ?? path.resolve(repoRoot, '../personal-sites2');
const distDir = path.join(sourceDir, 'dist');
const targetDir = path.join(repoRoot, 'apps/web/public/builder-passport');
const bridgeSrc = path.join(pkgRoot, 'runtime/bridge.js');
const adaptCssSrc = path.join(pkgRoot, 'runtime/adapt.css');

if (process.argv.includes('--build')) {
  execFileSync('bun', ['run', 'build'], { cwd: sourceDir, stdio: 'inherit' });
}

try {
  await access(path.join(distDir, 'index.html'));
} catch {
  throw new Error(
    `Missing built artifact at ${path.join(distDir, 'index.html')}. Run with --build or build ${sourceDir} first.`,
  );
}

const tempDir = `${targetDir}.tmp-${process.pid}`;
await rm(tempDir, { recursive: true, force: true });
await mkdir(path.dirname(targetDir), { recursive: true });
await cp(distDir, tempDir, { recursive: true });
await cp(bridgeSrc, path.join(tempDir, 'bridge.js'));
await cp(adaptCssSrc, path.join(tempDir, 'adapt.css'));

const indexPath = path.join(tempDir, 'index.html');
let html = await readFile(indexPath, 'utf8');
html = html
  .replaceAll('href="/fonts/', 'href="./fonts/')
  .replaceAll('content="/og-cover.jpg"', 'content="./og-cover.jpg"');
if (!html.includes('</head>')) {
  throw new Error('Expected </head> in builder-passport index.html');
}
html = html.replace(
  '</head>',
  '    <link rel="stylesheet" href="./adapt.css" />\n    <script src="./bridge.js"></script>\n  </head>',
);
await writeFile(indexPath, html, 'utf8');

const rootEntries = await readdir(tempDir, { withFileTypes: true });
const cssFiles = rootEntries
  .filter((entry) => entry.isFile() && entry.name.endsWith('.css'))
  .map((entry) => path.join(tempDir, entry.name));

for (const cssPath of cssFiles) {
  const css = await readFile(cssPath, 'utf8');
  const rewritten = css.replace(/url\((["']?)\/fonts\//g, 'url($1./fonts/');
  await writeFile(cssPath, rewritten, 'utf8');
}

const leftoverPattern = /(?<!\.)\/fonts\/|"\/og-cover\.jpg"/;
for (const filePath of [indexPath, ...cssFiles]) {
  const content = await readFile(filePath, 'utf8');
  const match = content.match(leftoverPattern);
  if (match) {
    throw new Error(
      `Found unrewritten root-relative path ${match[0]} in ${path.basename(filePath)}`,
    );
  }
}

await rm(targetDir, { recursive: true, force: true });
await rename(tempDir, targetDir);
console.log(`Synced builder-passport runtime from ${distDir} -> ${targetDir}`);
