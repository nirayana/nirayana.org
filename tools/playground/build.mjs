// Rebuild what the pages take from the server: node build.mjs /path/to/mcp/server
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const W = process.argv[2], here = new URL('../../docs/', import.meta.url);
const { build } = createRequire(`${W}/package.json`)('esbuild');
// Playground needs only the library's rising sign and the server's clock conversion.
await build({ bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline',
  banner: { js: '// Nirayana, MIT. Includes routines translated from ERFA, BSD-3-Clause. Licences: NOTICE.txt beside this file.' }, outfile: new URL('playground/engine.js', here).pathname,
  stdin: { resolveDir: `${W}/src`, loader: 'ts', contents: `export { Ayanamsa, Instant } from 'nirayana'; export { fromLocal, offsetSeconds } from './localtime.ts';` },
  plugins: [{ name: 'small', setup(b) {
    b.onResolve({ filter: /^\.\/core\.js$/ }, () => ({ path: 'core', namespace: 'small' }));
    b.onLoad({ filter: /.*/, namespace: 'small' }, () => ({ contents: 'export class RequestError extends Error {}' }));
  } }] });
const { VIEW_HTML } = await import(`${W}/dist/assets.js`);
writeFileSync(new URL('assets/canvas/view.html', here), VIEW_HTML);
const library = `${W}/../..`;
writeFileSync(new URL('playground/NOTICE.txt', here), `${readFileSync(`${library}/LICENSE`, 'utf8')}\n${readFileSync(`${library}/NOTICE`, 'utf8')}`);
