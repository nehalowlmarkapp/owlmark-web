/* Shared authoring helper for Owlmark item files.
   mc(id, cat, code, stem, choices, why, extra): choices[0] is the correct answer when authored;
   banks with shuffle: true reorder choices per item (seeded by id) so answer positions vary. */
window.OWL_BANK = window.OWL_BANK || {};
window.OWL_Q = {
  mc: (id, cat, code, stem, choices, why, x = {}) => ({ id, cat, type: 'mc', align: { 'FL-BEST': code }, stem, choices, answer: 0, why, ...x }),
  entry: (id, cat, code, stem, answer, unit, why, x = {}) => ({ id, cat, type: 'entry', align: { 'FL-BEST': code }, stem, answer, unit, why, ...x }),
  multi: (id, cat, code, stem, choices, answer, why, x = {}) => ({ id, cat, type: 'multi', align: { 'FL-BEST': code }, stem, choices, answer, why, ...x }),
  match: (id, cat, code, stem, rows, answer, why, x = {}) => ({ id, cat, type: 'match', align: { 'FL-BEST': code }, stem, rows, answer, why, ...x })
};
