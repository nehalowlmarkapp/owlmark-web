/* Grade 6 and grade 7 weekly science plans for the 21 states that say what each grade teaches (2026-12-29). Loaded after
   state-sci.js (OWL_SCI_LIST) and s68-share.js. Every other state keeps the plans we already had (s6.js and s7b.js).
   Kentucky's grade 7 test also covers grade 6, so its plan ends with a review of those topics.
   The order is Owlmark's own; it is not any state's pacing guide. */
{
const P = window.OWL_PLANS, LIST = window.OWL_SCI_LIST || {}, ALSO = window.OWL_SCI_ALSO || {};
const THEMES = `
  Thinking like a scientist | practice
  Atoms, elements and compounds | atoms ptable
  States of matter and density | states density mixsol
  Chemical reactions | react conserve
  Forces and motion | forces motion machines
  Fields, magnets and circuits | fields static circuits
  Forms of energy | energy kinetic
  Heat and temperature | thermal etrans
  Waves, light and sound | waves light sound lenses
  Cells | cells cellorg mitosis
  Body systems, growth and reproduction | body repro growth
  Genes and heredity | genes heredity
  Photosynthesis and food webs | photo cycles
  Ecosystems and biomes | popul biodiv biomes
  Fossils and natural selection | evid natsel
  Rocks, soil and rock layers | rocks soil strata
  Moving plates | plates
  Water on Earth | wcycle ocean sheds
  The atmosphere, weather and climate | atmos airmass climate
  People and Earth's resources | resources impact
  The Sun, the Moon and space | moon solar stars
  Engineering and technology | engineer systems`.trim().split('\n').map(l => { const [t, ids] = l.split('|').map(x => x.trim()); return [t, ids.split(' ')]; });
// Weeks go to the themes in proportion to their topics. Each week has two topic days, so a theme needs at least half as many weeks as topics.
const units = (T, ids, weeks) => {
  const u = THEMES.map(([t, l]) => [t, l.filter(i => ids.includes(i))]).filter(x => x[1].length), min = x => Math.ceil(x[1].length / 2);
  const want = u.map(x => weeks * x[1].length / ids.length), n = u.map((x, i) => Math.max(min(x), Math.floor(want[i])));
  let left = weeks - n.reduce((a, b) => a + b, 0);
  while (left > 0) { let b = 0; u.forEach((x, i) => { if (want[i] - n[i] > want[b] - n[b]) b = i; }); n[b]++; left--; }
  while (left < 0) { let b = -1; u.forEach((x, i) => { if (n[i] > min(x) && (b < 0 || n[i] - want[i] > n[b] - want[b])) b = i; }); if (b < 0) break; n[b]--; left++; }
  return u.map((x, i) => [x[1].length === 1 ? (T.find(t => t.id === x[1][0]) || {}).name || x[0] : x[0], x[1], n[i]]);
};
if (P && P.build) for (const k of Object.keys(LIST)) if (/^S[67]~/.test(k)) {
  const T = window.OWL_TOPICS[k.split('~')[0]] || [], own = LIST[k].split(' '), also = ALSO[k] ? ALSO[k].ids.split(' ') : [];
  P[k] = P.build(also.length ? units(T, own, 24).concat(units(T, also, 8).map(([t, i, n]) => ['Review: ' + t, i, n])) : units(T, own, 32));
}
}
