/* New Mexico (NM-ASR) and Vermont (VTCAP) science, grades 5 and 8: the stand-alone questions of both tests are two-part
   questions worth 2 points. The two-part thinking questions of our banks are worth 1 point, so these two tests use copies that
   are worth 2 (new id: "two-" + the old id). Nothing here is added to a science bank. The lists sit in window.OWL_TWO_SCI[grade]
   and reach a test only through those two profiles (state-sci.js, twoX). Loaded after the thinking questions and _tidy.js. */
window.OWL_TWO_SCI = {};
for (const g of [5, 8]) window.OWL_TWO_SCI[g] = (((window.OWL_BANK || {})['S' + g] || {}).items || [])
  .filter(it => it.think && it.type === 'ebsr' && !it.psg && !it.pool && !it.fl3 && (it.points || 1) === 1).map(it => ({ ...it, id: 'two-' + it.id, points: 2 }));
