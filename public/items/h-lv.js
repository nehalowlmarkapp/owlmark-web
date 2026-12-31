/* Extra hard and middle social studies questions, shared by the courses of all states (2026-12-31; Nehal: at least five for each topic and
   level). This file holds only the helper. SOC_LV(set name, questions): a question is [level, stem, [right answer first], 'hint | step | reason', chart].
   h-lv-place.js says which set belongs to which topic of which course. People, towns, laws and numbers marked "made-up" are Owlmark's own. */
(() => {
  const S = window.OWL_SOC_SET = window.OWL_SOC_SET || {};
  window.SOC_LV = (name, ...L) => { S[name] = (S[name] || []).concat(L.map(([lv, stem, choices, why, fig]) => {
    if (choices.length < 4 || new Set(choices).size !== choices.length || why.split(' | ').length < 3) throw new Error('social set ' + name + ': ' + stem.slice(0, 50));
    return { lv, stem, choices, why, fig }; })); };
  window.SOC_T = (title, h, ...rows) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), txt: true, title });
  window.SOC_SAY = (title, ...lines) => ({ k: 'tbl', h: [title], rows: lines.map(l => [l]), txt: true });
})();
