/* Puts the server's picking code together (used by tools/build-site.cjs and tools/local-server.mjs):
   the parts of public/app.js that both sides need, between the lines "both" and "end" there, then src/pick-rules.js. */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
function body() {
  const both = [...read('public/app.js').matchAll(/\n\/\*@both\*\/\n([\s\S]*?)\n\/\*@end\*\/(?=\n)/g)].map(m => m[1]); if (both.length < 5) throw new Error('the marks "both" and "end" are missing in public/app.js');
  const rules = read('src/pick-rules.js'), i = rules.indexOf('\n', rules.indexOf('let bank,')) + 1; // the variables come first, then the shared parts
  return rules.slice(0, i) + both.join('\n') + '\n' + rules.slice(i);
}
// For the Worker: a module. The engine (test rules, topics, plans) runs at the first request, not when the Worker starts.
const worker = engine => `// Built by tools/build-site.cjs from src/pick-rules.js, public/app.js and the test rules. Do not edit, do not commit.
import { nextLevel } from './levels.js';
export default function make() {
const window = globalThis, document = { createElement: () => ({ style: {} }), addEventListener() {} };
${engine}
${body()}
}
`;
// For a test page that has all questions in it (tools/local-server.mjs with "static"): the same code, tickets are plain text.
const pageJs = () => `(() => { ${read('src/levels.js').replace(/^export /gm, '')}
const P = (() => {
${body()}
})();
window.OWL_PICK = q => { const T = q.tk ? JSON.parse(q.tk) : P.begin(q, 'full', 'full', Date.now()); if (!T) return { ok: false }; const r = P.handle(q, T, null); return { ok: true, ...r.o, ...(r.T ? { tk: JSON.stringify(r.T) } : {}) }; };
window.OWL_PICK.all = q => P.all(P.begin(q, 'full', 'full', Date.now()));
})();
`;
// Added to app.js for the check scripts: wait for a practice to start, get what comes after its last question, and is this grade's test here?
const helpers = `
window.goReady = async () => { for (let t = 0; t < 100 && (OWL_DEBUG().pickGo || !OWL_DEBUG().st.started || !OWL_DEBUG().st.seq.length); t++) await new Promise(r => setTimeout(r, 50)); };
window.more = all => new Promise(r => pickMore(r, all)); window.goBank = () => !!OWL_DEBUG().packMeta();`;
// app.js for a page that holds every question (public/ served as files): tools/sweep.cjs, mksamples.cjs and skills-map.js. OWL_ALL(): every question of the grade, subject and state that is open.
const staticApp = () => pageJs() + read('public/app.js') + helpers + `
window.OWL_ALL = () => { const D = OWL_DEBUG(), s = D.st; return OWL_PICK.all({ a: 'start', u: s.subject, g: s.grade, s: D.curState(), m: 'full', t0: 1 }); };`;
module.exports = { body, worker, pageJs, helpers, staticApp };
