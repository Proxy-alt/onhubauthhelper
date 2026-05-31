import * as esbuild from 'esbuild';
import { mkdirSync, copyFileSync } from 'fs';

const dev = process.argv.includes('--dev');

mkdirSync('dist/content', { recursive: true });

const base = {
  bundle: true,
  sourcemap: dev ? 'inline' : false,
  minify: !dev,
  logLevel: 'info',
};

await Promise.all([
  // Service worker – ESM (Chrome 120+ and Firefox 128+ support ESM service workers in MV3)
  esbuild.build({
    ...base,
    format: 'esm',
    entryPoints: ['src/background.js'],
    outfile: 'dist/background.js',
    platform: 'browser',
    target: ['chrome120', 'firefox128'],
  }),

  // Content scripts – IIFE (no module loader available in injected scripts)
  esbuild.build({
    ...base,
    format: 'iife',
    entryPoints: ['src/content/loginPage.js'],
    outfile: 'dist/content/loginPage.js',
    platform: 'browser',
    target: ['chrome120', 'firefox128'],
  }),
  esbuild.build({
    ...base,
    format: 'iife',
    entryPoints: ['src/content/tokenPage.js'],
    outfile: 'dist/content/tokenPage.js',
    platform: 'browser',
    target: ['chrome120', 'firefox128'],
  }),

  // Popup – ESM (loaded via <script type="module">)
  esbuild.build({
    ...base,
    format: 'esm',
    entryPoints: ['src/popup.js'],
    outfile: 'dist/popup.js',
    platform: 'browser',
    target: ['chrome120', 'firefox128'],
  }),
]);

console.log('Build complete → dist/');
