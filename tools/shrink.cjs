/* Makes the published scripts small and hard to read (Nehal 2026-12-30: "How do we stop AI bots ... from stealing question banks and
   algorithms?"). Our comments come out and names inside the code become one or two letters. This does not hide how the app works from
   somebody determined; it only stops our notes and the rules from being readable at a glance. The source in public/ stays as it is.
   Uses esbuild, which comes with wrangler: `npx wrangler deploy` puts it on the PATH; otherwise npx fetches the pinned version.
   If neither works the scripts are published unchanged, with a warning, so that a fix can always go out. */
const path = require('path'), fs = require('fs'), os = require('os'), { execFileSync } = require('child_process');
const VERSION = '0.28.2';
function find() {
  const dirs = (process.env.PATH || '').split(path.delimiter).filter(d => /node_modules[\\/]\.bin$/.test(d)).map(d => path.dirname(d));
  const npx = path.join(os.homedir(), '.npm', '_npx'); if (fs.existsSync(npx)) for (const d of fs.readdirSync(npx)) dirs.push(path.join(npx, d, 'node_modules'));
  for (const d of dirs) { try { const e = require(path.join(d, 'esbuild')); e.transformSync('1'); return (s, o) => e.transformSync(s, o).code; } catch (x) { /* try the next place */ } }
  const cli = (s, o) => execFileSync('npx', ['--yes', `esbuild@${VERSION}`, `--loader=${o.loader}`, '--minify', `--target=${o.target}`, '--charset=utf8', '--legal-comments=none', '--log-level=error'], { input: s, maxBuffer: 1 << 28, timeout: 90000 }).toString();
  try { cli('1', { loader: 'js', target: 'es2020' }); return cli; } catch (x) { return null; }
}
const run = find(); if (!run) console.warn('WARNING: esbuild was not found, so the scripts are published with our comments in them.');
const opt = loader => ({ loader, minify: true, target: 'es2020', charset: 'utf8', legalComments: 'none' });
// wrap: the whole file goes inside a function, so that the names of its own functions can be shortened too (nothing else may use them).
exports.js = (s, wrap) => {
  if (!run) return s;
  if (wrap) s = `(()=>{${s}\n})();`;
  return run(s, opt('js'));
};
// Comments in the page and in its style blocks.
exports.html = s => s.replace(/<!--(?!\[if)[\s\S]*?-->/g, '').replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, a, b, c) => a + (run ? run(b, { ...opt('css'), target: undefined, minifySyntax: false, minify: false, minifyWhitespace: true }).trim() : b) + c);
exports.on = !!run;
