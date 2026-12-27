/* Delaware social studies (DeSSA), shared question helpers. Loaded after the science banks, h7.js and h8d.js.
   Delaware teaches its own course in each grade, so it has banks of its own: HD4 to HD8 (subject key 'socde' in app.js).

   WHAT EACH GRADE COVERS. Delaware Department of Education, "Social Studies Curricular Resources" meeting slides (March
   2021): grade 4 civics and U.S. history 1491-1783; grade 5 economics and geography; grade 6 world geography; grade 7
   civics and economics; grade 8 U.S. history 1783-1877. The state's 2023 family guide confirms grade 8.
   STANDARDS. Delaware Social Studies Standards (2018): civics, economics, geography and history, four anchor standards
   each, written for the grade clusters 4-5 and 6-8.
   Codes: DE.<grade>.<standard>.<topic>, such as DE.8.H2.sources (history standard 2). The topic is Owlmark's own. */
{
const S = window.OWL_SCI, w = a => Array.isArray(a) ? a.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + a[a.length - 1] : a;
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), ...(rows.some(r => r.some(c => /[A-Za-z]{4}/.test(c))) ? { txt: true } : {}), ...(title ? { title } : {}) });
const text = (title, ...lines) => ({ k: 'tbl', txt: true, h: [title], rows: lines.map(l => [l]) }); // a short reading in a box
// The helpers for one bank: id(n) makes the question id, k(code) gives [category, full code], and base holds the points.
window.OWL_SSTATE = (id, k, base) => {
  const one = base || {};
  // Labels written in the order of their boxes are mixed, because the screen shows them in the order given here.
  const mix = (tiles, ans) => { if (ans.some((a, i) => i && a < ans[i - 1])) return [tiles, ans]; const h = Math.ceil(tiles.length / 2), o = []; for (let i = 0; i < h; i++){ if (h + i < tiles.length) o.push(h + i); o.push(i); } return [o.map(i => tiles[i]), o.map(i => ans[i])]; };
  return { tbl, text, of: psg => ({ psg }),
    mc: (n, c, stem, ch, why, x) => S.mc(id(n), ...k(c), stem, ch, w(why), x),
    multi: (n, c, stem, ch, ans, why, x) => S.multi(id(n), ...k(c), stem, ch, ans, w(why), x),
    two: (n, c, A, P, why, x) => S.two(id(n), ...k(c), A, P, w(why), x),
    drag: (n, c, stem, tiles, bins, ans, why, x) => { const [t, a] = mix(tiles, ans); return S.drag(id(n), ...k(c), stem, t, bins, a, w(why), { ...one, ...x }); },
    drop: (n, c, stem, txt, opts, ans, why, x) => S.drop(id(n), ...k(c), stem, txt, opts, ans, w(why), x),
    hot: (n, c, stem, spot, opts, ans, why, x) => ({ ...S.hot(id(n), ...k(c), stem, spot, opts, ans, w(why)), ...(x || {}) }),
    grid: (n, c, stem, opts, rows, why, x) => { const [cat, code] = k(c); return { id: id(n), cat, type: 'match', grid: true, ...one, align: { 'FL-BEST': code, TEKS: code }, stem, opts, rows: rows.map(r => [r[0]]), answer: rows.map(r => opts[r[1]]), why: w(why), ...(x || {}) }; },
    write: (n, c, psg, stem, plan, rubric, model) => { const [cat, code] = k(c); return { id: id(n), cat, psg, type: 'write', scr: true, points: 2, align: { 'FL-BEST': code, TEKS: code }, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 }; } };
};
// catOf(standard) gives the reporting category of a standard such as 'H2' or 'C1'.
window.OWL_SSDE = (g, catOf) => window.OWL_SSTATE(n => `hd${g}-${String(n).padStart(4, '0')}`, c => { const [std, topic] = c.split('.'); return [catOf(std), `DE.${g}.${std}.${topic}`]; }, { points: 1 });
}
