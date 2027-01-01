/* Pattern questions rNlang-* of reading grades 3 to 8: a few wrong choices could also be right (a root with nearly the same meaning,
   a saying that is also an idiom, "are playing" for tomorrow). They are swapped here for choices that are clearly wrong. */
(() => {
  const B = window.OWL_BANK || {};
  const MEAN = [['see', 'look at', 'look'], ['earth', 'land or earth'], ['sound', 'hear']];
  const ROOTS = { vis: 'see', scope: 'look at', spect: 'look', geo: 'earth', terr: 'land or earth', phon: 'sound', aud: 'hear', graph: 'write or draw', photo: 'light', bio: 'life', port: 'carry' };
  const same = (a, b) => MEAN.some(g => g.includes(a) && g.includes(b));
  const put = (q, i, list) => { const n = list.find(x => !q.choices.includes(x)); if (n) q.choices[i] = n; };
  for (const g of ['R3', 'R4', 'R5', 'R6', 'R7', 'R8']) for (const q of (B[g] || {}).items || []) {
    const m = /^r\dlang-(\w+)-/.exec(q.id); if (!m || !q.choices) continue; const k = m[1], a = q.choices[q.answer];
    const wrong = f => q.choices.forEach((c, i) => { if (i !== q.answer) f(c, i); });
    if (k === 'rootm') wrong((c, i) => { if (same(c, a)) put(q, i, ['hundred', 'foot', 'pull', 'heat', 'build']); });
    else if (k === 'rootw') { const r = (/root (\w+) means/.exec(q.stem) || [])[1];
      wrong((c, i) => { if (c.includes(r) || Object.keys(ROOTS).some(x => x !== r && c.includes(x) && same(ROOTS[x], ROOTS[r]))) put(q, i, ['century', 'tractor', 'manual', 'erupt', 'thermos'].filter(x => !x.includes(r))); }); }
    else if (k === 'fig' && /What kind of/.test(q.stem)) {
      if (a === 'hyperbole') wrong((c, i) => { if (c === 'idiom') put(q, i, ['simile', 'metaphor', 'personification']); });
      if (a === 'idiom' && /felt like/.test(q.stem)) wrong((c, i) => { if (c === 'simile') put(q, i, ['personification', 'metaphor', 'hyperbole']); }); }
    else if (k === 'addr5' || k === 'addr') wrong((c, i) => { if (/^\w+, please, pass/.test(c)) q.choices[i] = c.replace(', please, pass', ', please pass,'); });
    else if (k === 'prog' && /tomorrow/.test(q.stem)) wrong((c, i) => { if (/^are /.test(c)) put(q, i, [c.replace(/^are /, 'was ')]); });
    if (/It is an? (personification|hyperbole)/.test(q.why || '')) q.why = q.why.replace(/It is an? (personification|hyperbole)/g, 'It is $1');
  }
})();
