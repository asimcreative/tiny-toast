// Builds dist/ from src/ with esbuild:
//   tiny-toast.mjs         ES module (readable)
//   tiny-toast.min.mjs     ES module (minified)
//   tiny-toast.umd.js      UMD: CommonJS, AMD or a global `tinyToast`
//   tiny-toast.min.js      UMD (minified), the file to use from a CDN
//   tiny-toast.css         the default styles, for `injectStyles: false`
// Run with: npm run build

import { build, transform } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { css } from '../src/styles.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(await readFile(root + 'package.json', 'utf8'));
const NAME = 'tiny-toast';
const GLOBAL = 'tinyToast';
const banner = `/*! ${NAME} v${pkg.version} | MIT License | (c) 2026 Muhammad Asim Saleem | https://github.com/asimcreative/${NAME} */`;

await mkdir(root + 'dist', { recursive: true });
// The package root is "type": "module"; this marks the UMD .js files in dist
// as CommonJS so require() works, while the ESM builds use .mjs.
await writeFile(root + 'dist/package.json', '{\n  "type": "commonjs"\n}\n');

async function bundle(format, minify, stdin) {
  const result = await build({
    entryPoints: stdin ? undefined : [root + 'src/index.js'],
    stdin: stdin && { contents: stdin, resolveDir: root, sourcefile: 'umd-entry.js' },
    bundle: true,
    format,
    globalName: format === 'iife' ? '__lib' : undefined,
    minify,
    target: 'es2018',
    legalComments: 'none',
    write: false,
  });
  return result.outputFiles[0].text;
}

// The UMD build exposes the default toaster as the module value, with the
// named exports attached so `require()` and the global behave like the ESM.
const umdEntry = `
import toast, { createToaster } from './src/index.js';
toast.toast = toast;
toast.default = toast;
toast.createToaster = createToaster;
export default toast;
`;

function umd(iife) {
  return `(function (root, factory) {
  if (typeof exports === 'object' && typeof module !== 'undefined') module.exports = factory();
  else if (typeof define === 'function' && define.amd) define(factory);
  else (root = typeof globalThis !== 'undefined' ? globalThis : root || self).${GLOBAL} = factory();
})(this, function () {
${iife.trim()}
return __lib.default;
});
`;
}

const outputs = {
  [`${NAME}.mjs`]: await bundle('esm', false),
  [`${NAME}.min.mjs`]: await bundle('esm', true),
  [`${NAME}.umd.js`]: umd(await bundle('iife', false, umdEntry)),
};
outputs[`${NAME}.min.js`] = (await transform(outputs[`${NAME}.umd.js`], { minify: true, target: 'es2018' })).code;
outputs[`${NAME}.css`] = (await transform(css, { loader: 'css', minify: true })).code;

for (const [file, code] of Object.entries(outputs)) {
  const text = banner + '\n' + code.trim() + '\n';
  await writeFile(root + 'dist/' + file, text);
  console.log(`dist/${file}`.padEnd(30), `${(text.length / 1024).toFixed(2)} kB`.padStart(9), `${(gzipSync(text).length / 1024).toFixed(2)} kB gzip`.padStart(14));
}
