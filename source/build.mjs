// Bundles everything (3D library, fonts, styles) into one HTML file that opens on its own.
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
const out = process.argv[2] || '../swagath-sweets.html', modules = process.env.MODULES;
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', write: false, outdir: 'out', define: { DEV: String(!!process.env.DEV) }, loader: { '.woff2': 'dataurl', '.webp': 'dataurl', '.png': 'dataurl' }, nodePaths: modules ? [modules] : [] });
const get = x => r.outputFiles.find(f => f.path.endsWith(x)).text;
let html = await readFile('src/index.html', 'utf8');
html = html.replace('<!--CSS-->', () => `<style>${get('.css')}</style>`).replace('<!--JS-->', () => `<script type="module">${get('.js').replaceAll('</script', '<\\/script')}</script>`);
await writeFile(out, html); console.log(out, (html.length / 1024 | 0) + ' KB');
