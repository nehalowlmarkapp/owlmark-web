/* Grade 5 weekly science plans, one for each state and DC (2026-12-29). Loaded after state-sci.js, which holds each state's topics
   (OWL_SCI_LIST) and the topics from earlier grades that its test also covers (OWL_SCI_ALSO). A plan goes through the state's own
   topics by theme first and then reviews the earlier ones. P.build fills the last weeks with mixed review.
   The order is Owlmark's own; it is not any state's pacing guide. */
{
const P = window.OWL_PLANS, LIST = window.OWL_SCI_LIST || {}, ALSO = window.OWL_SCI_ALSO || {}, T = (window.OWL_TOPICS || {}).S5 || [];
const THEMES = `
  Thinking like a scientist | nos
  Matter and its particles | matter part states
  Mixtures and chemical changes | mix change
  Forces and motion | force motion
  Energy | energy kinetic
  Electricity and magnets | circuit static
  Light and sound | light sound
  Cells and groups of living things | classify gcells microbes
  Bodies, plants and survival | organs plants adapt
  Traits and fossils | traits past
  Food webs and ecosystems | grow eco
  Rocks, land and plates | land rocks plates
  Water, weather and Earth's systems | spheres water wx
  Sun, Moon and stars | solar stars sky moon seasons
  Energy resources and protecting Earth | protect fuels
  Engineering design | design`.trim().split('\n').map(l => { const [t, ids] = l.split('|').map(x => x.trim()); return [t, ids.split(' ')]; });
// Weeks go to the themes in proportion to their topics. Each week has two topic days, so a theme needs at least half as many weeks as topics.
const units = (ids, weeks) => {
  const u = THEMES.map(([t, l]) => [t, l.filter(i => ids.includes(i))]).filter(x => x[1].length), min = x => Math.ceil(x[1].length / 2);
  const want = u.map(x => weeks * x[1].length / ids.length), n = u.map((x, i) => Math.max(min(x), Math.floor(want[i])));
  let left = weeks - n.reduce((a, b) => a + b, 0);
  while (left > 0) { let b = 0; u.forEach((x, i) => { if (want[i] - n[i] > want[b] - n[b]) b = i; }); n[b]++; left--; }
  while (left < 0) { let b = -1; u.forEach((x, i) => { if (n[i] > min(x) && (b < 0 || n[i] - want[i] > n[b] - want[b])) b = i; }); if (b < 0) break; n[b]--; left++; }
  return u.map((x, i) => [x[1].length === 1 ? (T.find(t => t.id === x[1][0]) || {}).name || x[0] : x[0], x[1], n[i]]);
};
if (P && P.build) for (const k of Object.keys(LIST)) if (/^S5~/.test(k)) {
  const own = LIST[k].split(' '), also = ALSO[k] ? ALSO[k].ids.split(' ') : [];
  P[k] = P.build(also.length ? units(own, 23).concat(units(also, also.length > 8 ? 10 : 8).map(([t, i, n]) => ['Review: ' + t, i, n])) : units(own, 32));
}
}
