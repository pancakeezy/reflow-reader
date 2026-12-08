// Assemble www/: app page + local pdf.js + local fonts, so the app works fully offline. Run after `npm install`.
import { cpSync, mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
mkdirSync('www/fonts', { recursive: true });
let html = readFileSync('index.html', 'utf8');

cpSync('node_modules/pdfjs-dist/build/pdf.min.js', 'www/pdf.min.js');
cpSync('node_modules/pdfjs-dist/build/pdf.worker.min.js', 'www/pdf.worker.min.js');
html = html
  .replaceAll('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'pdf.min.js')
  .replaceAll('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js', 'pdf.worker.min.js');

// Fonts (fontsource packages): copy latin woff2 files and write @font-face rules.
const faces = [
  ['EB Garamond', 'eb-garamond', 400, 'normal'], ['EB Garamond', 'eb-garamond', 600, 'normal'], ['EB Garamond', 'eb-garamond', 400, 'italic'],
  ['Literata', 'literata', 400, 'normal'], ['Literata', 'literata', 600, 'normal'], ['Literata', 'literata', 400, 'italic'],
  ['Inter', 'inter', 400, 'normal'], ['Inter', 'inter', 600, 'normal'],
];
let css = '', files = [];
for (const [fam, pkg, w, st] of faces) {
  const name = `${pkg}-latin-${w}-${st}.woff2`;
  cpSync(`node_modules/@fontsource/${pkg}/files/${name}`, `www/fonts/${name}`);
  files.push('./fonts/' + name);
  css += `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};font-display:swap;src:url(fonts/${name}) format('woff2')}\n`;
}
writeFileSync('www/fonts.css', css);
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts.css">');

writeFileSync('www/index.html', html);
cpSync('manifest.json', 'www/manifest.json');
cpSync('voice-worker.js', 'www/voice-worker.js');
cpSync('icon-180.png', 'www/icon-180.png');
cpSync('icon-512.png', 'www/icon-512.png');
cpSync('sample.pdf', 'www/sample.pdf');

// Service worker with the full precache list
const all = ['./', './index.html', './sample.pdf', './manifest.json', './fonts.css', './pdf.min.js', './pdf.worker.min.js', './icon-180.png', './icon-512.png', './voice-worker.js', ...files];
let sw = readFileSync('sw.js', 'utf8').replace(/const FILES=.*;/, 'const FILES=' + JSON.stringify(all) + ';');
sw = sw.replace("const C='rr-shell-v1'", "const C='rr-shell-" + Date.now() + "'");
writeFileSync('www/sw.js', sw);
console.log('www ready,', all.length, 'files');
