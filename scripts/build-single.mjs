#!/usr/bin/env node
/* Bundles index.html + styles.css + js/* + levels/* into one offline-ready HTML file */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'dist');
const outFile = path.join(outDir, 'clockmakers-conservatory.html');

function safeInlineScript(code) {
  return code.replace(/<\/script/gi, '<\\/script');
}

let html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(rootDir, 'styles.css'), 'utf8');

const cssLinkRe = /<link\s+rel="stylesheet"\s+href="styles\.css"\s*\/?>/i;
if (!cssLinkRe.test(html)) {
  throw new Error('Could not find styles.css link tag in index.html');
}
html = html.replace(cssLinkRe, () => `<style>\n${css}\n</style>`);

const scriptRe = /<script\s+src="([^"]+)"><\/script>/gi;
const scriptsFound = [];
html = html.replace(scriptRe, (_match, relPath) => {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing script referenced by index.html: ${relPath}`);
  }
  scriptsFound.push(relPath);
  const code = fs.readFileSync(fullPath, 'utf8');
  return `<script>/* === ${relPath} === */\n${safeInlineScript(code)}\n</script>`;
});

if (scriptsFound.length < 7) {
  throw new Error(`Expected at least 7 scripts, bundled ${scriptsFound.length}`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, html, 'utf8');

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Bundled ${scriptsFound.length} scripts + CSS into ${path.relative(rootDir, outFile)} (${kb} KB)`);
