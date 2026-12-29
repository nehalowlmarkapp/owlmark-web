/* Owl Notes: the helper for the "Think harder" page of a note (notes-u3-deep.js to notes-u8-deep.js and the reading and science files).
   why: why the method works. q, steps, a: a longer problem. said, fix: a mistake to find and how to fix it. go: three challenge problems with answers. */
window.OWL_NOTE_DEEP = (set, k, o) => {
  const n = (window.OWL_NOTES[set] || {})[k], at = set + '.' + k; if (!n) throw new Error('no note ' + at); if (n.deep) throw new Error('two deep pages for ' + at);
  if (!o.why || !o.q || !(o.steps || []).length || !o.a || !o.said || !o.fix || (o.go || []).length !== 3) throw new Error('deep page is not complete: ' + at);
  n.deep = o;
};
