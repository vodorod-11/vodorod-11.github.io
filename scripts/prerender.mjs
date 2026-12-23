// Injects the server-rendered app into dist/index.html.
// Runs after `vite build` (client) and `vite build --ssr` (dist-ssr).
import { readFile, rm, writeFile } from 'node:fs/promises';

const MARKER = '<div id="root"></div>';

const { render } = await import('../dist-ssr/entry-server.js');
const appHtml = render();
if (!appHtml.includes('<h1')) {
  throw new Error('Prerender produced no page content.');
}

const indexPath = new URL('../dist/index.html', import.meta.url);
const template = await readFile(indexPath, 'utf8');
if (!template.includes(MARKER)) {
  throw new Error(`dist/index.html has no ${MARKER} to fill.`);
}

await writeFile(
  indexPath,
  template.replace(MARKER, () => `<div id="root">${appHtml}</div>`),
);
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });

console.log(`Prerendered ${(appHtml.length / 1024).toFixed(1)} kB of HTML into dist/index.html`);
