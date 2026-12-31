/* Owlmark nightly sweep: plays through the site like a student and reports problems.
   Usage: node tools/sweep.cjs [--all] [--out report.md] [--jobs N]
     The work is split into independent jobs (the question bank, the page layout, and one job per state) that run side by
     side, one browser for each processor core (--jobs changes that). Each job starts as a new visitor. A job that crashes
     or hangs is listed under "Checks that did not finish" and the others carry on.
     Serves public/ on a local port (no network needed), then for every grade and subject:
       - checks every question in the bank (4+ distinct choices, valid answer key, explanation present,
         numeric answer shown in its explanation, a step-1 hint present and not giving the answer away)
       - opens page 1 and 2 of every lesson and checks for errors and empty pages
       - checks every topic has at least 10 practice questions
       - simulates a full practice test for Florida, Texas, Massachusetts and a few rotating states
         (--all: every state), rendering every question, and checks length and duplicates
       - looks for code that Safari before 16.4 cannot read (older iPads)
       - math lessons: steps and opening line must use the numbers in the page's picture (reviewed
         exceptions are listed in tools/sweep-ok.json as "key steps", "key opening", "key picture" or "question-id figure")
     Any page error is reported. Exit code 0 always; read the report. */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', 'public'), ALL = process.argv.includes('--all');
const outI = process.argv.indexOf('--out'), OUT = outI > 0 ? process.argv[outI + 1] : 'sweep-report.md';
const jobI = process.argv.indexOf('--jobs'), JOBS = Math.max(1, (jobI > 0 && +process.argv[jobI + 1]) || Math.min(8, os.availableParallelism())), JOB_MIN = 8;   // a normal job takes 2 minutes or less
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
const APP = require('./pick-src.cjs').staticApp(); // app.js with the server's picking code next to it: here every question is in the page
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (f === path.join(ROOT, 'app.js')) { r.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'max-age=86400' }); r.end(APP); return; }
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': f.endsWith('.html') ? 'no-store' : 'max-age=86400' }); r.end(d); }); });
// One regex lookbehind anywhere in a script makes Safari before 16.4 refuse the whole file (beta family on an iPad could not
// sign in, 2026-12-23). Chromium reads it fine, so nothing else in this sweep would notice.
function oldSafari(){ const bad = [], walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const f = path.join(d, e.name); if (e.isDirectory()) return walk(f); if (!/\.(js|html)$/.test(f)) return;
    fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => { const m = l.match(/\(\?<[=!]|\bstatic\s*\{|\bstructuredClone\(|\.(?:toSorted|toReversed|toSpliced|findLast|findLastIndex)\(|\b(?:Object|Map)\.groupBy\(|\bObject\.hasOwn\(/); if (m) bad.push(`${path.relative(ROOT, f)} line ${i + 1}: ${m[0]}`); }); });
  walk(ROOT); return bad; }
const GR = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
(async () => { const T0 = Date.now();
  await new Promise(res => srv.listen(0, res)); const base = `http://localhost:${srv.address().port}`;
  let OK = []; try { OK = JSON.parse(fs.readFileSync(path.join(__dirname, 'sweep-ok.json'), 'utf8')); } catch (e) {}
  // The app must work offline, so every other host fails to resolve; /api calls just fail. (Not page.route: it turns the
  // browser cache off, and every practice test would load all the scripts again.)
  const launch = () => chromium.launch({ args: ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost'] });
  // Each job gets a new page (own storage) and its own results, which are joined in job order at the end.
  const newJob = () => ({ errs: [], where: '', found: { items: [], lessons: [], topics: [], tests: [], teach: [] }, stats: { items: 0, lessons: 0, tests: 0 } });
  const bank = async (p, J) => { const { found, stats } = J; let where;
  await p.goto(base + '/'); await p.waitForTimeout(2500);
  await p.evaluate(() => { window.speechSynthesis && (speechSynthesis.speak = () => {}); window.print = () => {}; });
  for (const subj of ['math', 'read', 'sci', 'soc', 'socde', 'socfl', 'socga', 'socin', 'socky', 'socla', 'socmd', 'socmi', 'soctn', 'socva', 'socwi', 'civ']) for (const g of GR) {
    J.where = where = `${subj} ${g}`;
    const r = await p.evaluate(([subj, g]) => {
      // Science exists only in some states: look at it as a Texas guest (Colorado for grade 7 social studies, Delaware, Georgia, Indiana, Kentucky, Louisiana and Maryland for their own banks), then put the guest state back.
      try { if (subj === 'sci' || subj === 'soc') localStorage.setItem('owl.gstate', subj === 'soc' && g === '7' ? 'CO' : 'TX'); else if (subj === 'civ' || subj === 'socde' || subj === 'socfl' || subj === 'socga' || subj === 'socin' || subj === 'socky' || subj === 'socla' || subj === 'socmd' || subj === 'socmi' || subj === 'soctn' || subj === 'socva' || subj === 'socwi') localStorage.setItem('owl.gstate', { civ: 'MA', socde: 'DE', socfl: 'FL', socga: 'GA', socin: 'IN', socky: 'KY', socla: 'LA', socmd: 'MD', socmi: 'MI', soctn: 'TN', socva: 'VA', socwi: 'WI' }[subj]); else localStorage.removeItem('owl.gstate'); } catch (e) {}
      const D = OWL_DEBUG(); try { D.pick(subj, g); } catch (e) { return { skip: e.message }; }
      if (OWL_DEBUG().st.subject !== subj) return { skip: 'no ' + subj + ' in grade ' + g };
      const out = { items: [], lessons: [], topics: [], teach: [], n: 0, nl: 0 }, all = OWL_ALL(), items = Object.values(all.byId), txt = h => String(h == null ? '' : h).replace(/<[^>]+>/g, '').trim();
      for (const it of items) {
        out.n++; const bad = [];
        if (it.type === 'mc') {
          const ch = (it.choices || []).map(txt);
          if (ch.length < 4) bad.push(`only ${ch.length} choices`);
          if (new Set(ch).size !== ch.length) bad.push('duplicate choices');
          if (!(it.answer >= 0 && it.answer < ch.length)) bad.push('answer key out of range');
          const a = ch[it.answer] || '';
          if (!/,\s/.test(a) && !/\s{2,}/.test(a) && /^-?[\d,.]+$/.test(a.replace(/[$%¢ ]/g, '')) && a.length && it.why && !String(it.why).replace(/,/g, '').includes(a.replace(/[$%¢ ,]/g, '')) && !String(it.why).includes(a)) bad.push(`answer ${a} not in explanation`);
          try { const h = txt(D.stepHint(it) || ''); if (h && a.length >= 3 && /\d/.test(a) && (' ' + h).split(a).slice(0, -1).some(x => !/\d$/.test(x)) && !txt(it.stem || '').includes(a)) bad.push(`hint shows the answer (${a})`); } catch (e) {}
        }
        if (!it.why && it.type !== 'write' && !it.psg) bad.push('no explanation');
        try { if (['mc', 'entry'].includes(it.type) && !String(D.stepHint(it) || '').trim()) bad.push('no step-1 hint'); } catch (e) { bad.push('hint error: ' + e.message); }
        if (bad.length) out.items.push(`${it.id}: ${bad.join('; ')} | ${txt(it.stem || it.q || '').slice(0, 90)}`);
      }
      for (const t of D.topicsFor()) {
        let pool = []; try { pool = all.topicPool(t); } catch (e) {}
        if (pool.length < 10) out.topics.push(`${t.id} "${t.name}": ${pool.length} questions`);
        const L = D.lessonOf(t.id); if (!L) { out.lessons.push(`${t.id}: no lesson`); continue; }
        for (const pg of [1, 2, 3]) { try { D.showLesson(t.id, () => {}, pg); out.nl++; const el = document.querySelector('.lesson'); if (!el || el.innerText.trim().length < 40) out.lessons.push(`${t.id} page ${pg}: empty`); else if (/undefined|NaN|\[object/.test(el.innerText)) out.lessons.push(`${t.id} page ${pg}: shows "undefined/NaN"`); } catch (e) { out.lessons.push(`${t.id} page ${pg}: ${e.message}`); } }
      }
      // Lesson teaching checks (math): the steps must work with the numbers in the page's own picture or caption,
      // and the opening line should not use different numbers than the picture. Reviewed exceptions: tools/sweep-ok.json.
      if (subj === 'math') { const L = (window.OWL_LESSONS || {})[g] || {}, nums = x => (String(x == null ? '' : x).replace(/(\d),(?=\d{3}(?!\d))/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map(v => v.replace(',', '').replace(/\.00$/, ''));   // $2,000.00 is 2000
        for (const [id, l0] of Object.entries(L)) [l0, ...(l0.parts || [])].forEach((l, i) => { const key = `${g}|${id}|${i}`;
          const pn = new Set(nums([].concat(l.pic || []).join(' ') + ' ' + (l.cap || '') + ' ' + (l.fig ? JSON.stringify(l.fig, (k, v) => typeof v === 'string' ? v.replace(/(\d),(?=\d{3}(?!\d))/g, '$1') : v).replace(/,/g, ' ') : ''))), st = nums((l.steps || []).join(' ')), hit = new Set(st.filter(v => pn.has(v))).size;
          if (pn.size && hit < Math.min(2, pn.size)) out.teach.push(`${key} steps use ${hit} of the picture's numbers (${[...pn].slice(0, 6).join(', ')})`);
          const hn = nums(l.hook || ''); if (l.mono) nums([].concat(l.pic || []).join('\n').replace(/([\d.]) (?=[\d.])/g, '$1')).forEach(v => pn.add(v));   // column work is drawn with spaces: "4 . 5 0" is 4.50
          if (hn.length && pn.size && !hn.some(v => pn.has(v))) out.teach.push(`${key} opening line numbers (${hn.slice(0, 4).join(', ')}) are not in the picture`); }); }
      // The steps must walk through the picture itself: they have to use most of the numbers drawn in it (not only the caption's).
      // This cannot judge pictures without numbers (emoji, letters such as x), so those still need a person to read them.
      if (subj === 'math') { const L = (window.OWL_LESSONS || {})[g] || {}, nums = x => new Set((String(x == null ? '' : x).match(/\d+(?:[.,]\d+)?/g) || []).map(v => v.replace(',', '')));
        for (const [id, l0] of Object.entries(L)) [l0, ...(l0.parts || [])].forEach((l, i) => { if (!l.pic) return; const pn = nums([].concat(l.pic).join(' ')), st = nums((l.steps || []).join(' ')), hit = [...pn].filter(v => st.has(v)).length;
          if (pn.size >= 2 && hit / pn.size < 0.6) out.teach.push(`${g}|${id}|${i} picture: the steps use ${hit} of the ${pn.size} numbers drawn in the picture`); }); }
      // Questions with a picture: the explanation has to point at the picture (use one of its numbers or labels, or name it).
      { const SEE = /\b(graph|plot|table|bars?|picture|shown|shows|points?|line|X's|X marks?|rows?|key|stack|angle|section|diagram|arrow|path|shadow|column|blocks?|coins?|clock|hand|shapes?|sides?|grid|squares?|leaf|leaves|stem|box|circle|radius|diameter|base|height|layers?|cubes?|ticks?|dashed|trace|loop|switch|calendar|ray|corner|symbols?|pole|ramp|count|touch)\b/i;
        // Emoji pictures: the explanation has to name every kind of emoji drawn. An emoji that is not in this list is judged as before.
        const EMO = { '🔴': 'red', '🟡': 'yellow', '🟢': 'green', '🔵': 'blue', '🟣': 'purple', '🟠': 'orange', '🟥': 'red', '🟨': 'yellow', '🟩': 'green', '🟦': 'blue', '❤️': 'red', '💛': 'yellow', '💙': 'blue', '💚': 'green', '🐱': 'cat', '🐶': 'dog', '🍎': 'apple', '🍌': 'banana', '🌞': 'sun|day', '🌙': 'moon|night', '⭐': 'star' };
        const named = (vals, wl) => { const em = [...new Set(vals.filter(v => /\p{Extended_Pictographic}/u.test(v) && v !== '❓'))]; return em.length > 0 && em.every(e => EMO[e] && new RegExp('\\b(' + EMO[e] + ')s?\\b').test(wl)); };
        const flat = (o, a = []) => { if (o == null) return a; if (typeof o === 'object') Object.values(o).forEach(v => flat(v, a)); else a.push(String(o)); return a; };
        for (const it of items) { if (!it.fig || typeof it.fig !== 'object' || it.type === 'write' || !it.why) continue; const vals = flat(it.fig), why = String(it.why), wl = why.toLowerCase();
          const plain = v => v.replace(',', '').replace(/\.0+$/, ''), nn = new Set((why.match(/\d+(?:[.,]\d+)?/g) || []).map(plain)), fnum = vals.join(' ').match(/\d+(?:[.,]\d+)?/g) || [];
          const hit = fnum.some(v => nn.has(plain(v))) || vals.some(v => (v.toLowerCase().match(/[a-z]{4,}/g) || []).some(w => wl.includes(w))) || SEE.test(why) || named(vals, wl);
          if (!hit) out.teach.push(`${it.id} figure: the explanation never refers to the picture | ${txt(it.stem || '').slice(0, 70)}`); } }
      return out;
    }, [subj, g]);
    if (r.skip) continue;
    stats.items += r.n; stats.lessons += r.nl;
    r.items.forEach(x => found.items.push(`${where} · ${x}`)); r.lessons.forEach(x => found.lessons.push(`${where} · ${x}`)); r.topics.forEach(x => found.topics.push(`${where} · ${x}`)); r.teach.filter(x => !OK.includes(x.split(' ').slice(0, 2).join(' ').replace(/:$/, ''))).forEach(x => found.teach.push(`${/^\S+\|/.test(x) ? 'lesson' : 'question'} ${x}`));
  }
  };
  // Full practice tests through one state's profile.
  // These social studies courses exist in one state only, so the other states skip them (each try costs a page load).
  const OWN = { civ: 'MA', socde: 'DE', socfl: 'FL', socga: 'GA', socin: 'IN', socky: 'KY', socla: 'LA', socmd: 'MD', socmi: 'MI', soctn: 'TN', socva: 'VA', socwi: 'WI' };
  const stateTests = st => async (p, J) => { const { found, stats } = J; let where;
  for (const subj of ['math', 'read', 'sci', 'soc', 'socde', 'socfl', 'socga', 'socin', 'socky', 'socla', 'socmd', 'socmi', 'soctn', 'socva', 'socwi', 'civ']) if (!OWN[subj] || OWN[subj] === st) for (const g of GR) {
    J.where = where = `test ${st} ${subj} ${g}`;
    await p.goto(`${base}/?state=${st}&grade=${g}&subject=${subj}`); await p.waitForTimeout(400);
    const r = await p.evaluate(async subj => {
      const D0 = OWL_DEBUG(); if (!D0.st || D0.st.grade == null || ((subj === 'sci' || subj === 'soc' || subj === 'socde' || subj === 'socfl' || subj === 'socga' || subj === 'socin' || subj === 'socky' || subj === 'socla' || subj === 'socmd' || subj === 'socmi' || subj === 'soctn' || subj === 'socva' || subj === 'socwi' || subj === 'civ') && D0.st.subject !== subj)) return { skip: 1 }; // science exists only for some states and grades
      try { startTest('full'); await goReady(); } catch (e) { return { err: 'start: ' + e.message }; }
      const D = OWL_DEBUG(), s = D.st, byId = D.byId; s.pre = 0;   // skip the before-you-start screen so every question is drawn
      const P = typeof D.prof === 'function' ? D.prof() : D.prof;
      const out = { bad: [] };
      for (let k = 0; k < 90 && s.i < 70; k++) { const id = s.seq[s.i]; if (!id) break; const it = byId[id];
        if (!it) { out.bad.push(`missing item ${id}`); s.i++; continue; }
        try { D.render(); const app = document.getElementById('app'); if (!app || app.innerText.trim().length < 10) out.bad.push(`blank screen at question ${s.i + 1} (${id})`); else if (/undefined|NaN|\[object Object|<\/?(?:b|i|u|em|strong|br|span|sup|sub)>/.test(app.innerText)) out.bad.push(`"undefined/NaN" on screen at question ${s.i + 1} (${id})`); } catch (e) { out.bad.push(`render ${id}: ${e.message}`); }
        s.ans[id] = it.type === 'mc' ? it.answer : 'x'; s.i++; if (s.i >= s.seq.length) try { await more(); } catch (e) { out.bad.push('more: ' + e.message); break; } }
      const n = s.seq.length, len = P && P.len, dup = n - new Set(s.seq).size;
      if (len && (n < len * 0.8 || n > len * 1.25)) out.bad.push(`length ${n}, expected about ${len}`);
      if (dup) out.bad.push(`${dup} repeated questions`);
      return { ...out, short: P ? P.short : 'default', n, len };
    }, subj);
    if (r.skip) continue; stats.tests++;
    if (r.err) found.tests.push(`${where}: ${r.err}`); else r.bad.forEach(x => found.tests.push(`${where} (${r.short}): ${x}`));
  }
  };
  // Layout: on computers and tablets the question must sit BESIDE the passage (as on test day), never below it.
  const layout = async (p, J) => { const { found } = J;
  for (const [vw, vh] of [[1280, 800], [820, 1180]]) for (const g of ['3', '6']) {
    J.where = `layout FL read ${g} at ${vw}px`;
    await p.setViewportSize({ width: vw, height: vh }); await p.goto(`${base}/?state=FL&grade=${g}&subject=read`); await p.waitForTimeout(400);
    const r = await p.evaluate(async () => { try { startTest('full'); await goReady(); const D = OWL_DEBUG(), s = D.st; s.pre = 0;
      for (let k = 0; k < 40; k++) { D.render(); const g = document.querySelector('.psg'); if (g) { const kids = [...g.children].filter(x => x.getBoundingClientRect().height > 0), box = g.querySelector('.psg-box').getBoundingClientRect(), q = kids.find(x => !x.classList.contains('psg-box')).getBoundingClientRect(); return { n: kids.length, side: q.left >= box.right - 2 }; } s.i++; if (s.i >= s.seq.length && !await more()) break; }
      return { none: 1 }; } catch (e) { return { err: e.message }; } });
    if (r.err || r.none) found.tests.push(`layout FL read ${g} at ${vw}px: ${r.err || 'no passage question found'}`);
    else if (!r.side || r.n !== 2) found.tests.push(`layout FL read ${g} at ${vw}px: question is not beside the passage (${r.n} visible parts in the passage row)`);
  }
  };
  const b0 = await launch(), p0 = await b0.newPage(); await p0.goto(base + '/'); await p0.waitForTimeout(2500);
  const states = await p0.evaluate(() => Object.keys((window.OWL_STATE || {}).tests || {})); await b0.close();
  const day = Math.floor(Date.now() / 864e5), rot = states.filter(s => !['TX', 'MA', 'CO', 'DE', 'GA', 'IN', 'KY', 'LA', 'MD', 'MI', 'TN', 'VA', 'WI'].includes(s)).filter((s, i) => ALL || i % 10 === day % 10);
  const only = process.argv.indexOf('--only'), jobs = [['question bank', bank], ['page layout', layout], ...['FL', 'TX', 'MA', 'CO', 'DE', 'GA', 'IN', 'KY', 'LA', 'MD', 'MI', 'TN', 'VA', 'WI', ...rot].map(st => ['state ' + st, stateTests(st)])].filter(j => only < 0 || j[0].includes(process.argv[only + 1])), done = [];   // --only bank: just the parts with this word
  let next = 0;
  const worker = async () => { let b = null;
    while (next < jobs.length) { const i = next++, [name, run] = jobs[i], J = done[i] = newJob();
      try { if (!b || !b.isConnected()) b = await launch();
        const p = await b.newPage({ viewport: { width: 420, height: 900 } }); p.on('pageerror', e => J.errs.push(`${J.where}: ${e.message}`));
        let timer; const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error(`no result after ${JOB_MIN} minutes`)), JOB_MIN * 6e4); });
        try { await Promise.race([run(p, J), late]); } finally { clearTimeout(timer); } await p.close();
      } catch (e) { J.failed = `${name} stopped at "${J.where || 'start'}": ${String(e.message).split('\n')[0]}`; if (b) await b.close().catch(() => {}); b = null; }
      console.log(`${i + 1}/${jobs.length} ${name}${J.failed ? ' FAILED' : ''} (${Math.round((Date.now() - T0) / 1000)}s)`); }
    if (b) await b.close(); };
  await Promise.all(Array.from({ length: Math.min(JOBS, jobs.length) }, worker)); srv.close();
  const errs = done.flatMap(J => J.errs), failed = done.map(J => J.failed).filter(Boolean), found = {}, stats = {};
  for (const k of ['items', 'lessons', 'topics', 'tests', 'teach']) found[k] = done.flatMap(J => J.found[k]);
  for (const k of ['items', 'lessons', 'tests']) stats[k] = done.reduce((n, J) => n + J.stats[k], 0);
  const sec = (h, a, max = 60) => `\n## ${h} (${a.length})\n` + (a.length ? a.slice(0, max).map(x => `- ${x}`).join('\n') + (a.length > max ? `\n- ...and ${a.length - max} more` : '') : '- none');
  const pe = [...new Set(errs)], old = oldSafari();
  const md = `# Owlmark sweep ${new Date().toISOString().slice(0, 16)}Z\n\nChecked ${stats.items} questions, ${stats.lessons} lesson pages, ${stats.tests} full practice tests (states: FL, TX, MA, CO, DE, GA, IN, KY${ALL ? ' and all others' : ' + ' + rot.join(', ')}).\n`
    + (failed.length ? sec('Checks that did not finish', failed) : '') + sec('Page errors', pe) + sec('Code that Safari before 16.4 cannot read or run', old) + sec('Question problems', found.items) + sec('Lesson problems', found.lessons) + sec('Lessons and questions that may not explain their picture', found.teach) + sec('Topics with fewer than 10 questions', found.topics) + sec('Practice test problems', found.tests) + '\n';
  fs.writeFileSync(OUT, md); console.log(md.slice(0, 4000));
})();
