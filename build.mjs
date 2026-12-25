// Builds the website into dist/. No dependencies: `node build.mjs`.
// `node build.mjs --serve` also serves it at http://localhost:4173 and rebuilds on change.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');

async function build() {
  const { layout } = await import(`./src/layout.mjs?v=${Date.now()}`);
  const { pages } = await import(`./src/pages.mjs?v=${Date.now()}`);

  fs.rmSync(dist, { recursive: true, force: true });
  fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
  for (const f of ['styles.css', 'site.js']) fs.copyFileSync(path.join(root, 'src', f), path.join(dist, f));
  fs.copyFileSync(path.join(root, 'src/art/mark.svg'), path.join(dist, 'favicon.svg'));

  let count = 0;
  for (const lang of ['en', 'ar']) {
    for (const page of pages) {
      const dir = path.join(dist, lang === 'ar' ? 'ar' : '', page.slug);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), layout(page, lang));
      count++;
    }
  }
  // GitHub Pages serves 404.html at any depth, so its links need the site's base path.
  const base = process.env.BASE_PATH ?? '/teddynest-website/';
  fs.writeFileSync(path.join(dist, '404.html'), layout(pages.find((p) => p.slug === 'privacy'), 'en', { notFound: true, base }));
  fs.writeFileSync(path.join(dist, '.nojekyll'), '');
  console.log(`Built ${count} pages`);
}

await build();

if (process.argv.includes('--serve')) {
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
  http.createServer((req, res) => {
    let file = path.join(dist, path.normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!file.startsWith(dist)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return res.writeHead(404).end('Not found');
    res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(4173, () => console.log('http://localhost:4173'));
  let timer;
  fs.watch(path.join(root, 'src'), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((e) => console.error(e.message)), 150);
  });
}
