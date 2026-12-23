// Builds a small page plus an "assets" folder beside it. The logo sits inside the page so it shows at once; the script and pictures follow.
// A file's name changes with its contents, so older files can stay in assets; the page only uses the newest.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
const out = process.argv[2] || '../site/index.html', modules = process.env.MODULES, dir = path.join(path.dirname(out), 'assets');
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', write: false, outdir: 'out', entryNames: 'app-[hash]', assetNames: '[name]-[hash]', publicPath: 'assets', define: { DEV: String(!!process.env.DEV) }, loader: { '.inline.webp': 'dataurl', '.webp': 'file', '.png': 'file' }, nodePaths: modules ? [modules] : [] });
const name = f => path.basename(f.path), css = r.outputFiles.find(f => f.path.endsWith('.css')), files = r.outputFiles.filter(f => f !== css);
const js = files.find(f => f.path.endsWith('.js')), app = name(js), first = name(files.find(f => name(f).startsWith('cut-laddu')));
await mkdir(dir, { recursive: true }); for (const f of files) await writeFile(path.join(dir, name(f)), f.contents);
let html = await readFile('src/index.html', 'utf8');
html = html.replace('<!--PRELOAD-->', () => `<link rel="modulepreload" href="assets/${app}"><link rel="preload" as="image" href="assets/${first}" fetchpriority="high">`).replace('<!--CSS-->', () => `<style>${css.text}</style>`).replace('<!--JS-->', () => `<script type="module" src="assets/${app}"></script>`);
await writeFile(out, html); console.log(out, (html.length / 1024 | 0) + ' KB,', files.length, 'files in assets, script', (js.contents.length / 1024 | 0) + ' KB');
