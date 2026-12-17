/* Inline choice (drop-down) editing questions for the STAAR-style writing pools. TEA caps multiple choice at 75% of a
   STAAR RLA test, and its editing questions often use drop-down menus inside a sentence. This file turns some
   editing questions in w3-w8.js into that format: the draft's sentence is shown with a drop-down where the error was.
   Options: the right word first, the draft's word, then other wrong forms (order is shuffled with a seed).
   Must load after w3-w8.js. Self-check: OWL_STATE._inline.bad must be []. */
{
const ST = window.OWL_STATE, { rng } = ST.lib, bad = [], done = [];
const CONV = {
  'W-R3': { 'rain-2': ['builds', 'building'], 'tur-1': ['hatching', 'has hatch'], 'tur-2': ["They're", 'Then'], 'move-1': ['draws', 'drawing'] },
  'W-R4': { 'field-2': ['is', 'be'], 'vol-1': ['erupting', 'has erupt'], 'let-3': ['sees', 'seeing'], 'let-4': ['is', 'be'], 'dog-1': ['picking', 'has pick'] },
  'W-R5': { 'camp-2': ['looks', 'looking'], 'pony-2': ['is', 'be'], 'pony-3': ["They're", 'Then'], 'rec5-3': ['and', 'but'], 'jour-2': ['writed', 'write'] },
  'W-R6': { 'turt-1': ['is hatching', 'has hatched'], 'mkt-4': ['is', 'has been'], 'game-4': ['and', 'but'], 'mkt-2': ['whom', 'whose'] },
  'W-R7': { 'mon-2': ['was', 'has been'], 'storm-2': ['are', 'have been'], 'mon-4': ['affects', 'effects'], 'glass-2': ['Though', 'Unless'] },
  'W-R8': { 'erie-4': ['grows', 'have grew'], 'erie-5': ['affects', 'effects'], 'deb-2': ["it's", 'there'], 'deb-4': ['comes', 'coming'], 'erie-3': ['who', 'they'] }
};
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const key in CONV){
  const list = ST.items[key] || [], g = key.slice(3);
  for (const short in CONV[key]){
    const id = 'w' + g + '-' + short, k = list.findIndex(x => x.id === id), it = list[k];
    if (!it){ bad.push(id + ': not found'); continue; }
    const right = it.choices[it.answer], m = /^Change "(.+)" to "(.+)"$/.exec(right), n = (/sentence (\d+)/.exec(it.stem) || [])[1];
    if (!m || !n){ bad.push(id + ': not a word change'); continue; }
    const P = ST.passages[it.psg], para = P && P.paras.find(p => p.includes('(' + n + ') '));
    if (!para){ bad.push(id + ': sentence not found'); continue; }
    const sent = para.split(/(?=\(\d+\) )/).find(x => x.startsWith('(' + n + ') ')).replace(/^\(\d+\) /, '').trim();
    const re = new RegExp('(^|[^A-Za-z\'])' + esc(m[1]) + '(?![A-Za-z\'])', 'g'), hits = sent.match(re) || [];
    if (hits.length !== 1){ bad.push(id + ': "' + m[1] + '" found ' + hits.length + ' times'); continue; }
    const text = sent.replace(re, (h, pre) => pre + '{0}');
    const opts = [m[2], m[1]].concat(CONV[key][short]).filter((x, i, a) => a.indexOf(x) === i);
    const R = rng('inl-' + id), order = opts.map((x, i) => [R(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    list[k] = { id, cat: 'write', type: 'drop', diff: it.diff, align: it.align, psg: it.psg, inline: true,
      stem: `Choose the correct word or words for the blank in sentence ${n}.`, text, opts: [order], answer: [m[2]], why: it.why };
    done.push(id);
  }
}
ST._inline = { done, bad };
}
